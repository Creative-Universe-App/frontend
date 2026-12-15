"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Image from "next/image";
import imageTemplate from "../../../public/login/image-template.jpg";

import styles from "./Artwork.module.css";

const motionProperties = ["--art-x", "--art-y", "--art-tilt-x", "--art-tilt-y"];

export default function Artwork() {
  const pendingFrame = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const reducedMotion = useRef<MediaQueryList | null>(null);

  useEffect(() => () => cancelAnimationFrame(pendingFrame.current), []);

  function moveArtwork(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const motionPreference = reducedMotion.current ??=
      window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    pointer.current.x = event.clientX;
    pointer.current.y = event.clientY;
    if (pendingFrame.current) return;

    const artwork = event.currentTarget;
    pendingFrame.current = requestAnimationFrame(() => {
      pendingFrame.current = 0;
      const bounds = artwork.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const x = (pointer.current.x - bounds.left) / bounds.width - 0.5;
      const y = (pointer.current.y - bounds.top) / bounds.height - 0.5;
      artwork.style.setProperty("--art-x", `${x * 18}px`);
      artwork.style.setProperty("--art-y", `${y * 14}px`);
      artwork.style.setProperty("--art-tilt-x", `${-y * 5}deg`);
      artwork.style.setProperty("--art-tilt-y", `${x * 5}deg`);
    });
  }

  function resetArtwork(event: PointerEvent<HTMLDivElement>) {
    cancelAnimationFrame(pendingFrame.current);
    pendingFrame.current = 0;
    for (const property of motionProperties) {
      event.currentTarget.style.removeProperty(property);
    }
  }
  return (
    <div
      className={`${styles.artwork} hidden lg:block`}
      data-login-artwork
      aria-hidden="true"
      onPointerMove={moveArtwork}
      onPointerLeave={resetArtwork}
    >
      <span className={`${styles.backing} ${styles.backingLime}`} />
      <span className={`${styles.backing} ${styles.backingPink}`} />
      <span className={`${styles.backing} ${styles.backingViolet}`} />
      <span className={`${styles.backing} ${styles.backingBlue}`} />
      <span className={styles.registration} />
      <div className={styles.print}>
        <Image
          src={imageTemplate}
          alt=""
          sizes="(max-width: 1023px) 320px, (max-width: 1439px) 44vw, 640px"
          loading="eager"
          unoptimized
        />
        <span className={styles.printEdge} />
      </div>
      <span className={styles.star} />
      <span className={`${styles.sticker} ${styles.universe}`}>
        <span className={styles.stickerFace}>
          <span className={styles.typingText}>Creative Universe</span>
          <span className={styles.universeArrow}>↗</span>
        </span>
      </span>
      <span className={`${styles.sticker} ${styles.creativity}`}>
        <span className={styles.stickerFace}>
          Creativity <span>✳</span>
        </span>
      </span>
      <span className={`${styles.sticker} ${styles.ideas}`}>
        <span className={styles.stickerFace}>
          Ideas <span>↗</span>
        </span>
      </span>
      <span className={`${styles.sticker} ${styles.imagine}`}>
        <span className={styles.stickerFace}>IMAGINATION</span>
      </span>
      <span className={`${styles.sticker} ${styles.pixels}`}>
        <span className={styles.stickerFace} />
      </span>
    </div>
  );
}
