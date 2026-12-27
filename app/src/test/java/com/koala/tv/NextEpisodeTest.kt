package com.koala.tv

import org.junit.Assert.assertEquals
import org.junit.Test

/** Épisode proposé sur la fiche d'une série : 2 saisons de 3 épisodes. */
class NextEpisodeTest {
    private val eps = listOf("a1", "a2", "a3", "b1", "b2", "b3")
    private fun next(last: String?, done: Boolean, started: Set<String> = emptySet(), seen: Set<String> = emptySet()) =
        episodeToWatch(eps, last, done, { it in started }, { it in seen })

    @Test
    fun choice() {
        assertEquals("saison finie : la suivante, malgré un vieil épisode commencé", 3, next("a3", true, setOf("a1"), setOf("a1", "a2", "a3")))
        assertEquals("épisode en cours", 4, next("b2", false, setOf("b2"), setOf("a1")))
        assertEquals("retour en arrière voulu", 1, next("a2", false, setOf("a2"), eps.toSet()))
        assertEquals("série finie : dernier épisode", 5, next("b3", true, emptySet(), eps.toSet()))
        assertEquals("sans historique : après le dernier vu", 3, next(null, false, setOf("a1"), setOf("a1", "a2", "a3")))
        assertEquals("sans historique : commencé plus loin", 4, next(null, false, setOf("b2"), setOf("a1")))
        assertEquals("jamais vue", 0, next(null, false))
    }
}
