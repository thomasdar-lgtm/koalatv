package com.koala.tv

import androidx.test.core.app.ApplicationProvider
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner

/** Générique appris : moyenne si proche de la valeur précédente, remplacement sinon. */
@RunWith(RobolectricTestRunner::class)
class OutroTest {
    @Test
    fun learn() {
        Outro.init(ApplicationProvider.getApplicationContext())
        assertEquals(0, Outro.learned("42"))
        Outro.learn("42", 90)
        assertEquals(90, Outro.learned("42"))
        Outro.learn("42", 100)
        assertEquals(95, Outro.learned("42"))
        Outro.learn("42", 300)
        assertEquals(300, Outro.learned("42"))
        assertEquals(0, Outro.learned("7"))
        assertEquals(0, Outro.learned(""))
        println("générique appris : OK")
    }
}
