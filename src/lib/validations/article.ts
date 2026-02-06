import { z } from "zod";

export const createArticleSchema = z.object({
  title: z.string().min(1, "标题不能为空").max(200, "标题最多200字"),
  slug: z
    .string()
    .min(1, "slug不能为空")
    .regex(/^[a-z0-9-]+$/, "slug只能包含小写字母、数字和连字符"),
  summary: z.string().max(500, "摘要最多500字").optional(),
  content: z.string().min(1, "内容不能为空"),
  coverImage: z.string().url("封面图片URL无效").optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  categoryId: z.string().optional().nullable(),
  tagIds: z.array(z.string()).default([]),
  isOriginal: z.boolean().default(true),
  sourceUrl: z.string().url("来源URL无效").optional().nullable(),
});

export const updateArticleSchema = createArticleSchema.partial();

export const articleQuerySchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().min(1).max(50).default(20),
  categoryId: z.string().optional(),
  tagId: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(["latest", "popular"]).default("latest"),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
export type ArticleQueryInput = z.infer<typeof articleQuerySchema>;
