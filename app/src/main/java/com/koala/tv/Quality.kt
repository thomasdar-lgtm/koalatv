package com.koala.tv

import androidx.media3.common.C
import androidx.media3.common.Format
import androidx.media3.common.MimeTypes
import java.util.Locale

/** « Image 1080p H.264 · 3,1 Mbit/s     Son Français · Dolby Digital 5.1 · 384 kbit/s » (ce qui est connu seulement). */
@androidx.annotation.OptIn(androidx.media3.common.util.UnstableApi::class)
fun qualityText(v: Format?, a: Format?, width: Int = 0, height: Int = 0): String {
    val img = ArrayList<String>()
    val son = ArrayList<String>()
    val w = if (width > 0) width else v?.width ?: 0
    val h = if (height > 0) height else v?.height ?: 0
    if (w > 0) {
        val res = when {
            w >= 3000 -> "4K"
            w >= 1800 || h >= 1000 -> "1080p"
            w >= 1200 || h >= 700 -> "720p"
            else -> "${h}p"
        }
        img.add((res + " " + codecName(v?.sampleMimeType)).trim())
        when {
            v?.sampleMimeType == MimeTypes.VIDEO_DOLBY_VISION -> img.add("Dolby Vision")
            v?.colorInfo?.colorTransfer == C.COLOR_TRANSFER_ST2084 -> img.add("HDR10")
            v?.colorInfo?.colorTransfer == C.COLOR_TRANSFER_HLG -> img.add("HLG")
        }
        if (v != null && v.bitrate > 0) img.add(String.format(Locale.FRANCE, "%.1f Mbit/s", v.bitrate / 1e6))
    }
    if (a != null) {
        val lang = a.language?.takeIf { it != "und" }?.let { Locale.forLanguageTag(it).getDisplayLanguage(Locale.FRANCE) }.orEmpty()
        if (lang.isNotEmpty()) son.add(lang.replaceFirstChar { it.titlecase(Locale.FRANCE) })
        val ch = when (a.channelCount) {
            1 -> "mono"
            2 -> "stéréo"
            6 -> "5.1"
            8 -> "7.1"
            else -> if (a.channelCount > 0) "${a.channelCount} canaux" else ""
        }
        (codecName(a.sampleMimeType) + " " + ch).trim().let { if (it.isNotEmpty()) son.add(it) }
        if (a.bitrate > 0) son.add("${a.bitrate / 1000} kbit/s")
    }
    return listOfNotNull(
        img.takeIf { it.isNotEmpty() }?.joinToString(" · ", "Image  "),
        son.takeIf { it.isNotEmpty() }?.joinToString(" · ", "Son  "),
    ).joinToString("     ")
}

private fun codecName(mime: String?): String = when (mime) {
    MimeTypes.VIDEO_H264 -> "H.264"
    MimeTypes.VIDEO_H265 -> "H.265"
    MimeTypes.VIDEO_AV1 -> "AV1"
    MimeTypes.VIDEO_VP9 -> "VP9"
    MimeTypes.VIDEO_MPEG2 -> "MPEG-2"
    MimeTypes.VIDEO_MP4V -> "MPEG-4"
    MimeTypes.AUDIO_AC3 -> "Dolby Digital"
    MimeTypes.AUDIO_E_AC3, MimeTypes.AUDIO_E_AC3_JOC -> "Dolby Digital+"
    MimeTypes.AUDIO_TRUEHD -> "Dolby TrueHD"
    MimeTypes.AUDIO_DTS, MimeTypes.AUDIO_DTS_HD, MimeTypes.AUDIO_DTS_EXPRESS -> "DTS"
    MimeTypes.AUDIO_AAC -> "AAC"
    MimeTypes.AUDIO_MPEG -> "MP3"
    MimeTypes.AUDIO_MPEG_L2 -> "MP2"
    MimeTypes.AUDIO_OPUS -> "Opus"
    MimeTypes.AUDIO_FLAC -> "FLAC"
    else -> ""
}
