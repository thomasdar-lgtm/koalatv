package com.koala.tv

import android.app.PictureInPictureParams
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.os.Build
import android.os.Bundle
import android.util.Rational
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.net.ConnectivityManager
import android.widget.ImageButton
import android.widget.LinearLayout
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.style.ForegroundColorSpan
import android.view.GestureDetector
import android.view.KeyEvent
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.lifecycleScope
import androidx.media3.common.AudioAttributes
import androidx.media3.common.C
import androidx.media3.common.Tracks
import androidx.media3.common.ForwardingPlayer
import androidx.media3.common.MediaItem
import androidx.media3.common.MediaMetadata
import androidx.media3.common.MimeTypes
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.common.VideoSize
import androidx.media3.session.MediaSession
import androidx.media3.datasource.DefaultDataSource
import androidx.media3.datasource.okhttp.OkHttpDataSource
import androidx.media3.exoplayer.DefaultLoadControl
import androidx.media3.exoplayer.DefaultRenderersFactory
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory
import androidx.media3.exoplayer.trackselection.DefaultTrackSelector
import androidx.media3.extractor.DefaultExtractorsFactory
import androidx.media3.extractor.ts.DefaultTsPayloadReaderFactory
import androidx.media3.ui.PlayerView
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import kotlin.math.abs

class PlayerActivity : BaseActivity() {

    private lateinit var pv: PlayerView
    private var timeBar: androidx.media3.ui.DefaultTimeBar? = null
    private lateinit var overlay: View
    private lateinit var ovTitle: TextView
    private lateinit var ovPos: TextView
    private lateinit var ovQuality: TextView
    private lateinit var ovEpg: TextView
    private lateinit var tvStatus: TextView
    private lateinit var tvNumber: TextView
    private lateinit var gestures: GestureDetector

    private var player: ExoPlayer? = null
    private var session: MediaSession? = null
    private val handler = Handler(Looper.getMainLooper())
    private var index = 0
    private var retries = 0
    private var lastPos = 0L
    private var epgJob: Job? = null
    private var swiped = false
    private var prevList: List<PlayItem>? = null
    private var prevIndex = -1
    private var digits = ""
    private var okDown = false
    private var okLong = false
    private val digitsRunnable = Runnable { commitDigits() }

    // ---------- Chargement : état affiché, rechargement manuel (comme sur la LG) ----------
    private lateinit var loadPanel: View
    private lateinit var loadMsg: TextView
    private lateinit var loadDet: TextView
    private var loadSince = 0L
    private var loadBuf = 0L
    private var loadGrow = 0L
    private var reloadKey = false
    private val loadTick = object : Runnable {
        override fun run() {
            updateLoad()
            handler.postDelayed(this, 1000)
        }
    }

    private fun online(): Boolean = try {
        (getSystemService(CONNECTIVITY_SERVICE) as ConnectivityManager).activeNetwork != null
    } catch (e: Exception) {
        true
    }

    /** Chaque seconde pendant un chargement : internet coupé · serveur qui ne répond pas · chargement lent. */
    private fun updateLoad() {
        val p = player
        val on = p != null && p.playWhenReady && p.playbackState == Player.STATE_BUFFERING && !nextOn && items.isNotEmpty()
        if (!on) {
            loadSince = 0
            loadPanel.visibility = View.GONE
            return
        }
        val live = current.live
        val now = SystemClock.elapsedRealtime()
        val ahead = if (live) 0L else (p!!.bufferedPosition - p.currentPosition).coerceAtLeast(0)
        if (loadSince == 0L) { loadSince = now; loadBuf = ahead; loadGrow = now }
        if (ahead > loadBuf + 200) { loadBuf = ahead; loadGrow = now }
        val waited = ((now - loadSince) / 1000).toInt()
        loadMsg.text = when {
            !online() -> "Connexion internet coupée"
            waited < 4 -> "Chargement…"
            now - loadGrow < 3000 -> "Chargement lent : la vidéo arrive doucement"
            live -> "La chaîne ne répond pas"
            else -> "Le serveur ne répond pas"
        }
        var det = "Attente $waited s"
        if (!live) det += " · Mémoire tampon ${ahead / 1000} s"
        if (waited >= 8) det += if (isTouch) " · Touche ici pour recharger" else " · OK pour recharger"
        loadDet.text = det
        loadPanel.visibility = View.VISIBLE
    }

    private fun canReloadNow() = loadSince > 0 && SystemClock.elapsedRealtime() - loadSince >= 8000

    /** Rechargement manuel : on repart du même endroit. */
    private fun reload() {
        val p = player ?: return
        if (items.isEmpty()) return
        val at = if (current.live) 0L else if (p.currentPosition > 1000) p.currentPosition else lastPos
        retries = 0
        handler.removeCallbacks(retryRunnable)
        tvStatus.visibility = View.GONE
        loadSince = 0
        loadPanel.visibility = View.GONE
        p.stop()
        playCurrent(askResume = false)
        if (at > 0) p.seekTo(at)
    }

    /** Bouton « Recharger » dans la rangée des commandes (à côté des sous-titres et des réglages). */
    private fun addReloadButton() {
        val row = pv.findViewById<LinearLayout>(androidx.media3.ui.R.id.exo_basic_controls) ?: return
        val ref = pv.findViewById<View>(androidx.media3.ui.R.id.exo_settings)
        val b = ImageButton(this, null, 0, androidx.media3.ui.R.style.ExoStyledControls_Button_Bottom)
        b.setImageResource(R.drawable.ic_reload)
        b.contentDescription = "Recharger"
        b.setOnClickListener { reload() }
        val at = if (ref != null) row.indexOfChild(ref) else row.childCount
        row.addView(b, at.coerceAtLeast(0), ref?.layoutParams?.let { LinearLayout.LayoutParams(it) } ?: LinearLayout.LayoutParams(row.height, row.height))
    }

    private val items: List<PlayItem> get() = Playback.items
    private val current: PlayItem get() = items[index]

    private val hideOverlay = Runnable { if (!pv.isControllerFullyVisible) overlay.visibility = View.GONE }
    private val saveLoop = object : Runnable {
        override fun run() {
            saveProgress()
            handler.postDelayed(this, 10_000)
        }
    }
    private val retryRunnable = Runnable {
        val pos = lastPos
        playCurrent(askResume = false)
        if (!current.live && pos > 0) player?.seekTo(pos)
    }
    private val zapRunnable = Runnable { playCurrent(askResume = false) }

    // ---------- Encart « Épisode suivant » : au début du générique (durée apprise pour la série), sinon 15 dernières secondes ----------
    private lateinit var nextCard: View
    private var nextOn = false
    private var nextOff = false
    private var nextAt = 0L
    private val nextTick = object : Runnable {
        override fun run() {
            checkNext()
            handler.postDelayed(this, 500)
        }
    }

    private fun checkNext() {
        val p = player ?: return
        if (nextOff || current.live || index >= items.size - 1) return
        val dur = p.duration
        if (dur <= 60_000) return
        val left = dur - p.currentPosition
        val from = maxOf(15, Outro.learned(current.seriesId)) * 1000L
        if (left in 1..from) {
            if (!nextOn) {
                nextOn = true
                // générique repéré : 10 s pour annuler, puis la suite (au plus tard à la fin)
                nextAt = if (from > 15_000) SystemClock.elapsedRealtime() + minOf(10_000L, left) else 0L
                findViewById<TextView>(R.id.tv_next_title).text = items[index + 1].title
                nextCard.visibility = View.VISIBLE
                pv.hideController()
                findViewById<View>(R.id.btn_next_go).requestFocus()
            }
            val ms = if (nextAt > 0) nextAt - SystemClock.elapsedRealtime() else left
            if (nextAt > 0 && ms <= 0) { next(); return }
            findViewById<TextView>(R.id.tv_next_label).text = "Épisode suivant dans ${((maxOf(ms, 1) + 999) / 1000)} s"
        }
    }

    private fun hideNext(cancelled: Boolean) {
        nextOn = false
        nextAt = 0L
        nextOff = cancelled
        if (::nextCard.isInitialized) nextCard.visibility = View.GONE
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (Playback.items.isEmpty()) {
            finish(); return
        }
        setContentView(R.layout.activity_player)
        setupBack { finish() }
        nextCard = findViewById(R.id.next_card)
        findViewById<View>(R.id.btn_next_go).setOnClickListener { next() }
        findViewById<View>(R.id.btn_next_stay).setOnClickListener { hideNext(true) }
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }

        index = Playback.index.coerceIn(0, items.size - 1)
        pv = findViewById(R.id.player_view)
        // barre de progression à la télécommande : 10 s par appui
        timeBar = pv.findViewById(androidx.media3.ui.R.id.exo_progress)
        timeBar?.setKeyTimeIncrement(10_000)
        overlay = findViewById(R.id.overlay)
        ovTitle = findViewById(R.id.ov_title)
        ovPos = findViewById(R.id.ov_pos)
        ovQuality = findViewById(R.id.ov_quality)
        ovEpg = findViewById(R.id.ov_epg)
        tvStatus = findViewById(R.id.tv_status)
        tvNumber = findViewById(R.id.tv_number)
        loadPanel = findViewById(R.id.load_panel)
        loadMsg = findViewById(R.id.load_msg)
        loadDet = findViewById(R.id.load_det)
        loadPanel.setOnClickListener { if (canReloadNow()) reload() }
        addReloadButton()
        if (pipSupported) {
            findViewById<View>(R.id.btn_pip).apply {
                visibility = View.VISIBLE
                setOnClickListener { enterPip() }
            }
        }
        if (isTouch) {
            findViewById<View>(R.id.btn_cast).apply {
                visibility = View.VISIBLE
                setOnClickListener { pickDevice() }
            }
        }
        pv.requestFocus()

        // Infos de la chaîne visibles tant que les commandes sont affichées ; tout disparaît en même temps
        // (sans l'animation par étapes du lecteur, qui cache les boutons puis la barre puis le reste)
        pv.setControllerAnimationEnabled(false)
        pv.setControllerVisibilityListener(PlayerView.ControllerVisibilityListener { visibility ->
            if (visibility == View.VISIBLE) showInfo(keep = true)
            else {
                handler.removeCallbacks(hideOverlay)
                handler.post(hideOverlay)
            }
        })

        // Mobile / tablette : glisser vers le haut = chaîne suivante, vers le bas = précédente
        gestures = GestureDetector(this, object : GestureDetector.SimpleOnGestureListener() {
            override fun onDoubleTap(e: MotionEvent): Boolean {
                if (items.isEmpty() || !current.live) return false
                previousChannel()
                return true
            }

            override fun onFling(e1: MotionEvent?, e2: MotionEvent, vx: Float, vy: Float): Boolean {
                if (items.isEmpty() || !current.live || items.size < 2) return false
                if (abs(vy) < 900 || abs(vy) < abs(vx) * 1.5f) return false
                swiped = true
                zap(if (vy < 0) 1 else -1)
                return true
            }
        })

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (nextOn) hideNext(true)
                else if (pv.isControllerFullyVisible) pv.hideController() else finish()
            }
        })
    }

    /** Vérification « déjà en lecture ailleurs » faite (une fois, à l'ouverture du lecteur). */
    private var checked = false

    override fun onStart() {
        super.onStart()
        if (Playback.items.isNotEmpty() && player == null && ::pv.isInitialized) {
            if (checked) initPlayer() else checkOthers()
        }
    }

    /** Avant la première lecture : prévient si l'abonnement est déjà utilisé sur un autre appareil. */
    private fun checkOthers() {
        lifecycleScope.launch {
            val o = Presence.check(server = System.currentTimeMillis() - Presence.lastStop > 60_000)
            checked = true
            if (isFinishing) return@launch
            if (!o.busy) {
                if (player == null && lifecycle.currentState.isAtLeast(androidx.lifecycle.Lifecycle.State.STARTED)) initPlayer()
                return@launch
            }
            val who = o.others.firstOrNull()?.let { "« ${it.title} » est en cours sur ${it.name}." }
                ?: "Ton abonnement est déjà utilisé (${o.cons} / ${o.max})."
            val allowed = if (o.max > 1) "${o.max} appareils" else "qu'un appareil"
            AlertDialog.Builder(this@PlayerActivity)
                .setTitle("Déjà en lecture sur un autre appareil")
                .setMessage("$who Ton abonnement n'autorise $allowed à la fois : regarder ici risque de couper l'autre.")
                .setPositiveButton("Regarder ici") { _, _ -> if (player == null) initPlayer() }
                .setNegativeButton("Annuler") { _, _ -> finish() }
                .setOnCancelListener { finish() }
                .show()
        }
    }

    override fun onStop() {
        saveProgress()
        releasePlayer()
        super.onStop()
    }

    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        if (!::gestures.isInitialized) return super.dispatchTouchEvent(ev)
        if (ev.actionMasked == MotionEvent.ACTION_DOWN) swiped = false
        gestures.onTouchEvent(ev)
        if (swiped && ev.actionMasked == MotionEvent.ACTION_UP) {
            // le glissement ne doit pas aussi afficher / masquer les commandes
            val cancel = MotionEvent.obtain(ev)
            cancel.action = MotionEvent.ACTION_CANCEL
            super.dispatchTouchEvent(cancel)
            cancel.recycle()
            return true
        }
        return super.dispatchTouchEvent(ev)
    }

    private fun initPlayer() {
        val http = OkHttpDataSource.Factory(Xtream.http).setUserAgent(Prefs.userAgent)
        val dataSource = GrowingFileDataSource.Factory(DefaultDataSource.Factory(this, http))
        val extractors = DefaultExtractorsFactory()
            .setTsExtractorFlags(
                DefaultTsPayloadReaderFactory.FLAG_ALLOW_NON_IDR_KEYFRAMES or
                    DefaultTsPayloadReaderFactory.FLAG_DETECT_ACCESS_UNITS,
            )
            .setConstantBitrateSeekingEnabled(true)
        val mediaSourceFactory = DefaultMediaSourceFactory(dataSource, extractors)
        val loadControl = DefaultLoadControl.Builder()
            .setBufferDurationsMs(20_000, 60_000, 2_000, 4_000)
            .build()
        val renderers = DefaultRenderersFactory(this)
            .setEnableDecoderFallback(true)
            .setExtensionRendererMode(DefaultRenderersFactory.EXTENSION_RENDERER_MODE_ON)
        val trackSelector = DefaultTrackSelector(this)
        trackSelector.setParameters(trackSelector.buildUponParameters().setPreferredAudioLanguage("fr").build())

        val p = ExoPlayer.Builder(this, renderers)
            .setMediaSourceFactory(mediaSourceFactory)
            .setLoadControl(loadControl)
            .setTrackSelector(trackSelector)
            .setAudioAttributes(AudioAttributes.DEFAULT, true)
            .build()
        p.addListener(listener)
        pv.player = episodeControls(p)
        player = p
        // commandes système (image dans l'image, casque Bluetooth, télécommandes)
        session = try {
            MediaSession.Builder(this, p).build()
        } catch (e: Exception) {
            null
        }
        val start = Playback.startAt
        Playback.startAt = -1
        if (start >= 0) {
            playCurrent(askResume = false)
            if (start > 0) p.seekTo(start)
        } else {
            playCurrent(askResume = true)
        }
        handler.removeCallbacks(saveLoop)
        handler.postDelayed(saveLoop, 10_000)
        handler.removeCallbacks(nextTick)
        handler.postDelayed(nextTick, 1000)
        handler.removeCallbacks(loadTick)
        handler.postDelayed(loadTick, 1000)
    }

    /** Boutons « épisode précédent / suivant » des commandes, actifs seulement entre deux épisodes d'une saison. */
    private fun episodeControls(p: ExoPlayer): Player = object : ForwardingPlayer(p) {
        private fun can(d: Int) = !current.live && items.size > 1 && index + d in items.indices
        override fun getAvailableCommands(): Player.Commands {
            val b = super.getAvailableCommands().buildUpon()
            if (can(1)) b.addAll(Player.COMMAND_SEEK_TO_NEXT, Player.COMMAND_SEEK_TO_NEXT_MEDIA_ITEM)
            else b.removeAll(Player.COMMAND_SEEK_TO_NEXT, Player.COMMAND_SEEK_TO_NEXT_MEDIA_ITEM)
            if (can(-1)) b.addAll(Player.COMMAND_SEEK_TO_PREVIOUS, Player.COMMAND_SEEK_TO_PREVIOUS_MEDIA_ITEM)
            else b.removeAll(Player.COMMAND_SEEK_TO_PREVIOUS, Player.COMMAND_SEEK_TO_PREVIOUS_MEDIA_ITEM)
            return b.build()
        }
        override fun isCommandAvailable(command: Int) = availableCommands.contains(command)
        override fun seekToNext() = goEpisode(1)
        override fun seekToNextMediaItem() = goEpisode(1)
        override fun seekToPrevious() = goEpisode(-1)
        override fun seekToPreviousMediaItem() = goEpisode(-1)
        override fun hasNextMediaItem() = can(1)
        override fun hasPreviousMediaItem() = can(-1)
    }

    /** Épisode choisi à la main : la progression de l'épisode en cours est gardée. */
    private fun goEpisode(d: Int) {
        val i = index + d
        if (current.live || i !in items.indices) return
        // passage à la main pendant le générique : on retient sa durée pour cette série
        player?.let { p ->
            val left = p.duration - p.currentPosition
            if (d == 1 && p.duration > 600_000 && left in 20_000..600_000) Outro.learn(current.seriesId, left / 1000)
        }
        saveProgress()
        index = i
        Playback.index = i
        retries = 0
        lastPos = 0
        handler.removeCallbacks(retryRunnable)
        playCurrent(askResume = true)
    }

    private fun releasePlayer() {
        Presence.stop()
        Downloads.hold(false)
        handler.removeCallbacks(saveLoop)
        handler.removeCallbacks(nextTick)
        handler.removeCallbacks(loadTick)
        handler.removeCallbacks(retryRunnable)
        handler.removeCallbacks(zapRunnable)
        epgJob?.cancel()
        player?.removeListener(listener)
        session?.release()
        session = null
        player?.release()
        player = null
        if (::pv.isInitialized) pv.player = null
    }

    /** Les choix de pistes de l'utilisateur ne sont mémorisés qu'après l'application des langues retenues. */
    private var langsApplied = false

    private fun applyLangs(p: ExoPlayer) {
        val t = Prefs.textLang
        p.trackSelectionParameters = p.trackSelectionParameters.buildUpon()
            .clearOverrides()
            .setPreferredAudioLanguage(Prefs.audioLang.ifEmpty { "fr" })
            .setPreferredTextLanguage(if (t.isEmpty() || t == "off") null else t)
            .setTrackTypeDisabled(C.TRACK_TYPE_TEXT, t == "off")
            .build()
    }

    private fun playCurrent(askResume: Boolean) {
        val p = player ?: return
        hideNext(false)
        langsApplied = false
        applyLangs(p)
        val item = current
        if (item.seriesId.isNotEmpty()) Lists.scope.launch { Outro.pull(item.seriesId) }
        tvStatus.visibility = View.GONE
        // téléchargé : fichier local ; en cours de téléchargement : lecture du fichier qui se remplit
        val dl = Downloads.get(item.resumeKey)?.takeIf { !item.live && it.state != Downloads.State.FAILED }
        // sur le PC de la maison (KoalaTV Relais) : lecture par le réseau local
        val pc = if (item.live) null else Relay.playUrl(item.resumeKey)
        val uri = when {
            dl != null && dl.state == Downloads.State.DONE && dl.file.exists() -> android.net.Uri.fromFile(dl.file).toString()
            pc != null -> pc
            dl != null -> "ktvdl://${dl.key}"
            else -> item.url
        }
        val online = dl == null && pc == null
        // lecture en ligne : signalée aux autres appareils (et au PC, qui met ses téléchargements en pause)
        Presence.start(item.title, local = !online)
        // une seule connexion : le téléchargement attend pendant une lecture en ligne
        Downloads.hold(online)
        if (dl != null && dl.state == Downloads.State.QUEUED) Downloads.kick()
        val b = MediaItem.Builder()
            .setUri(uri)
            .setMediaMetadata(MediaMetadata.Builder().setTitle(item.title).build())
        when {
            item.url.endsWith(".m3u8", true) -> b.setMimeType(MimeTypes.APPLICATION_M3U8)
            item.url.endsWith(".ts", true) -> b.setMimeType(MimeTypes.VIDEO_MP2T)
        }
        p.setMediaItem(b.build())
        p.prepare()

        val saved = if (!item.live && item.resumeKey != null) Prefs.getPos(item.resumeKey) else 0L
        if (askResume && saved > 0) {
            p.seekTo(saved)
            p.playWhenReady = false
            AlertDialog.Builder(this)
                .setTitle(item.title)
                .setItems(arrayOf("Reprendre à ${fmtTime(saved)}", "Reprendre au début")) { _, which ->
                    if (which == 1) player?.seekTo(0)
                    player?.playWhenReady = true
                }
                .setOnCancelListener { player?.playWhenReady = true }
                .show()
        } else {
            p.playWhenReady = true
        }
        showInfo()
    }

    /** Qualité de l'image et du son en cours, sous le titre. */
    private fun showQuality() {
        val p = player
        val t = if (p == null) "" else qualityText(p.videoFormat, p.audioFormat, p.videoSize.width, p.videoSize.height)
        ovQuality.text = t
        ovQuality.visibility = if (t.isEmpty()) View.GONE else View.VISIBLE
    }

    private fun showInfo(keep: Boolean = false) {
        val item = current
        ovTitle.text = item.title
        showQuality()
        ovPos.text = when {
            !item.live -> ""
            item.num > 0 -> "Chaîne ${item.num}"
            items.size > 1 -> "${index + 1} / ${items.size}"
            else -> ""
        }
        overlay.visibility = View.VISIBLE
        handler.removeCallbacks(hideOverlay)
        if (!keep) handler.postDelayed(hideOverlay, 5_000)
        val sid = item.streamId
        if (item.live && sid != null) {
            if (epgJob?.isActive != true || ovEpg.tag != sid) {
                ovEpg.visibility = View.GONE
                ovEpg.tag = sid
                epgJob?.cancel()
                epgJob = lifecycleScope.launch {
                    val txt = Xtream.shortEpg(sid, 2).joinToString("\n") { p -> Epg.hm(p.start) + "  " + p.title }
                    if (current.streamId == sid && txt.isNotEmpty()) {
                        ovEpg.text = formatEpg(txt)
                        ovEpg.visibility = View.VISIBLE
                    }
                }
            }
        } else {
            ovEpg.visibility = View.GONE
        }
    }

    /** Met l'heure de chaque programme en vert. */
    private fun formatEpg(txt: String): CharSequence {
        val accent = ContextCompat.getColor(this, R.color.accent)
        val sb = SpannableStringBuilder()
        txt.lines().forEachIndexed { i, line ->
            if (i > 0) sb.append('\n')
            val start = sb.length
            sb.append(line)
            val sp = line.indexOf("  ")
            if (sp in 1..5) sb.setSpan(ForegroundColorSpan(accent), start, start + sp, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
        }
        return sb
    }

    // ---------- Diffusion vers un téléviseur (téléphone et tablette) ----------

    private fun pickDevice() {
        val found = ArrayList<Device>()
        val pad = (20 * resources.displayMetrics.density).toInt()
        val status = TextView(this).apply {
            setTextColor(ContextCompat.getColor(context, R.color.muted))
            textSize = 15f
            setPadding(pad, pad / 2, pad, pad / 2)
            text = "Recherche sur le Wi-Fi…"
        }
        val list = android.widget.ListView(this)
        val adapter = object : android.widget.BaseAdapter() {
            override fun getCount() = found.size
            override fun getItem(i: Int) = found[i]
            override fun getItemId(i: Int) = i.toLong()
            override fun getView(i: Int, v: View?, parent: android.view.ViewGroup): View {
                val t = (v as? TextView) ?: TextView(this@PlayerActivity).apply {
                    setPadding(pad, pad * 3 / 5, pad, pad * 3 / 5)
                    textSize = 17f
                    setTextColor(ContextCompat.getColor(context, R.color.text))
                }
                val d = found[i]
                val sb = SpannableStringBuilder(d.name).append("   ")
                val s0 = sb.length
                sb.append(d.kind)
                sb.setSpan(ForegroundColorSpan(ContextCompat.getColor(this@PlayerActivity, R.color.muted)), s0, sb.length, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                t.text = sb
                return t
            }
        }
        list.adapter = adapter
        val box = android.widget.LinearLayout(this).apply {
            orientation = android.widget.LinearLayout.VERTICAL
            addView(status)
            addView(list)
        }
        val scan = DeviceScan(this) { l ->
            found.clear(); found.addAll(l); adapter.notifyDataSetChanged()
            status.text = if (l.isEmpty()) "Recherche sur le Wi-Fi…" else "Choisis le téléviseur"
        }
        val dlg = AlertDialog.Builder(this)
            .setTitle("Diffuser sur")
            .setView(box)
            .setNegativeButton("Annuler", null)
            .create()
        dlg.setOnDismissListener { scan.stop() }
        handler.postDelayed({
            if (dlg.isShowing && found.isEmpty()) status.text = "Aucun téléviseur trouvé. Le téléphone doit être sur le même Wi-Fi que le téléviseur."
        }, 9000)
        list.setOnItemClickListener { _, _, i, _ ->
            val d = found[i]
            status.text = "Connexion à ${d.name}…"
            list.isEnabled = false
            lifecycleScope.launch {
                val r = d.connect()
                if (r == null) {
                    status.text = "Impossible de se connecter à ${d.name}"
                    list.isEnabled = true
                    return@launch
                }
                dlg.dismiss()
                startCast(r)
            }
        }
        dlg.show()
        scan.start()
    }

    /** La lecture passe sur le téléviseur : le téléphone arrête la sienne (une seule connexion à la fois). */
    private fun startCast(r: Remote) {
        saveProgress()
        val p = player
        Casting.remote = r
        Casting.items = items
        Casting.index = index
        Casting.startAt = if (current.live) 0 else (p?.currentPosition ?: lastPos)
        releasePlayer()
        startActivity(android.content.Intent(this, CastActivity::class.java).putExtra("send", true))
        finish()
    }

    // ---------- Image dans l'image (téléphone et tablette) ----------

    private val pipSupported: Boolean by lazy {
        Build.VERSION.SDK_INT >= 26 &&
            packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE) &&
            !packageManager.hasSystemFeature(PackageManager.FEATURE_LEANBACK)
    }

    private fun pipParams(): PictureInPictureParams? {
        if (Build.VERSION.SDK_INT < 26) return null
        val b = PictureInPictureParams.Builder()
        val vs = player?.videoSize
        if (vs != null && vs.width > 0 && vs.height > 0) {
            val ratio = (vs.width * vs.pixelWidthHeightRatio / vs.height).coerceIn(0.42f, 2.38f)
            b.setAspectRatio(Rational((ratio * 1000).toInt(), 1000))
        } else {
            b.setAspectRatio(Rational(16, 9))
        }
        if (Build.VERSION.SDK_INT >= 31) {
            b.setAutoEnterEnabled(player?.isPlaying == true)
            b.setSeamlessResizeEnabled(true)
        }
        return b.build()
    }

    private fun updatePip() {
        if (pipSupported && Build.VERSION.SDK_INT >= 26) {
            try { setPictureInPictureParams(pipParams()!!) } catch (e: Exception) { /* fenêtre pas prête */ }
        }
    }

    private fun enterPip() {
        if (!pipSupported || Build.VERSION.SDK_INT < 26) return
        try { enterPictureInPictureMode(pipParams()!!) } catch (e: Exception) { toast("Image dans l'image indisponible") }
    }

    /** Bouton d'accueil : la vidéo continue dans une petite fenêtre (Android 8 à 11 ; ensuite c'est automatique). */
    override fun onUserLeaveHint() {
        super.onUserLeaveHint()
        if (Build.VERSION.SDK_INT in 26..30 && player?.isPlaying == true) enterPip()
    }

    override fun onPictureInPictureModeChanged(isInPictureInPictureMode: Boolean, newConfig: Configuration) {
        super.onPictureInPictureModeChanged(isInPictureInPictureMode, newConfig)
        pv.useController = !isInPictureInPictureMode
        if (isInPictureInPictureMode) {
            pv.hideController()
            overlay.visibility = View.GONE
            tvStatus.visibility = View.GONE
            tvNumber.visibility = View.GONE
        }
    }

    private val listener = object : Player.Listener {
        override fun onVideoSizeChanged(videoSize: VideoSize) { updatePip(); showQuality() }

        override fun onIsPlayingChanged(isPlaying: Boolean) = updatePip()

        /** Mémorise la langue audio et les sous-titres en cours, pour les prochaines lectures. */
        override fun onTracksChanged(tracks: Tracks) {
            handler.postDelayed({ if (player != null) showQuality() }, 800)
            val audio = tracks.groups.filter { it.type == C.TRACK_TYPE_AUDIO }
            val text = tracks.groups.filter { it.type == C.TRACK_TYPE_TEXT }
            if (audio.size > 1) {
                audio.firstOrNull { it.isSelected }?.let { g ->
                    (0 until g.length).firstOrNull { g.isTrackSelected(it) }?.let { i -> g.getTrackFormat(i).language?.let { Prefs.audioLang = it } }
                }
            }
            if (text.isNotEmpty() && langsApplied) {
                val g = text.firstOrNull { it.isSelected }
                Prefs.textLang = if (g == null) "off" else
                    (0 until g.length).firstOrNull { g.isTrackSelected(it) }?.let { g.getTrackFormat(it).language } ?: Prefs.textLang
            }
        }

        override fun onPlaybackStateChanged(playbackState: Int) {
            when (playbackState) {
                Player.STATE_READY -> {
                    langsApplied = true
                    retries = 0
                    tvStatus.visibility = View.GONE
                }
                Player.STATE_ENDED -> {
                    if (current.live) scheduleRetry() else next(stay = nextOff)
                }
                else -> {}
            }
        }

        override fun onPlayerError(error: PlaybackException) {
            val p = player ?: return
            if (error.errorCode == PlaybackException.ERROR_CODE_BEHIND_LIVE_WINDOW) {
                p.seekToDefaultPosition()
                p.prepare()
                return
            }
            if (current.live || retries < 3) scheduleRetry() else showFatal(error)
        }
    }

    private fun scheduleRetry() {
        retries++
        val delay = (1_000L * retries).coerceAtMost(5_000L)
        tvStatus.text = if (retries > 2) "Reconnexion en cours ($retries)" else "Reconnexion…"
        tvStatus.visibility = View.VISIBLE
        handler.removeCallbacks(retryRunnable)
        handler.postDelayed(retryRunnable, delay)
    }

    private fun showFatal(error: PlaybackException) {
        tvStatus.visibility = View.GONE
        AlertDialog.Builder(this)
            .setTitle("Lecture impossible")
            .setMessage("Ce contenu ne peut pas être lu par le lecteur intégré.\n(${error.errorCodeName})")
            .setPositiveButton("Lecteur externe") { _, _ ->
                if (Nav.openExternal(this, current)) finish()
            }
            .setNeutralButton("Réessayer") { _, _ ->
                retries = 0
                retryRunnable.run()
            }
            .setNegativeButton("Fermer") { _, _ -> finish() }
            .setCancelable(false)
            .show()
    }

    /** Fin de l'épisode : marqué comme vu, puis le suivant (sauf si on a choisi de rester). */
    private fun next(stay: Boolean = false) {
        current.resumeKey?.let {
            Prefs.setPos(it, 0)
            History.finish(current)
            Seen.finished(current)
        }
        hideNext(false)
        if (!stay && index < items.size - 1) {
            index++
            Playback.index = index
            retries = 0
            lastPos = 0
            playCurrent(askResume = true)
        } else {
            finish()
        }
    }

    /** Changement de chaîne : le titre s'affiche tout de suite, le flux démarre quand on arrête de zapper. */
    private fun switchTo(list: List<PlayItem>, i: Int) {
        if (list.isEmpty() || (list === items && i == index)) return
        prevList = items
        prevIndex = index
        Playback.items = list
        index = i.coerceIn(0, list.size - 1)
        Playback.index = index
        retries = 0
        lastPos = 0
        handler.removeCallbacks(retryRunnable)
        tvStatus.visibility = View.GONE
        player?.stop()
        showInfo()
        handler.removeCallbacks(zapRunnable)
        handler.postDelayed(zapRunnable, 350)
    }

    private fun zap(delta: Int) {
        if (items.size <= 1) return
        switchTo(items, (index + delta + items.size) % items.size)
    }

    /** Retour à la chaîne regardée juste avant. */
    private fun previousChannel() {
        val l = prevList
        if (l == null || prevIndex !in l.indices) {
            toast("Pas encore de chaîne précédente")
            return
        }
        switchTo(l, prevIndex)
    }

    /** Saisie d'un numéro de chaîne à la télécommande. */
    private fun typeDigit(d: Int) {
        if (digits.length >= 4) digits = ""
        digits += d
        tvNumber.text = digits
        tvNumber.visibility = View.VISIBLE
        handler.removeCallbacks(digitsRunnable)
        handler.postDelayed(digitsRunnable, 2000)
    }

    private fun commitDigits() {
        handler.removeCallbacks(digitsRunnable)
        val n = digits.toIntOrNull()
        digits = ""
        tvNumber.visibility = View.GONE
        if (n == null || n <= 0) return
        val here = items.indexOfFirst { it.num == n }
        if (here >= 0) {
            switchTo(items, here)
            return
        }
        // pas dans la catégorie en cours : on cherche dans toutes les chaînes
        val all = Lists.peek(Kind.LIVE)?.items?.filter { it.num > 0 && !Hidden.isHidden(Kind.LIVE, it.categoryId) }?.sortedBy { it.num }
        val at = all?.indexOfFirst { it.num == n } ?: -1
        if (all == null || at < 0) {
            toast("Chaîne $n introuvable")
            return
        }
        switchTo(all.map { liveItem(it) }, at)
    }

    private fun saveProgress() {
        val p = player ?: return
        if (items.isEmpty()) return
        val item = current
        if (item.live) return
        val pos = p.currentPosition
        if (pos > 0) lastPos = pos
        val key = item.resumeKey ?: return
        val dur = p.duration
        when {
            dur > 0 && pos >= dur - endMargin(dur, item.seriesId.isNotEmpty()) -> {
                Prefs.setPos(key, 0)
                History.finish(item)
                Seen.finished(item)
            }
            pos > 30_000 -> {
                Prefs.setPos(key, pos)
                History.update(item, pos, dur)
            }
        }
    }

    /** Après une avance ou un recul : commandes affichées, le curseur sur la barre (les appuis suivants continuent d'avancer). */
    private fun showOnBar() {
        pv.showController()
        timeBar?.let { bar -> bar.post { bar.requestFocus() } }
    }

    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        if (nextOn && event.keyCode != KeyEvent.KEYCODE_BACK) return super.dispatchKeyEvent(event)
        val ok = event.keyCode == KeyEvent.KEYCODE_DPAD_CENTER || event.keyCode == KeyEvent.KEYCODE_ENTER
        // chargement bloqué depuis 8 s : OK recharge
        if (ok && event.action == KeyEvent.ACTION_DOWN && event.repeatCount == 0 && canReloadNow() && !pv.isControllerFullyVisible) {
            reloadKey = true
            reload()
            return true
        }
        if (ok && event.action == KeyEvent.ACTION_UP && reloadKey) {
            reloadKey = false
            return true
        }
        if (event.action == KeyEvent.ACTION_DOWN && ::pv.isInitialized && items.isNotEmpty()) {
            val controls = pv.isControllerFullyVisible
            when (event.keyCode) {
                KeyEvent.KEYCODE_CHANNEL_UP -> if (current.live) { zap(1); return true }
                KeyEvent.KEYCODE_CHANNEL_DOWN -> if (current.live) { zap(-1); return true }
            }
            if (current.live) {
                val d = digitOf(event.keyCode)
                if (d >= 0) { typeDigit(d); return true }
                when (event.keyCode) {
                    KeyEvent.KEYCODE_LAST_CHANNEL, KeyEvent.KEYCODE_PROG_BLUE -> { previousChannel(); return true }
                }
            }
            if (!controls) {
                if (current.live) {
                    when (event.keyCode) {
                        KeyEvent.KEYCODE_DPAD_UP -> { zap(-1); return true }
                        KeyEvent.KEYCODE_DPAD_DOWN -> { zap(1); return true }
                        KeyEvent.KEYCODE_DPAD_CENTER, KeyEvent.KEYCODE_ENTER -> {
                            // appui court : commandes (ou valide le numéro) · appui long : chaîne précédente
                            if (event.repeatCount == 0) {
                                okDown = true
                                okLong = false
                            } else if (okDown && !okLong) {
                                okLong = true
                                previousChannel()
                            }
                            return true
                        }
                        KeyEvent.KEYCODE_INFO -> { pv.showController(); return true }
                    }
                } else {
                    val p = player
                    when (event.keyCode) {
                        KeyEvent.KEYCODE_DPAD_LEFT -> if (p != null) {
                            p.seekTo((p.currentPosition - 10_000).coerceAtLeast(0)); showOnBar(); return true
                        }
                        KeyEvent.KEYCODE_DPAD_RIGHT -> if (p != null) {
                            p.seekTo(p.currentPosition + 10_000); showOnBar(); return true
                        }
                    }
                }
            }
        }
        if (event.action == KeyEvent.ACTION_UP && okDown &&
            (event.keyCode == KeyEvent.KEYCODE_DPAD_CENTER || event.keyCode == KeyEvent.KEYCODE_ENTER)
        ) {
            okDown = false
            if (!okLong) {
                if (digits.isNotEmpty()) commitDigits() else pv.showController()
            }
            return true
        }
        return super.dispatchKeyEvent(event)
    }

    private fun digitOf(code: Int): Int = when (code) {
        in KeyEvent.KEYCODE_0..KeyEvent.KEYCODE_9 -> code - KeyEvent.KEYCODE_0
        in KeyEvent.KEYCODE_NUMPAD_0..KeyEvent.KEYCODE_NUMPAD_9 -> code - KeyEvent.KEYCODE_NUMPAD_0
        else -> -1
    }

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        super.onDestroy()
    }
}
