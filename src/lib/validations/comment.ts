import { z } from "zod";

export const createCommentSchema = z.object({
  content: z.string().min(1, "评论内容不能为空").max(2000, "评论最多2000字"),
  articleId: z.string().optional().nullable(),
  postId: z.string().optional().nullable(),
  parentId: z.string().optional().nullable(),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
