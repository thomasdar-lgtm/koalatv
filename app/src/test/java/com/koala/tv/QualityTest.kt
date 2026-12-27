package com.koala.tv

import androidx.media3.common.Format
import androidx.media3.common.MimeTypes
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner

@RunWith(RobolectricTestRunner::class)
class QualityTest {
    @Test
    fun text() {
        val v = Format.Builder().setSampleMimeType(MimeTypes.VIDEO_H264).setWidth(1920).setHeight(800).build()
        val a = Format.Builder().setSampleMimeType(MimeTypes.AUDIO_AC3).setChannelCount(6).setAverageBitrate(384000).setLanguage("fr").build()
        assertEquals("Image  1080p H.264     Son  Français · Dolby Digital 5.1 · 384 kbit/s", qualityText(v, a))
        assertEquals("", qualityText(null, null))
        assertEquals("Image  576p", qualityText(null, null, 720, 576))
    }
}
