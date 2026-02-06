// API request/response types

export type SearchParams = {
  q?: string;
  type?: "article" | "news" | "project" | "video" | "resource";
  page?: string;
  limit?: string;
};

export type ArticleListParams = {
  cursor?: string;
  limit?: string;
  categoryId?: string;
  tagId?: string;
  search?: string;
  sort?: "latest" | "popular";
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

export type NewsListParams = {
  cursor?: string;
  limit?: string;
  sentiment?: "POSITIVE" | "NEGATIVE" | "NEUTRAL";
};

export type ProjectListParams = {
  cursor?: string;
  limit?: string;
  fundingStage?: string;
  tag?: string;
  search?: string;
  sort?: "latest" | "funding" | "popular";
};

export type PostListParams = {
  cursor?: string;
  limit?: string;
  topicId?: string;
  type?: "DISCUSSION" | "QUESTION" | "SHARE" | "POLL";
  sort?: "latest" | "popular";
};
