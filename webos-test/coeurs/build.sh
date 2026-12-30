#!/bin/bash
cd /home/claude/coeurs
export EMCC_CFLAGS="-O3"
b(){ # dossier makefile nom
 ( cd $1; T0=$(date +%s); emmake make -j2 -f $2 platform=emscripten $3 > /home/claude/coeurs/$4.log 2>&1; echo "$4 : code $? $(( $(date +%s)-T0 ))s $(ls -la *libretro_emscripten.* 2>/dev/null | awk '{print $5,$9}' | tr '\n' ' ')" )
}
b libretro-fceumm Makefile.libretro "" fceumm
b gambatte-libretro Makefile.libretro "" gambatte
b Genesis-Plus-GX Makefile.libretro "" gpgx
b mgba Makefile.libretro "" mgba
b snes9x/libretro Makefile "" snes9x
echo FIN
