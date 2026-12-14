"use client";

import type { PointerEvent } from "react";
import Image from "next/image";

import styles from "./Artwork.module.css";

export default function Artwork() {
  function moveArtwork(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--art-x", `${x * 18}px`);
    event.currentTarget.style.setProperty("--art-y", `${y * 14}px`);
    event.currentTarget.style.setProperty("--art-tilt-x", `${-y * 5}deg`);
    event.currentTarget.style.setProperty("--art-tilt-y", `${x * 5}deg`);
  }
  return (
    <div
      className={`${styles.artwork} hidden lg:block`}
      data-login-artwork
      aria-hidden="true"
      onPointerMove={moveArtwork}
      onPointerLeave={(event) => {
        for (const token of [
          "--art-x",
          "--art-y",
          "--art-tilt-x",
          "--art-tilt-y",
        ])
          event.currentTarget.style.removeProperty(token);
      }}
    >
      <span className={`${styles.backing} ${styles.backingLime}`} />
      <span className={`${styles.backing} ${styles.backingPink}`} />
      <span className={`${styles.backing} ${styles.backingViolet}`} />
      <span className={`${styles.backing} ${styles.backingBlue}`} />
      <span className={styles.registration} />
      <div className={styles.print}>
        <Image
          src="/login/creative-universe-login-artsy.png"
          alt=""
          width={1086}
          height={1448}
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
