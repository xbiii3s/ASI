export const APP_NAME = "AI无界学院";
export const APP_DESCRIPTION = "面向 AI 从业者、学习者、创业者的垂直知识库平台";

export const NAV_ITEMS = [
  { label: "首页", href: "/" },
  { label: "文章", href: "/articles" },
  { label: "快讯", href: "/news" },
  { label: "视频", href: "/videos" },
  { label: "项目库", href: "/projects" },
  { label: "社区", href: "/community" },
  { label: "专栏", href: "/columns" },
  { label: "课程", href: "/courses" },
  { label: "资源", href: "/resources" },
] as const;

export const ITEMS_PER_PAGE = 20;

export const ARTICLE_STATUS_MAP = {
  DRAFT: "草稿",
  PUBLISHED: "已发布",
  ARCHIVED: "已归档",
} as const;

export const NEWS_SENTIMENT_MAP = {
  POSITIVE: { label: "利好", color: "text-green-600" },
  NEGATIVE: { label: "利空", color: "text-red-600" },
  NEUTRAL: { label: "中性", color: "text-gray-600" },
} as const;

export const FUNDING_STAGE_MAP = {
  SEED: "种子轮",
  ANGEL: "天使轮",
  SERIES_A: "A轮",
  SERIES_B: "B轮",
  SERIES_C: "C轮",
  SERIES_D_PLUS: "D轮+",
  IPO: "IPO",
  ACQUIRED: "被收购",
} as const;

export const COURSE_LEVEL_MAP = {
  BEGINNER: "入门",
  INTERMEDIATE: "进阶",
  ADVANCED: "高级",
} as const;

export const RESOURCE_TYPE_MAP = {
  TOOL: "工具",
  DATASET: "数据集",
  MODEL: "模型",
  PROMPT: "提示词",
  TUTORIAL: "教程",
  PAPER: "论文",
  OTHER: "其他",
} as const;

export const POST_TYPE_MAP = {
  DISCUSSION: "讨论",
  QUESTION: "提问",
  SHARE: "分享",
  POLL: "投票",
} as const;
