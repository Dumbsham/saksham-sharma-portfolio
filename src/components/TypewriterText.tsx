"use client";
import { useTypewriter } from "@/hooks/useTypewriter";

interface TypewriterTextProps {
  texts: string[];
  className?: string;
}

export default function TypewriterText({ texts, className = "" }: TypewriterTextProps) {
  const text = useTypewriter(texts);

  return (
    <span className={className}>
      {text}
      <span className="animate-pulse text-primary font-bold ml-1">|</span>
    </span>
  );
}
