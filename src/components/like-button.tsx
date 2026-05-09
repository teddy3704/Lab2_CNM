"use client";

import { useState } from "react";

type LikeButtonProps = {
  initialCount?: number;
};

export function LikeButton({ initialCount = 18 }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);

  const toggleLike = () => {
    setLiked((current) => !current);
    setCount((current) => current + (liked ? -1 : 1));
  };

  return (
    <button
      type="button"
      onClick={toggleLike}
      className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold shadow-[0_14px_32px_rgba(24,35,15,0.08)] transition ${
        liked
          ? "border-primary/25 bg-primary text-white"
          : "border-foreground/10 bg-white text-foreground hover:-translate-y-0.5 hover:border-primary hover:text-primary"
      }`}
    >
      <span className="text-base">{liked ? "Đã thích" : "Yêu thích"}</span>
      <span
        className={`rounded-full px-2.5 py-1 text-xs ${
          liked ? "bg-white/20 text-white" : "bg-secondary/15 text-secondary-dark"
        }`}
      >
        {count}
      </span>
    </button>
  );
}