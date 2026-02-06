"use client";

import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import { toast } from "sonner";

interface ShareButtonProps {
  title: string;
  url?: string;
}

export function ShareButton({ title, url }: ShareButtonProps) {
  const handleShare = async () => {
    const shareUrl = url || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("链接已复制到剪贴板");
    }
  };

  return (
    <Button variant="ghost" size="sm" onClick={handleShare} className="gap-1">
      <Share2 className="h-4 w-4" />
      <span>分享</span>
    </Button>
  );
}
