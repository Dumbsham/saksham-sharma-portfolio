"use client";
import { useState, useEffect } from "react";

export function useTypewriter(texts: string[], typingDelay = 80, deletingDelay = 40, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [cIndex, setCIndex] = useState(0); // character index
  const [tIndex, setTIndex] = useState(0); // texts array index
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = texts[tIndex];
    let timeoutId: NodeJS.Timeout;

    if (isDeleting) {
      if (cIndex > 0) {
        timeoutId = setTimeout(() => {
          setDisplayText(text.substring(0, cIndex - 1));
          setCIndex(cIndex - 1);
        }, deletingDelay);
      } else {
        setIsDeleting(false);
        setTIndex((prev) => (prev + 1) % texts.length);
      }
    } else {
      if (cIndex < text.length) {
        timeoutId = setTimeout(() => {
          setDisplayText(text.substring(0, cIndex + 1));
          setCIndex(cIndex + 1);
        }, typingDelay);
      } else {
        timeoutId = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [cIndex, isDeleting, texts, tIndex, typingDelay, deletingDelay, pauseTime]);

  return displayText;
}
