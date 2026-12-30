// Mini-façade libretro : charge un jeu, avance d'une image, donne l'image en RVBA et le son.
#include <stdlib.h>
#include <string.h>
#include <stdarg.h>
#include <stdio.h>
#include <emscripten.h>
#include "libretro.h"
static enum retro_pixel_format fmt = RETRO_PIXEL_FORMAT_0RGB1555;
static uint32_t *img; static unsigned W, H; static int16_t son[2 * 32768]; static int nson; static unsigned pad; static int muet;
static struct retro_system_av_info av;
static void journal(enum retro_log_level l, const char *f, ...) { (void)l; (void)f; }
static bool env(unsigned c, void *d) {
  switch (c) {
    case RETRO_ENVIRONMENT_SET_PIXEL_FORMAT: fmt = *(enum retro_pixel_format *)d; return true;
    case RETRO_ENVIRONMENT_GET_LOG_INTERFACE: ((struct retro_log_callback *)d)->log = journal; return true;
    case RETRO_ENVIRONMENT_GET_SYSTEM_DIRECTORY: case RETRO_ENVIRONMENT_GET_SAVE_DIRECTORY: *(const char **)d = "/"; return true;
    case RETRO_ENVIRONMENT_GET_CAN_DUPE: *(bool *)d = true; return true;
    case RETRO_ENVIRONMENT_GET_VARIABLE: ((struct retro_variable *)d)->value = NULL; return false;
    case RETRO_ENVIRONMENT_GET_VARIABLE_UPDATE: *(bool *)d = false; return true;
    case RETRO_ENVIRONMENT_GET_INPUT_BITMASKS: return true;
    case RETRO_ENVIRONMENT_SET_GEOMETRY: av.geometry = *(struct retro_game_geometry *)d; return true;
    case RETRO_ENVIRONMENT_SET_SYSTEM_AV_INFO: av = *(struct retro_system_av_info *)d; return true;
  }
  return false;
}
static void video(const void *d, unsigned w, unsigned h, size_t p) {
  if (!d || muet) return;
  if (w * h > 1024 * 1024) return;
  W = w; H = h;
  uint32_t *o = img;
  for (unsigned y = 0; y < h; y++) {
    const uint8_t *l = (const uint8_t *)d + y * p;
    if (fmt == RETRO_PIXEL_FORMAT_XRGB8888) for (unsigned x = 0; x < w; x++) { uint32_t v = ((const uint32_t *)l)[x]; *o++ = 0xFF000000u | ((v & 0xFF) << 16) | (v & 0xFF00) | ((v >> 16) & 0xFF); }
    else if (fmt == RETRO_PIXEL_FORMAT_RGB565) for (unsigned x = 0; x < w; x++) { uint32_t v = ((const uint16_t *)l)[x], r = v >> 11, g = (v >> 5) & 63, b = v & 31; *o++ = 0xFF000000u | (((b << 3) | (b >> 2)) << 16) | (((g << 2) | (g >> 4)) << 8) | ((r << 3) | (r >> 2)); }
    else for (unsigned x = 0; x < w; x++) { uint32_t v = ((const uint16_t *)l)[x], r = (v >> 10) & 31, g = (v >> 5) & 31, b = v & 31; *o++ = 0xFF000000u | (((b << 3) | (b >> 2)) << 16) | (((g << 3) | (g >> 2)) << 8) | ((r << 3) | (r >> 2)); }
  }
}
static size_t lot(const int16_t *d, size_t n) { if (nson + (int)n <= 32768) { memcpy(son + 2 * nson, d, n * 4); nson += n; } return n; }
static void un(int16_t l, int16_t r) { int16_t v[2] = { l, r }; lot(v, 1); }
static void lire(void) {}
static int16_t etat(unsigned p, unsigned t, unsigned i, unsigned id) { (void)i; if (p || (t & 0xFF) != RETRO_DEVICE_JOYPAD) return 0; return id == RETRO_DEVICE_ID_JOYPAD_MASK ? (int16_t)pad : (pad >> id) & 1; }
EMSCRIPTEN_KEEPALIVE int fe_charger(uint8_t *d, int n, const char *nom) {
  struct retro_game_info g = { nom, d, n, NULL }; struct retro_system_info s = { 0 };
  if (!img) img = malloc(1024 * 1024 * 4);
  retro_set_environment(env); retro_set_video_refresh(video); retro_set_audio_sample(un); retro_set_audio_sample_batch(lot); retro_set_input_poll(lire); retro_set_input_state(etat);
  retro_init(); retro_get_system_info(&s);
  if (s.need_fullpath) { FILE *f = fopen(nom, "wb"); fwrite(d, 1, n, f); fclose(f); }
  if (!retro_load_game(&g)) return 0;
  retro_get_system_av_info(&av); retro_set_controller_port_device(0, RETRO_DEVICE_JOYPAD);
  return 1;
}
EMSCRIPTEN_KEEPALIVE void fe_image(unsigned boutons, int cache) { pad = boutons; muet = cache; nson = 0; retro_run(); }
/* mesure : n images d'affilée, dessin compris, sans attendre */
EMSCRIPTEN_KEEPALIVE void fe_serie(int n, unsigned boutons) { for (int i = 0; i < n; i++) { pad = (i / 8) % 4 == 0 ? boutons : boutons & 0xF0; muet = 0; nson = 0; retro_run(); } }
EMSCRIPTEN_KEEPALIVE uint32_t *fe_pixels(void) { return img; }
EMSCRIPTEN_KEEPALIVE int fe_l(void) { return W; }
EMSCRIPTEN_KEEPALIVE int fe_h(void) { return H; }
EMSCRIPTEN_KEEPALIVE int16_t *fe_son(void) { return son; }
EMSCRIPTEN_KEEPALIVE int fe_nson(void) { return nson; }
EMSCRIPTEN_KEEPALIVE double fe_ips(void) { return av.timing.fps; }
EMSCRIPTEN_KEEPALIVE double fe_hz(void) { return av.timing.sample_rate; }
EMSCRIPTEN_KEEPALIVE double fe_ratio(void) { return av.geometry.aspect_ratio; }
EMSCRIPTEN_KEEPALIVE int fe_etat(void) { return (int)retro_serialize_size(); }
