"use client";

import { useEffect, useRef } from "react";
import styles from "./MessageImage.module.css";

interface MessageImageProps {
  source: File | string;
  alt: string;
}

export default function MessageImage({ source, alt }: MessageImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image || typeof source === "string") return;
    const url = URL.createObjectURL(source);
    image.src = url;
    return () => {
      image.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [source]);

  // Local File previews use browser object URLs and retain intrinsic dimensions.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={imageRef} className={styles.image} src={typeof source === "string" ? source : undefined} alt={alt} />;
}
