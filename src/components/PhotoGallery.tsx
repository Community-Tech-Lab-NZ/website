"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryPhoto = { src: string; alt: string; width: number; height: number };

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kowhai";
const CONTROL = `flex size-7 items-center justify-center rounded-full bg-ink/70 text-oat transition-colors hover:bg-ink ${FOCUS}`;

/* A grid of photos that open large in a native <dialog>: Esc, focus trapping
 * and focus return come from the browser. Arrows and swipe step through. */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = useRef(0);
  const [index, setIndex] = useState<number | null>(null);

  const step = useCallback(
    (by: number) =>
      setIndex((i) => {
        if (i === null) return i;
        last.current = (i + by + photos.length) % photos.length;
        return last.current;
      }),
    [photos.length],
  );

  // A modal dialog does not stop the page behind it scrolling.
  useEffect(() => {
    if (index === null) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [index]);

  const open = (i: number) => {
    last.current = i;
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  const photo = index === null ? null : photos[index];
  const neighbours =
    index === null
      ? []
      : [photos[(index + 1) % photos.length], photos[(index - 1 + photos.length) % photos.length]];

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(i)}
              className={`block w-full cursor-zoom-in overflow-hidden rounded-card ${FOCUS}`}
            >
              <span className="sr-only">Open larger: </span>
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                quality={90}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                priority={i < 3}
                className="h-auto w-full transition-transform duration-[var(--duration-base)] hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => {
          setIndex(null);
          // Back to the photo last viewed, which may not be the one opened.
          thumbs.current[last.current]?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 backdrop:bg-ink"
      >
        {photo && (
          <div
            className="flex h-full flex-col items-center justify-center gap-4 px-4 py-8 sm:px-9"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <button type="button" onClick={close} aria-label="Close" className={`absolute top-4 right-4 ${CONTROL}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              quality={90}
              sizes="100vw"
              className="h-auto max-h-[calc(100dvh-13rem)] w-auto max-w-full rounded-card object-contain"
            />
            {/* The description is announced, not shown: it's written for screen readers. */}
            <p className="font-meta text-body-sm text-oat/60" aria-live="polite">
              <span className="sr-only">{photo.alt}. </span>
              {(index ?? 0) + 1} of {photos.length}
            </p>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className={`absolute top-1/2 left-3 -translate-y-1/2 max-sm:top-auto max-sm:bottom-4 max-sm:translate-y-0 ${CONTROL}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className={`absolute top-1/2 right-3 -translate-y-1/2 max-sm:top-auto max-sm:bottom-4 max-sm:translate-y-0 ${CONTROL}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Next and previous, fetched ahead so stepping is instant. */}
            <div aria-hidden="true" className="hidden">
              {neighbours.map((n) => (
                <Image key={n.src} src={n.src} alt="" width={n.width} height={n.height} quality={90} sizes="100vw" loading="eager" />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
