package com.koala.tv

import android.os.Bundle
import android.view.View
import android.widget.ImageView
import android.widget.ProgressBar
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import coil.load
import kotlinx.coroutines.launch

class SeriesActivity : BaseActivity() {

    private var seriesId = ""
    private var seriesName = ""
    private var cover = ""
    private var episodes: List<Episode> = emptyList()
    private var seasons: List<Int> = emptyList()
    private var seasonIdx = 0
    private lateinit var seasonAdapter: CatAdapter
    private lateinit var epAdapter: EpisodeAdapter
    private lateinit var rvSeasons: RecyclerView
    private lateinit var rvEpisodes: RecyclerView
    private lateinit var progress: ProgressBar
    private lateinit var tvEmpty: TextView
    private lateinit var tvHead: TextView
    private lateinit var tvCount: TextView

    /** Catégories en colonne à gauche (grand écran) ou en puces au-dessus (téléphone). */
    private val sidePanel: Boolean get() = rvSeasons.tag != "chips"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_series)
        setupBack()
        seriesId = intent.getStringExtra("id") ?: ""
        seriesName = intent.getStringExtra("name") ?: ""
        cover = intent.getStringExtra("cover") ?: ""
        seasonIdx = savedInstanceState?.getInt("season", -1) ?: -1

        findViewById<TextView>(R.id.tv_title).text = seriesName
        if (cover.startsWith("http", true)) findViewById<ImageView>(R.id.iv_cover).load(cover) { crossfade(150) }

        rvSeasons = findViewById(R.id.rv_cats)
        rvEpisodes = findViewById(R.id.rv_items)
        progress = findViewById(R.id.progress)
        tvEmpty = findViewById(R.id.tv_empty)
        tvHead = findViewById(R.id.tv_head)
        tvCount = findViewById(R.id.tv_count)

        val wide = sidePanel
        seasonAdapter = CatAdapter(
            if (wide) R.layout.item_category else R.layout.item_chip,
            onFocus = { pos -> if (pos != seasonAdapter.selected) showSeason(pos) },
            onClick = { pos ->
                if (pos != seasonAdapter.selected) showSeason(pos)
                if (wide) rvEpisodes.post { rvEpisodes.findViewHolderForAdapterPosition(0)?.itemView?.requestFocus() }
            },
        )
        rvSeasons.layoutManager = LinearLayoutManager(this, if (wide) RecyclerView.VERTICAL else RecyclerView.HORIZONTAL, false)
        rvSeasons.adapter = seasonAdapter
        rvSeasons.itemAnimator = null

        epAdapter = EpisodeAdapter({ pos -> playEpisode(pos) }, { pos -> episodeMenu(pos) })
        epAdapter.seriesName = seriesName
        rvEpisodes.layoutManager = LinearLayoutManager(this)
        rvEpisodes.adapter = epAdapter
        rvEpisodes.itemAnimator = null

        tvEmpty.setOnClickListener { if (episodes.isEmpty()) load() }
        load()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putInt("season", seasonIdx)
    }

    private val dlRefresh: () -> Unit = { if (::epAdapter.isInitialized) epAdapter.notifyDataSetChanged() }

    override fun onPause() {
        Downloads.unlisten(dlRefresh)
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        Downloads.listen(dlRefresh)
        Relay.refreshSoon { if (::epAdapter.isInitialized) epAdapter.notifyDataSetChanged() }
        // retour (du lecteur notamment) : on se replace sur l'épisode à voir, progression à jour
        if (resumedOnce && episodes.isNotEmpty()) focusNext() else epAdapter.notifyDataSetChanged()
        resumedOnce = true
    }

    private fun load() {
        progress.visibility = View.VISIBLE
        tvEmpty.visibility = View.GONE
        lifecycleScope.launch {
            try {
                episodes = Xtream.seriesEpisodes(seriesId)
                Sync.pullSeen()
                // série dont des épisodes ont été vus : elle entre dans l'historique
                if (!Seen.has("s$seriesId")) {
                    val last = episodes.maxOfOrNull { Seen.at("e${it.id}") } ?: 0
                    if (last > 0) Seen.touch("s$seriesId", last)
                }
                seasons = episodes.map { it.season }.distinct().sorted()
                if (episodes.isEmpty()) {
                    showMessage("Aucun épisode disponible.", false)
                } else {
                    seasonAdapter.submit(seasons.map { s ->
                        // colonne étroite du téléphone : « S1 », « S2 »… sans le nombre d'épisodes
                        if (rvSeasons.layoutParams.width !in 1..dp(150)) Category(s.toString(), if (s <= 0) "Épisodes" else "Saison $s", episodes.count { it.season == s })
                        else Category(s.toString(), if (s <= 0) "Ép." else "S$s", -1)
                    })
                    focusNext(restore = seasonIdx >= 0)
                }
            } catch (e: Exception) {
                showMessage("Impossible de charger la série.\n${e.message ?: ""}\n\nToucher pour réessayer", true)
            } finally {
                progress.visibility = View.GONE
            }
        }
    }

    /** Se place sur l'épisode en cours, sinon sur celui qui suit le dernier vu (`restore` : garder la saison affichée). */
    private fun focusNext(restore: Boolean = false) {
        if (episodes.isEmpty()) return
        val target = if (!restore) nextToWatch() else -1
        val start = if (target >= 0) seasons.indexOf(episodes[target].season).coerceAtLeast(0) else seasonIdx.coerceIn(0, seasons.size - 1)
        showSeason(start)
        rvSeasons.scrollToPosition(start)
        val epPos = if (target >= 0) epAdapter.items.indexOf(episodes[target]) else -1
        if (epPos > 0 || (epPos == 0 && target > 0) || (target >= 0 && started(episodes[target]))) {
            rvEpisodes.scrollToPosition(epPos)
            rvEpisodes.post { rvEpisodes.findViewHolderForAdapterPosition(epPos)?.itemView?.requestFocus() }
        } else if (sidePanel) {
            rvSeasons.post { rvSeasons.findViewHolderForAdapterPosition(start)?.itemView?.requestFocus() }
        }
    }

    private var resumedOnce = false

    private fun started(e: Episode) = Prefs.getPos("e${e.id}") > 0 || Seen.has("e${e.id}")

    private fun nextToWatch(): Int {
        val last = History.all().filter { it.seriesId == seriesId }.maxByOrNull { it.at }
        return episodeToWatch(episodes.map { "e${it.id}" }, last?.key, last?.done == true, { Prefs.getPos(it) > 0 }, { Seen.has(it) })
    }

    private fun showMessage(msg: String, retry: Boolean) {
        tvEmpty.text = msg
        tvEmpty.visibility = View.VISIBLE
        tvEmpty.isFocusable = retry
        tvEmpty.isClickable = retry
        if (retry) tvEmpty.requestFocus()
    }

    private fun showSeason(pos: Int) {
        val s = seasons.getOrNull(pos) ?: return
        seasonIdx = pos
        seasonAdapter.setSelected(pos)
        val list = episodes.filter { it.season == s }
        epAdapter.submit(list)
        rvEpisodes.scrollToPosition(0)
        tvHead.text = if (s <= 0) "Épisodes" else "Saison $s"
        tvCount.text = plural(list.size, "épisode", "épisodes")
        if (!sidePanel) rvSeasons.smoothScrollToPosition(pos)
    }

    /** Appui long sur un épisode : téléchargement (l'épisode, les 3 suivants, la saison) ou suppression. */
    private fun episodeMenu(pos: Int) {
        val e = epAdapter.items.getOrNull(pos) ?: return
        val all = episodePlayList(seriesId, seriesName, cover, episodes)
        val season = episodePlayList(seriesId, seriesName, cover, epAdapter.items)
        val me = season[pos]
        val d = Downloads.get(me.resumeKey)
        val pc = Relay.get(me.resumeKey)
        val opts = ArrayList<Pair<String, () -> Unit>>()
        val from = all.indexOfFirst { it.resumeKey == me.resumeKey }.coerceAtLeast(0)
        val seasonLabel = if (e.season > 0) "toute la saison ${e.season}" else "tous les épisodes"
        if (Relay.known) {
            // sur le PC de la maison : il télécharge pendant que personne ne regarde
            if (pc == null) {
                opts.add("Sur le PC : cet épisode" to { sendPc(listOf(me)) })
                opts.add("Sur le PC : 3 épisodes à partir de celui-ci" to { sendPc(all.drop(from).take(3)) })
                opts.add("Sur le PC : $seasonLabel" to { sendPc(season) })
                opts.add("Sur le PC : toute la série" to { sendPc(all) })
            } else {
                if (pc.state == "echec") opts.add("Réessayer sur le PC" to { Relay.retry(pc.key) })
                opts.add((if (pc.state == "fini") "Supprimer du PC" else "Annuler sur le PC") to { Relay.remove(pc.key) })
            }
        }
        if (d == null) {
            val here = if (Relay.known) "Sur cet appareil : " else "Télécharger "
            opts.add(here + (if (Relay.known) "cet épisode" else "l'épisode") to { add(listOf(me)) })
            opts.add(here + (if (Relay.known) "3 épisodes à partir de celui-ci" else "les 3 épisodes à partir de celui-ci") to { add(all.drop(from).take(3)) })
            opts.add(here + seasonLabel to { add(season) })
        } else {
            if (d.state == Downloads.State.FAILED) opts.add("Réessayer le téléchargement" to { Downloads.retry(d.key) })
            opts.add((if (d.state == Downloads.State.DONE) "Supprimer le téléchargement" else "Annuler le téléchargement") to { Downloads.remove(d.key) })
        }
        opts.add("Voir les téléchargements" to { startActivity(android.content.Intent(this, DownloadsActivity::class.java)) })
        androidx.appcompat.app.AlertDialog.Builder(this).setTitle(me.title)
            .setItems(opts.map { it.first }.toTypedArray()) { _, w -> opts[w].second(); epAdapter.notifyDataSetChanged() }
            .show()
    }

    private fun sendPc(items: List<PlayItem>) {
        val n = Relay.send(items)
        toast(if (n == 0) "Déjà sur le PC" else if (n == 1) "Envoyé au PC" else "$n épisodes envoyés au PC")
        epAdapter.notifyDataSetChanged()
    }

    private fun add(items: List<PlayItem>) {
        val n = Downloads.add(items)
        DownloadsActivity.askNotifications(this)
        toast(if (n == 0) "Déjà dans les téléchargements" else if (n == 1) "Ajouté aux téléchargements" else "$n épisodes ajoutés aux téléchargements")
    }

    private fun playEpisode(pos: Int) {
        // toute la série : après le dernier épisode d'une saison, on enchaîne sur la saison suivante
        val at = episodes.indexOf(epAdapter.items.getOrNull(pos) ?: return)
        if (at >= 0) Nav.play(this, episodePlayList(seriesId, seriesName, cover, episodes), at)
    }
}

/**
 * Index de l'épisode à proposer : le dernier regardé s'il n'est pas fini, sinon celui qui le suit (saison suivante comprise).
 * Un vieil épisode resté commencé dans une saison déjà passée ne compte pas.
 */
fun episodeToWatch(keys: List<String>, last: String?, lastDone: Boolean, started: (String) -> Boolean, seen: (String) -> Boolean): Int {
    if (keys.isEmpty()) return 0
    val at = keys.indexOf(last)
    if (at >= 0) return if (lastDone) minOf(at + 1, keys.size - 1) else at
    val lastSeen = keys.indexOfLast(seen)
    val best = keys.indexOfLast(started)
    if (best > lastSeen) return best
    return if (lastSeen < 0) 0 else minOf(lastSeen + 1, keys.size - 1)
}
