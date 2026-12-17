"""Render the exact output of lily_bouquet.py to video/lily_bouquet.mp4 in 16:9 widescreen without HUD.

Overrides canvas dimensions to 1920x1080 (desktop 16:9) with matching VIEW_WIDTH
so the bouquet is never clipped horizontally, and disables the bottom-left HUD.
"""
from __future__ import annotations

import os
import sys
import time
from pathlib import Path

os.environ.setdefault("SDL_VIDEODRIVER", "dummy")
sys.path.insert(0, str(Path(__file__).resolve().parent))

import imageio.v2 as imageio
import pygame

import lily_bouquet as lb

# Single-threaded to avoid numpy einsum access violation on this Python/numpy build.
lb.WORKERS = 1

# Desktop 16:9 widescreen framing (prevents mobile-style side cropping)
lb.WIDTH = 1920
lb.HEIGHT = 1080
lb.VIEW_WIDTH = 15.8
lb.CENTER_HEIGHT = 1.25
lb.CLOSEUP_ZOOM = 1.65
lb.CHAR_SIZE = 9

# Hide the bottom-left HUD (username, rotation, bloom, letters)
lb.Painter._draw_hud = lambda self, angle, bloom, letters: None

SCALE = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
TEST_ONLY = "--test-frame" in sys.argv
OUT = Path(__file__).resolve().parents[1] / lb.VIDEO_FOLDER / "lily_bouquet.mp4"


def main() -> None:
    width, height = (2 * round(v * SCALE / 2) for v in (lb.WIDTH, lb.HEIGHT))
    pygame.init()
    pygame.display.set_mode((1, 1))
    OUT.parent.mkdir(exist_ok=True)
    painter = lb.Painter(width, height)

    if TEST_ONLY:
        for sec in (4.5, 9.5):
            canvas = painter.draw(sec)
            pygame.image.save(canvas, str(OUT.parent / f"test_{sec:.1f}s.png"))
        print("saved test frames", flush=True)
        pygame.quit()
        return

    temp = OUT.with_suffix(".part.mp4")
    total = round((lb.INTRO_SECONDS + lb.LOOP_SECONDS) * lb.FPS)
    writer = imageio.get_writer(str(temp), fps=lb.FPS, codec="libx264", quality=None,
                                pixelformat="yuv420p", macro_block_size=2,
                                ffmpeg_params=["-crf", "19", "-preset", "medium", "-movflags", "+faststart"])
    started = time.time()
    try:
        for i in range(total):
            canvas = painter.draw(i / lb.FPS)
            writer.append_data(pygame.surfarray.array3d(canvas).swapaxes(0, 1).copy())
            if i % 15 == 0 or i == total - 1:
                print(f"frame {i + 1}/{total}  {time.time() - started:.0f}s", flush=True)
        writer.close()
        temp.replace(OUT)
        print(f"saved {OUT}", flush=True)
    except BaseException:
        writer.close()
        temp.unlink(missing_ok=True)
        raise
    finally:
        pygame.quit()


if __name__ == "__main__":
    main()
