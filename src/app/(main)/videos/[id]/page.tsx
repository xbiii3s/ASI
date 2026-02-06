"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { LikeButton } from "@/components/shared/like-button";
import { ShareButton } from "@/components/shared/share-button";
import { Eye, Calendar, Loader2 } from "lucide-react";
import { format } from "date-fns";
import type { Video } from "@prisma/client";

function VideoPlayer({ video }: { video: Video }) {
  if (video.source === "YOUTUBE") {
    const videoId = video.videoUrl.includes("youtube.com")
      ? new URL(video.videoUrl).searchParams.get("v")
      : video.videoUrl.split("/").pop();
    return (
      <iframe
        className="w-full aspect-video rounded-lg"
        src={`https://www.youtube.com/embed/${videoId}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  if (video.source === "BILIBILI") {
    const bvMatch = video.videoUrl.match(/BV[\w]+/);
    const bvId = bvMatch ? bvMatch[0] : "";
    return (
      <iframe
        className="w-full aspect-video rounded-lg"
        src={`//player.bilibili.com/player.html?bvid=${bvId}&page=1`}
        allowFullScreen
        scrolling="no"
      />
    );
  }

  return (
    <video
      className="w-full aspect-video rounded-lg"
      src={video.videoUrl}
      controls
      poster={video.coverImage || undefined}
    />
  );
}

export default function VideoDetailPage() {
  const params = useParams();
  const [video, setVideo] = useState<Video | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchVideo() {
      try {
        const res = await fetch(`/api/videos/${params.id}`);
        const data = await res.json();
        if (data.success) setVideo(data.data);
      } catch (error) {
        console.error("Failed to fetch video:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchVideo();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">视频不存在</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <VideoPlayer video={video} />

      <div className="mt-4 space-y-3">
        <h1 className="text-xl font-bold">{video.title}</h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Badge variant="outline">{video.source}</Badge>
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{video.viewCount} 次播放</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(video.publishedAt), "yyyy-MM-dd")}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t pt-3">
          <LikeButton
            targetId={video.id}
            targetType="video"
            initialCount={video.likeCount}
          />
          <ShareButton title={video.title} />
        </div>

        {video.description && (
          <div className="border-t pt-4">
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {video.description}
            </p>
          </div>
        )}

        {video.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {video.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
