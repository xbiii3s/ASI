"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ThumbsUp, MessageSquare } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { useCurrentUser } from "@/hooks/use-current-user";
import type { CommentWithAuthor } from "@/types";

interface CommentTreeProps {
  comments: CommentWithAuthor[];
  articleId?: string;
  postId?: string;
  depth?: number;
  onCommentAdded?: () => void;
}

export function CommentTree({
  comments,
  articleId,
  postId,
  depth = 0,
  onCommentAdded,
}: CommentTreeProps) {
  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          articleId={articleId}
          postId={postId}
          depth={depth}
          onCommentAdded={onCommentAdded}
        />
      ))}
    </div>
  );
}

function CommentItem({
  comment,
  articleId,
  postId,
  depth,
  onCommentAdded,
}: {
  comment: CommentWithAuthor;
  articleId?: string;
  postId?: string;
  depth: number;
  onCommentAdded?: () => void;
}) {
  const { isAuthenticated } = useCurrentUser();
  const [showReply, setShowReply] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReply = async () => {
    if (!replyContent.trim()) return;
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: replyContent,
          articleId,
          postId,
          parentId: comment.id,
        }),
      });

      if (res.ok) {
        setReplyContent("");
        setShowReply(false);
        toast.success("回复成功");
        onCommentAdded?.();
      }
    } catch {
      toast.error("回复失败");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={depth > 0 ? "ml-8 border-l-2 border-muted pl-4" : ""}>
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarImage src={comment.author.image || ""} />
          <AvatarFallback className="text-xs">
            {comment.author.name?.charAt(0) || "U"}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{comment.author.name}</span>
            <span className="text-xs text-muted-foreground">
              {format(new Date(comment.createdAt), "MM-dd HH:mm")}
            </span>
          </div>
          <p className="text-sm">{comment.content}</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
              <ThumbsUp className="h-3 w-3" />
              {comment.likeCount > 0 && comment.likeCount}
            </Button>
            {isAuthenticated && depth < 3 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs gap-1"
                onClick={() => setShowReply(!showReply)}
              >
                <MessageSquare className="h-3 w-3" />
                回复
              </Button>
            )}
          </div>

          {showReply && (
            <div className="space-y-2 mt-2">
              <Textarea
                placeholder="写下你的回复..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={2}
                className="text-sm"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={handleReply}
                  disabled={isSubmitting || !replyContent.trim()}
                >
                  {isSubmitting ? "发送中..." : "回复"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowReply(false)}
                >
                  取消
                </Button>
              </div>
            </div>
          )}

          {comment.replies && comment.replies.length > 0 && depth < 3 && (
            <CommentTree
              comments={comment.replies}
              articleId={articleId}
              postId={postId}
              depth={depth + 1}
              onCommentAdded={onCommentAdded}
            />
          )}
        </div>
      </div>
    </div>
  );
}
