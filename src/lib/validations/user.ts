import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "用户名至少2个字符").max(50, "用户名最多50个字符"),
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少6个字符").max(100, "密码最多100个字符"),
});

export const loginSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(1, "请输入密码"),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2, "用户名至少2个字符").max(50).optional(),
  bio: z.string().max(200, "简介最多200个字符").optional(),
  image: z.string().url("头像URL无效").optional().nullable(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
