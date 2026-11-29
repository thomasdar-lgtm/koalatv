package com.koala.tv

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONObject

/**
 * Générique de fin d'une série : durée apprise quand on passe à l'épisode suivant à la main pendant le générique,
 * ou trouvée par la TV LG dans les chapitres du fichier. Partagée entre les appareils du compte (h/<compte>/o/<série>).
 */
object Outro {
    private var sp: SharedPreferences? = null

    fun init(c: Context) {
        sp = c.getSharedPreferences("koalatv_outro", Context.MODE_PRIVATE)
    }

    private fun read(sid: String): Pair<Int, Long>? {
        val v = sp?.getString(sid, null) ?: return null
        return try {
            val o = JSONObject(v)
            Pair(o.optInt("s"), o.optLong("at"))
        } catch (e: Exception) {
            null
        }
    }

    private fun write(sid: String, s: Int, at: Long, share: Boolean) {
        val o = JSONObject().put("s", s).put("at", at)
        sp?.edit()?.putString(sid, o.toString())?.apply()
        if (share) Sync.putRaw("o/$sid", o.toString())
    }

    /** Secondes avant la fin où commence le générique, 0 si inconnu. */
    fun learned(sid: String?): Int = if (sid.isNullOrEmpty()) 0 else read(sid)?.first?.takeIf { it > 0 } ?: 0

    /** Passage à la main à l'épisode suivant, `left` secondes avant la fin. */
    fun learn(sid: String?, left: Long) {
        if (sid.isNullOrEmpty()) return
        var s = left.toInt()
        val o = read(sid)
        // même générique que la dernière fois : moyenne, sinon la nouvelle valeur
        if (o != null && kotlin.math.abs(o.first - s) <= 30) s = (o.first + s) / 2
        write(sid, s, System.currentTimeMillis(), true)
    }

    /** Valeur la plus récente du compte (apprise ou lue dans les chapitres par un autre appareil). */
    suspend fun pull(sid: String?) {
        if (sid.isNullOrEmpty()) return
        val r = Sync.getRaw("o/$sid") ?: return
        val s = r.optInt("s")
        if (s <= 0) return
        val at = r.optLong("at")
        val o = read(sid)
        if (o == null || at > o.second) write(sid, s, at, false)
    }
}
