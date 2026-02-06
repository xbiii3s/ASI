import type {
  Article,
  User,
  Category,
  Tag,
  Comment,
  NewsFlash,
  Video,
  Post,
  Topic,
  Column,
  AIProject,
  Funding,
  Course,
  Chapter,
  Resource,
} from "@prisma/client";

// User with relations
export type UserWithProfile = User & {
  column?: Column | null;
  _count?: {
    articles: number;
    followers: number;
    following: number;
  };
};

// Article with relations
export type ArticleWithAuthor = Article & {
  author: Pick<User, "id" | "name" | "image">;
  category?: Pick<Category, "id" | "name" | "slug"> | null;
  tags: Pick<Tag, "id" | "name" | "slug">[];
};

export type ArticleDetail = ArticleWithAuthor & {
  comments: CommentWithAuthor[];
};

// Comment with relations
export type CommentWithAuthor = Comment & {
  author: Pick<User, "id" | "name" | "image">;
  replies?: CommentWithAuthor[];
};

// News with author
export type NewsFlashWithAuthor = NewsFlash & {
  author: Pick<User, "id" | "name" | "image">;
};

// Grouped news by date
export type NewsFlashGroup = {
  date: string;
  items: NewsFlashWithAuthor[];
};

// Post with relations
export type PostWithAuthor = Post & {
  author: Pick<User, "id" | "name" | "image">;
  topic: Pick<Topic, "id" | "name" | "slug">;
  _count?: {
    comments: number;
    likes: number;
  };
};

// Column with author
export type ColumnWithAuthor = Column & {
  author: Pick<User, "id" | "name" | "image" | "bio">;
};

// AI Project with fundings
export type AIProjectWithFundings = AIProject & {
  fundings: Funding[];
};

// Course with chapters
export type CourseWithChapters = Course & {
  author: Pick<User, "id" | "name" | "image">;
  chapters: Chapter[];
};

// Video type alias
export type VideoItem = Video;

// Resource with author
export type ResourceWithAuthor = Resource & {
  author: Pick<User, "id" | "name" | "image">;
};

// Pagination response
export type PaginatedResponse<T> = {
  items: T[];
  nextCursor?: string;
  hasMore: boolean;
  total?: number;
};

// API response wrapper
export type ApiResponse<T = unknown> = {
  success: boolean;
  data?: T;
  error?: string;
};
