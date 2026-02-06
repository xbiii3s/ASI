"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CommentTree } from "@/components/community/comment-tree";
import { LikeButton } from "@/components/shared/like-button";
import { Eye, Calendar, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { POST_TYPE_MAP } from "@/lib/constants";

interface PostDetail {
  id: string;
  title: string;
  content: string;
  type: keyof typeof POST_TYPE_MAP;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  createdAt: string;
  author: { id: string; name: string; image: string };
  topic: { id: string; name: string; slug: string };
  comments: [];
}

export default function PostDetailPage() {
  const params = useParams();
  const [post, setPost] = useState<PostDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/posts/${params.topicId}`);
      const data = await res.json();
      if (data.success) setPost(data.data);
    } catch (error) {
      console.error("Failed to fetch post:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.topicId]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">帖子不存在</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="outline">{POST_TYPE_MAP[post.type]}</Badge>
          <Badge variant="secondary">{post.topic.name}</Badge>
        </div>
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={post.author.image || ""} />
              <AvatarFallback>
                {post.author.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <span>{post.author.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>
              {format(new Date(post.createdAt), "yyyy-MM-dd HH:mm", {
                locale: zhCN,
              })}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{post.viewCount}</span>
          </div>
        </div>

        <Separator />

        <div className="prose prose-neutral dark:prose-invert max-w-none py-4">
          <p>{post.content}</p>
        </div>

        <div className="flex items-center gap-4 border-t pt-4">
          <LikeButton
            targetId={post.id}
            targetType="post"
            initialCount={post.likeCount}
          />
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-4">
            评论 ({post.commentCount})
          </h3>
          <CommentTree
            comments={post.comments || []}
            postId={post.id}
            onCommentAdded={() => fetchPost()}
          />
        </div>
      </div>
    </div>
  );
}
