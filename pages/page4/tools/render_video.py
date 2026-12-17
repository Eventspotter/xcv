"""Render the exact output of lily_bouquet.py to video/lily_bouquet.mp4 with visible progress.

Uses the unmodified Painter/Exporter settings from lily_bouquet.py
(same scene, same frames), just with progress logging and a fixed output path.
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

# numpy's einsum crashes (access violation) when called from several threads on
# this Python/numpy build, so render single-threaded. Output is identical.
lb.WORKERS = 1

SCALE = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
OUT = Path(__file__).resolve().parents[1] / lb.VIDEO_FOLDER / "lily_bouquet.mp4"


def main() -> None:
    width, height = (2 * round(v * SCALE / 2) for v in (lb.WIDTH, lb.HEIGHT))
    pygame.init()
    pygame.display.set_mode((1, 1))
    OUT.parent.mkdir(exist_ok=True)
    temp = OUT.with_suffix(".part.mp4")
    painter = lb.Painter(width, height)
    total = round((lb.INTRO_SECONDS + lb.LOOP_SECONDS) * lb.FPS)
    writer = imageio.get_writer(str(temp), fps=lb.FPS, codec="libx264", quality=None,
                                pixelformat="yuv420p", macro_block_size=2,
                                ffmpeg_params=["-crf", "18", "-preset", "medium", "-movflags", "+faststart"])
    started = time.time()
    try:
        for i in range(total):
            canvas = painter.draw(i / lb.FPS)
            writer.append_data(pygame.surfarray.array3d(canvas).swapaxes(0, 1).copy())
            if i % 10 == 0 or i == total - 1:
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
