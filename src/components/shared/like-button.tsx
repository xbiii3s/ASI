"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useCurrentUser } from "@/hooks/use-current-user";

interface LikeButtonProps {
  targetId: string;
  targetType: "article" | "video" | "post" | "resource";
  initialCount: number;
  initialLiked?: boolean;
}

export function LikeButton({
  targetId,
  targetType,
  initialCount,
  initialLiked = false,
}: LikeButtonProps) {
  const { isAuthenticated } = useCurrentUser();
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("请先登录");
      return;
    }

    try {
      const res = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId, targetType }),
      });

      if (res.ok) {
        const data = await res.json();
        setLiked(data.data.liked);
        setCount((prev) => (data.data.liked ? prev + 1 : prev - 1));
      }
    } catch {
      toast.error("操作失败");
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLike}
      className={cn("gap-1", liked && "text-primary")}
    >
      <ThumbsUp className={cn("h-4 w-4", liked && "fill-current")} />
      <span>{count}</span>
    </Button>
  );
}
