import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 开始填充种子数据...\n");

  // ========== 用户 ==========
  console.log("👤 创建用户...");
  const passwordHash = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@aiacademy.com" },
    update: {},
    create: {
      name: "管理员",
      email: "admin@aiacademy.com",
      password: passwordHash,
      role: "ADMIN",
      bio: "AI无界学院平台管理员",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    },
  });

  const author1 = await prisma.user.upsert({
    where: { email: "zhangwei@aiacademy.com" },
    update: {},
    create: {
      name: "张伟",
      email: "zhangwei@aiacademy.com",
      password: passwordHash,
      role: "AUTHOR",
      bio: "AI 技术专家，前 Google Brain 研究员，专注于大语言模型和多模态 AI 研究",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhangwei",
    },
  });

  const author2 = await prisma.user.upsert({
    where: { email: "lina@aiacademy.com" },
    update: {},
    create: {
      name: "李娜",
      email: "lina@aiacademy.com",
      password: passwordHash,
      role: "AUTHOR",
      bio: "AI 创业观察者，科技媒体资深记者，关注 AI 赛道投融资动态",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=lina",
    },
  });

  const author3 = await prisma.user.upsert({
    where: { email: "wangming@aiacademy.com" },
    update: {},
    create: {
      name: "王明",
      email: "wangming@aiacademy.com",
      password: passwordHash,
      role: "AUTHOR",
      bio: "全栈工程师，开源爱好者，擅长 AI 应用开发和工程化实践",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=wangming",
    },
  });

  const user1 = await prisma.user.upsert({
    where: { email: "user1@aiacademy.com" },
    update: {},
    create: {
      name: "赵小明",
      email: "user1@aiacademy.com",
      password: passwordHash,
      role: "USER",
      bio: "AI 爱好者，正在学习机器学习",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=user1",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "user2@aiacademy.com" },
    update: {},
    create: {
      name: "刘芳",
      email: "user2@aiacademy.com",
      password: passwordHash,
      role: "USER",
      bio: "产品经理，关注 AI 产品设计",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=user2",
    },
  });

  console.log("  ✅ 创建了 6 个用户");

  // ========== 分类 ==========
  console.log("📂 创建分类...");
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "deep-learning" },
      update: {},
      create: { name: "深度学习", slug: "deep-learning", sortOrder: 1 },
    }),
    prisma.category.upsert({
      where: { slug: "llm" },
      update: {},
      create: { name: "大语言模型", slug: "llm", sortOrder: 2 },
    }),
    prisma.category.upsert({
      where: { slug: "computer-vision" },
      update: {},
      create: { name: "计算机视觉", slug: "computer-vision", sortOrder: 3 },
    }),
    prisma.category.upsert({
      where: { slug: "ai-engineering" },
      update: {},
      create: { name: "AI 工程化", slug: "ai-engineering", sortOrder: 4 },
    }),
    prisma.category.upsert({
      where: { slug: "ai-business" },
      update: {},
      create: { name: "AI 商业", slug: "ai-business", sortOrder: 5 },
    }),
    prisma.category.upsert({
      where: { slug: "multimodal" },
      update: {},
      create: { name: "多模态 AI", slug: "multimodal", sortOrder: 6 },
    }),
  ]);
  console.log(`  ✅ 创建了 ${categories.length} 个分类`);

  // ========== 标签 ==========
  console.log("🏷️  创建标签...");
  const tags = await Promise.all([
    prisma.tag.upsert({ where: { slug: "transformer" }, update: {}, create: { name: "Transformer", slug: "transformer" } }),
    prisma.tag.upsert({ where: { slug: "gpt" }, update: {}, create: { name: "GPT", slug: "gpt" } }),
    prisma.tag.upsert({ where: { slug: "rag" }, update: {}, create: { name: "RAG", slug: "rag" } }),
    prisma.tag.upsert({ where: { slug: "agent" }, update: {}, create: { name: "AI Agent", slug: "agent" } }),
    prisma.tag.upsert({ where: { slug: "fine-tuning" }, update: {}, create: { name: "微调", slug: "fine-tuning" } }),
    prisma.tag.upsert({ where: { slug: "prompt-engineering" }, update: {}, create: { name: "提示工程", slug: "prompt-engineering" } }),
    prisma.tag.upsert({ where: { slug: "langchain" }, update: {}, create: { name: "LangChain", slug: "langchain" } }),
    prisma.tag.upsert({ where: { slug: "diffusion" }, update: {}, create: { name: "扩散模型", slug: "diffusion" } }),
    prisma.tag.upsert({ where: { slug: "open-source" }, update: {}, create: { name: "开源", slug: "open-source" } }),
    prisma.tag.upsert({ where: { slug: "mlops" }, update: {}, create: { name: "MLOps", slug: "mlops" } }),
    prisma.tag.upsert({ where: { slug: "edge-ai" }, update: {}, create: { name: "端侧 AI", slug: "edge-ai" } }),
    prisma.tag.upsert({ where: { slug: "multimodal" }, update: {}, create: { name: "多模态", slug: "multimodal" } }),
  ]);
  console.log(`  ✅ 创建了 ${tags.length} 个标签`);

  // ========== 文章 ==========
  console.log("📝 创建文章...");
  const articlesData = [
    {
      title: "深入理解 Transformer 架构：从注意力机制到实际应用",
      slug: "deep-dive-transformer-architecture",
      summary: "本文从零开始剖析 Transformer 架构的核心原理，包括自注意力机制、位置编码、多头注意力等关键组件，并探讨其在 NLP 和计算机视觉领域的广泛应用。",
      content: "# 深入理解 Transformer 架构\n\n## 引言\n\nTransformer 架构自 2017 年由 Google 提出以来，彻底改变了深度学习领域的格局。从最初的机器翻译任务到如今的大语言模型，Transformer 已成为现代 AI 系统的基石。\n\n## 自注意力机制\n\n自注意力（Self-Attention）是 Transformer 的核心。与传统的 RNN 不同，自注意力允许模型在处理序列中的每个位置时，能够同时关注序列中的所有其他位置。\n\n### 数学公式\n\n注意力的计算可以表示为：\n\nAttention(Q, K, V) = softmax(QK^T / √d_k) V\n\n其中 Q（Query）、K（Key）、V（Value）分别是输入的线性变换。\n\n## 多头注意力\n\n多头注意力允许模型在不同的表示子空间中并行地关注不同位置的信息。每个\"头\"独立地学习不同的注意力模式。\n\n## 位置编码\n\n由于 Transformer 本身不包含递归或卷积结构，需要额外的位置编码来表示序列中 token 的顺序。\n\n### 正弦位置编码\n\n原始 Transformer 使用正弦和余弦函数来生成位置编码。\n\n## 实际应用\n\n### 在 NLP 中的应用\n- **文本生成**：GPT 系列模型\n- **文本理解**：BERT 及其变体\n- **机器翻译**：Google Translate\n\n### 在计算机视觉中的应用\n- **图像分类**：Vision Transformer (ViT)\n- **目标检测**：DETR\n- **图像生成**：DiT (Diffusion Transformer)\n\n## 性能优化技巧\n\n1. **Flash Attention**：通过优化内存访问模式加速注意力计算\n2. **KV Cache**：在推理阶段缓存 Key 和 Value 矩阵\n3. **量化技术**：INT8/INT4 量化减少推理延迟\n\n## 总结\n\nTransformer 架构的成功在于其强大的并行计算能力和对长距离依赖的有效建模。理解其核心原理对于 AI 从业者至关重要。",
      coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      authorId: author1.id,
      categoryId: categories[0].id,
      tagIds: [tags[0].id, tags[1].id],
      viewCount: 2580,
      likeCount: 186,
      commentCount: 42,
    },
    {
      title: "RAG 检索增强生成完全指南：构建企业级知识问答系统",
      slug: "rag-complete-guide-enterprise",
      summary: "全面解析 RAG 技术栈，从文档解析、向量化、检索策略到生成优化。涵盖 LangChain、LlamaIndex 等主流框架的实战经验。",
      content: "# RAG 检索增强生成完全指南\n\n## 什么是 RAG？\n\nRAG（Retrieval-Augmented Generation）是一种将信息检索与文本生成相结合的技术框架。通过在生成之前检索相关文档，RAG 能够有效减少大语言模型的幻觉问题，同时支持基于私有知识库的问答。\n\n## RAG 系统架构\n\n一个完整的 RAG 系统通常包含以下组件：\n\n1. **文档处理管道**\n   - 文档加载与解析\n   - 文本分块（Chunking）\n   - 元数据提取\n\n2. **向量化引擎**\n   - 嵌入模型选择\n   - 向量数据库存储\n   - 索引优化\n\n3. **检索模块**\n   - 语义检索\n   - 混合检索（BM25 + 向量）\n   - 重排序（Re-ranking）\n\n4. **生成模块**\n   - Prompt 构建\n   - 上下文压缩\n   - 答案生成与引用\n\n## 文本分块策略\n\n文本分块是 RAG 中最关键的步骤之一。可以使用 LangChain 的 RecursiveCharacterTextSplitter 进行递归字符分块，设置合适的 chunk_size 和 chunk_overlap 参数。\n\n## 向量数据库选型\n\n| 数据库 | 特点 | 适用场景 |\n|--------|------|----------|\n| Pinecone | 全托管，易上手 | 快速原型 |\n| Milvus | 高性能，开源 | 大规模生产 |\n| Chroma | 轻量级 | 本地开发 |\n| Weaviate | 多模态支持 | 复杂检索 |\n\n## 高级检索策略\n\n### 多路召回\n同时使用关键词检索和语义检索，然后通过 RRF（Reciprocal Rank Fusion）进行融合。\n\n### 查询改写\n使用 LLM 对用户查询进行扩展和改写，提升检索的召回率。\n\n## 生产环境最佳实践\n\n- 使用异步处理提高吞吐量\n- 实施缓存策略降低延迟和成本\n- 建立评估体系（Faithfulness、Relevancy、Context Precision）\n- 定期更新知识库索引\n\n## 总结\n\nRAG 是当前企业级 AI 应用的核心技术之一。合理的架构设计和优化策略能够显著提升系统的准确性和用户体验。",
      coverImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
      authorId: author3.id,
      categoryId: categories[1].id,
      tagIds: [tags[2].id, tags[6].id],
      viewCount: 3420,
      likeCount: 256,
      commentCount: 58,
    },
    {
      title: "AI Agent 开发实战：从 ReAct 到 Multi-Agent 协作",
      slug: "ai-agent-development-react-to-multi-agent",
      summary: "深入探讨 AI Agent 的设计模式和开发方法，从 ReAct 框架到多智能体协作系统的完整实践。",
      content: "# AI Agent 开发实战\n\n## Agent 的本质\n\nAI Agent 是能够感知环境、做出决策并采取行动的智能系统。与传统 LLM 应用不同，Agent 具备自主推理和工具调用的能力。\n\n## ReAct 框架\n\nReAct（Reasoning + Acting）是最基础的 Agent 范式：\n\n1. **Thought**：模型进行推理\n2. **Action**：选择并执行工具\n3. **Observation**：获取执行结果\n4. **循环**：直到完成任务\n\n## 工具定义\n\n在 Agent 系统中，需要定义可调用的工具列表，每个工具包含名称、描述和参数定义。常见的工具包括搜索工具和计算工具等。\n\n## Multi-Agent 系统\n\n当单个 Agent 无法处理复杂任务时，可以构建多智能体协作系统：\n\n- **研究员 Agent**：负责信息搜集和分析\n- **写作 Agent**：负责内容生成和编辑\n- **审核 Agent**：负责质量控制和事实核查\n- **协调器**：负责任务分配和结果整合\n\n## 记忆系统\n\n- **短期记忆**：当前对话上下文\n- **长期记忆**：历史交互总结，存储在向量数据库\n- **工作记忆**：当前任务的中间状态\n\n## 实际案例\n\n构建一个自动化的技术调研 Agent 系统，能够自动搜索、分析和总结特定技术领域的最新进展。\n\n## 挑战与展望\n\nAgent 技术仍面临可靠性、成本控制和安全性等挑战。未来，随着模型能力的提升，Agent 将成为 AI 应用的主要形态。",
      coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800",
      authorId: author1.id,
      categoryId: categories[3].id,
      tagIds: [tags[3].id, tags[6].id],
      viewCount: 4100,
      likeCount: 312,
      commentCount: 73,
    },
    {
      title: "2026 年 AI 行业趋势：从大模型竞赛到应用落地",
      slug: "ai-industry-trends-2026",
      summary: "分析 2026 年 AI 行业的关键趋势，包括模型小型化、边缘 AI、AI 原生应用和行业垂直化等方向。",
      content: "# 2026 年 AI 行业趋势分析\n\n## 概述\n\nAI 行业正在从\"大模型竞赛\"阶段转向\"应用落地\"阶段。本文梳理了几个值得关注的核心趋势。\n\n## 趋势一：模型小型化与高效化\n\n大模型的参数量竞赛正在放缓，行业关注点转向如何用更小的模型实现更好的效果。\n\n- 知识蒸馏技术持续进步\n- MoE 架构成为主流选择\n- 量化和剪枝技术日益成熟\n\n## 趋势二：端侧 AI 崛起\n\n随着芯片算力提升和模型优化，端侧 AI 正在快速发展。\n\n- 手机端大模型运行成为现实\n- 边缘设备的实时推理能力增强\n- 隐私保护与离线能力受到重视\n\n## 趋势三：AI Agent 商业化\n\nAI Agent 从概念走向实际产品。\n\n- 客服、销售等场景率先落地\n- 编程辅助 Agent 效率提升显著\n- 多 Agent 协作系统在企业内部推广\n\n## 趋势四：行业垂直模型\n\n通用大模型之后，行业专用模型兴起。\n\n- 医疗 AI：辅助诊断和药物研发\n- 金融 AI：风控、量化和智能投顾\n- 法律 AI：合同审查和案例分析\n- 教育 AI：个性化学习和智能辅导\n\n## 趋势五：AI 基础设施升级\n\n- 推理芯片竞争白热化\n- AI 编译器和运行时优化\n- 模型服务化平台成为标配\n\n## 投资视角\n\nVC 投资重心从\"模型层\"转向\"应用层\"，B2B SaaS + AI 成为热门赛道。\n\n## 总结\n\n2026 年是 AI 从\"能用\"到\"好用\"的关键一年。那些能够真正解决用户痛点的 AI 产品将脱颖而出。",
      coverImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
      authorId: author2.id,
      categoryId: categories[4].id,
      tagIds: [tags[10].id, tags[3].id],
      viewCount: 5200,
      likeCount: 398,
      commentCount: 95,
    },
    {
      title: "实战：使用 Next.js + LangChain 构建 AI 聊天应用",
      slug: "nextjs-langchain-ai-chat-app",
      summary: "手把手教你使用 Next.js App Router 和 LangChain 构建一个支持流式输出、对话历史和 RAG 的 AI 聊天应用。",
      content: "# 使用 Next.js + LangChain 构建 AI 聊天应用\n\n## 项目概述\n\n本教程将带你从零搭建一个功能完善的 AI 聊天应用，支持流式响应和文档检索。\n\n## 技术栈\n\n- **前端**：Next.js 14 + Tailwind CSS\n- **后端**：Next.js API Routes\n- **AI 框架**：LangChain.js\n- **向量数据库**：Chroma\n- **LLM**：OpenAI GPT-4 / Claude 3\n\n## 核心实现\n\n### 流式输出\n\n通过 LangChain 的 StreamingTextResponse 和 LangChainStream 实现流式输出，配合 ChatOpenAI 模型的 streaming 选项，可以实现实时的流式响应效果。\n\n### 对话历史管理\n\n使用 Redis 或内存存储来管理对话历史，确保上下文连贯性。\n\n### RAG 集成\n\n将文档知识库与聊天系统结合，实现基于知识的智能问答。\n\n## 部署\n\n推荐使用 Vercel 进行部署，利用 Edge Runtime 实现低延迟响应。\n\n## 总结\n\nNext.js + LangChain 是构建 AI 应用的理想组合，能够快速实现从原型到生产的完整流程。",
      coverImage: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800",
      authorId: author3.id,
      categoryId: categories[3].id,
      tagIds: [tags[6].id, tags[2].id, tags[5].id],
      viewCount: 2890,
      likeCount: 203,
      commentCount: 36,
    },
    {
      title: "多模态 AI 模型的前沿进展与应用场景",
      slug: "multimodal-ai-progress-applications",
      summary: "探索多模态 AI 的最新进展，从 GPT-4V 到 Gemini，分析视觉-语言模型在各行业的应用前景。",
      content: "# 多模态 AI 模型的前沿进展\n\n## 什么是多模态 AI？\n\n多模态 AI 是能够同时处理和理解多种数据类型（文本、图像、音频、视频）的人工智能系统。\n\n## 关键技术\n\n### 视觉编码器\n- CLIP：对比学习的视觉-语言预训练\n- SigLIP：改进的视觉编码方案\n- DINOv2：自监督视觉特征提取\n\n### 跨模态对齐\n将不同模态的信息映射到统一的语义空间，是多模态模型的核心挑战。\n\n### 视觉指令微调\n通过构建高质量的视觉指令数据集，让模型能够理解和执行关于图像的各种指令。\n\n## 代表性模型\n\n1. **GPT-4V/4o**：OpenAI 的多模态旗舰\n2. **Claude 3 系列**：Anthropic 的视觉理解模型\n3. **Gemini**：Google 原生多模态模型\n4. **LLaVA**：开源多模态方案\n\n## 应用场景\n\n- **医疗影像**：X 光片和 CT 影像分析\n- **自动驾驶**：场景理解和决策\n- **电子商务**：商品图像理解和推荐\n- **教育**：基于图像的互动教学\n- **工业检测**：产品质量视觉检查\n\n## 未来展望\n\n多模态 AI 将进一步向视频理解、3D 感知和具身智能方向发展。\n\n## 总结\n\n多模态能力是 AI 走向通用智能的关键路径，将在未来几年持续引领技术创新。",
      coverImage: "https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=800",
      authorId: author1.id,
      categoryId: categories[5].id,
      tagIds: [tags[11].id, tags[0].id],
      viewCount: 1950,
      likeCount: 145,
      commentCount: 28,
    },
  ];

  for (const article of articlesData) {
    const { tagIds, ...data } = article;
    await prisma.article.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        status: "PUBLISHED",
        publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        tags: { connect: tagIds.map((id) => ({ id })) },
      },
    });
  }
  console.log(`  ✅ 创建了 ${articlesData.length} 篇文章`);

  // ========== 快讯 ==========
  console.log("⚡ 创建快讯...");
  const newsData = [
    { title: "OpenAI 发布 GPT-5 Turbo，推理能力提升 40%", content: "OpenAI 今日正式发布 GPT-5 Turbo 模型，在复杂推理任务上相比前代提升约 40%，同时推理成本降低 60%。新模型支持 256K 上下文窗口，并在数学和编程基准测试中取得新的 SOTA 成绩。", sentiment: "POSITIVE" as const, tags: ["GPT", "OpenAI", "大模型"], sourceName: "AI 科技前线", isPinned: true },
    { title: "Anthropic 完成新一轮 40 亿美元融资", content: "Anthropic 宣布完成新一轮 40 亿美元融资，估值达到 600 亿美元。本轮融资由 Lightspeed Venture Partners 领投，Google、Salesforce 跟投。资金将用于加速 Claude 模型的研发和基础设施建设。", sentiment: "POSITIVE" as const, tags: ["Anthropic", "融资", "Claude"], sourceName: "36氪" },
    { title: "欧盟 AI 法案正式生效，企业面临合规压力", content: "欧盟《人工智能法案》今日正式全面生效，要求高风险 AI 系统必须通过合规评估。多家科技公司表示正在调整产品策略以适应新规。部分创业公司担忧合规成本过高。", sentiment: "NEGATIVE" as const, tags: ["政策", "欧盟", "AI监管"], sourceName: "路透社" },
    { title: "Meta 开源 Llama 4，400B 参数支持多模态", content: "Meta 发布 Llama 4 系列开源模型，包含 70B、140B 和 400B 三个版本。其中 400B 版本原生支持图像和视频理解，在多个基准测试中超越闭源模型。社区反响热烈。", sentiment: "POSITIVE" as const, tags: ["Meta", "Llama", "开源"], sourceName: "Hacker News" },
    { title: "NVIDIA H200 供不应求，交付周期延长至 6 个月", content: "由于 AI 训练需求持续暴涨，NVIDIA H200 GPU 的交付周期已延长至 6 个月以上。多家云服务商反映库存紧张，部分客户转向 AMD MI300X 作为替代方案。", sentiment: "NEUTRAL" as const, tags: ["NVIDIA", "GPU", "算力"], sourceName: "The Information" },
    { title: "百度文心一言用户突破 3 亿", content: "百度宣布文心一言累计用户数突破 3 亿，日均 API 调用量超过 15 亿次。文心大模型 4.5 版本在中文理解和生成任务上保持领先优势。", sentiment: "POSITIVE" as const, tags: ["百度", "文心一言", "国产大模型"], sourceName: "百度官方" },
    { title: "AI 编程工具 Cursor 估值达 50 亿美元", content: "AI 辅助编程工具 Cursor 完成 B 轮融资，估值达到 50 亿美元。该工具目前拥有超过 200 万付费用户，月收入突破 1 亿美元。融资由 a16z 领投。", sentiment: "POSITIVE" as const, tags: ["Cursor", "AI编程", "开发工具"], sourceName: "TechCrunch" },
    { title: "Google DeepMind 在蛋白质结构预测上取得突破", content: "Google DeepMind 发布 AlphaFold 4，能够预测蛋白质与多种配体的相互作用，准确率提升 35%。这一突破将加速新药研发流程。", sentiment: "POSITIVE" as const, tags: ["DeepMind", "AlphaFold", "生物AI"], sourceName: "Nature" },
    { title: "AI 生成内容检测工具准确率仍不足 70%", content: "一项独立研究显示，当前主流的 AI 生成内容检测工具准确率普遍不足 70%，且对非英语文本的检测效果更差。研究者呼吁行业开发更可靠的检测方案。", sentiment: "NEGATIVE" as const, tags: ["AI检测", "内容安全"], sourceName: "IEEE" },
    { title: "特斯拉 FSD V13 在美国部分州获批", content: "特斯拉完全自动驾驶（FSD）V13 版本获得美国加州和得州的监管批准，允许在特定条件下实现 L3 级别自动驾驶。这是自动驾驶商业化的重要里程碑。", sentiment: "POSITIVE" as const, tags: ["特斯拉", "自动驾驶", "FSD"], sourceName: "Bloomberg" },
    { title: "Stability AI 裁员 30%，CEO 表示将聚焦核心业务", content: "Stability AI 宣布裁员约 30%，将集中资源在图像和视频生成核心技术上。公司面临激烈竞争和营收压力，此次调整旨在实现盈利目标。", sentiment: "NEGATIVE" as const, tags: ["Stability AI", "裁员", "图像生成"], sourceName: "Wired" },
    { title: "AI 芯片初创 Groq 量产 LPU，推理速度达到 500 tokens/s", content: "Groq 宣布其 LPU（Language Processing Unit）芯片正式量产，单芯片推理速度可达 500 tokens/s，是传统 GPU 方案的 10 倍以上。多家企业已开始部署测试。", sentiment: "POSITIVE" as const, tags: ["Groq", "AI芯片", "推理加速"], sourceName: "VentureBeat" },
  ];

  for (let i = 0; i < newsData.length; i++) {
    await prisma.newsFlash.create({
      data: {
        ...newsData[i],
        authorId: [author1.id, author2.id, author3.id][i % 3],
        publishedAt: new Date(Date.now() - i * 4 * 60 * 60 * 1000),
      },
    });
  }
  console.log(`  ✅ 创建了 ${newsData.length} 条快讯`);

  // ========== 视频 ==========
  console.log("🎬 创建视频...");
  const videosData = [
    { title: "Transformer 架构详解 - 从零实现注意力机制", description: "本视频从头实现 Transformer 的核心组件，包括自注意力、多头注意力和前馈网络，帮助你深入理解其工作原理。", videoUrl: "https://www.youtube.com/watch?v=wjZofJX0v4M", source: "YOUTUBE" as const, duration: 2400, tags: ["Transformer", "深度学习", "教程"], viewCount: 15600, coverImage: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800" },
    { title: "LangChain 实战教程：构建你的第一个 RAG 应用", description: "手把手教你使用 LangChain 和 OpenAI 构建一个检索增强生成应用，支持文档问答和知识库管理。", videoUrl: "https://www.youtube.com/watch?v=tcqEUSNCn8I", source: "YOUTUBE" as const, duration: 3600, tags: ["LangChain", "RAG", "实战"], viewCount: 12300, coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800" },
    { title: "Stable Diffusion 3 画图全流程教学", description: "从安装到出图，详细讲解 Stable Diffusion 3 的使用方法，包括提示词技巧、ControlNet 和 LoRA 微调。", videoUrl: "https://www.bilibili.com/video/BV1GJ411x7h7", source: "BILIBILI" as const, duration: 4200, tags: ["Stable Diffusion", "AI绘画", "教程"], viewCount: 28900, coverImage: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800" },
    { title: "GPT-4o 多模态能力演示与开发教程", description: "展示 GPT-4o 的视觉理解、语音交互等多模态能力，并演示如何使用 API 构建多模态应用。", videoUrl: "https://www.youtube.com/watch?v=DQacCB9tDaw", source: "YOUTUBE" as const, duration: 1800, tags: ["GPT-4o", "多模态", "API"], viewCount: 9800, coverImage: "https://images.unsplash.com/photo-1676299081847-824916de030a?w=800" },
    { title: "AI Agent 框架对比：AutoGen vs CrewAI vs LangGraph", description: "深入对比三大主流 AI Agent 框架的设计理念、功能特点和适用场景，帮助你选择最适合的开发工具。", videoUrl: "https://www.youtube.com/watch?v=RLwyXRVvlNk", source: "YOUTUBE" as const, duration: 2700, tags: ["AI Agent", "AutoGen", "框架"], viewCount: 7600, coverImage: "https://images.unsplash.com/photo-1531746790095-e5e18865041e?w=800" },
    { title: "深入理解 RLHF：从 PPO 到 DPO 的演进", description: "详细讲解强化学习人类反馈（RLHF）技术的发展历程，从 PPO 算法到 DPO 直接偏好优化的技术演进。", videoUrl: "https://www.bilibili.com/video/BV1ts4y1T7UH", source: "BILIBILI" as const, duration: 3200, tags: ["RLHF", "DPO", "对齐"], viewCount: 5400, coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800" },
  ];

  for (const video of videosData) {
    await prisma.video.create({ data: video });
  }
  console.log(`  ✅ 创建了 ${videosData.length} 个视频`);

  // ========== 社区话题和帖子 ==========
  console.log("💬 创建社区话题和帖子...");
  const topics = await Promise.all([
    prisma.topic.upsert({ where: { slug: "general" }, update: {}, create: { name: "综合讨论", slug: "general", description: "AI 相关的一般性讨论", icon: "💬", sortOrder: 1 } }),
    prisma.topic.upsert({ where: { slug: "help" }, update: {}, create: { name: "问答求助", slug: "help", description: "技术问题和求助", icon: "❓", sortOrder: 2 } }),
    prisma.topic.upsert({ where: { slug: "showcase" }, update: {}, create: { name: "项目展示", slug: "showcase", description: "分享你的 AI 项目和作品", icon: "🚀", sortOrder: 3 } }),
    prisma.topic.upsert({ where: { slug: "career" }, update: {}, create: { name: "职业发展", slug: "career", description: "AI 行业求职和职业规划", icon: "💼", sortOrder: 4 } }),
    prisma.topic.upsert({ where: { slug: "news-discussion" }, update: {}, create: { name: "行业动态", slug: "news-discussion", description: "讨论 AI 行业最新动态", icon: "📰", sortOrder: 5 } }),
  ]);

  const postsData = [
    { title: "刚入门 AI，应该从哪里开始学习？", content: "大家好！我是一个编程初学者，最近对 AI 非常感兴趣，想系统学习。请问各位大佬有什么推荐的学习路径吗？我目前会一些基础的 Python。\n\n主要想了解：\n1. 需要什么数学基础？\n2. 有什么推荐的课程或书籍？\n3. 大概需要多长时间能找到相关工作？\n\n感谢大家的建议！", type: "QUESTION" as const, topicId: topics[1].id, authorId: user1.id, viewCount: 890, likeCount: 45, commentCount: 23 },
    { title: "分享一个基于 RAG 的法律文档助手项目", content: "花了两周时间做了一个法律文档智能问答系统，分享一下技术方案：\n\n**技术栈：**\n- 框架：LangChain + FastAPI\n- 模型：Claude 3.5 Sonnet\n- 向量数据库：Pinecone\n- 前端：Next.js\n\n**核心功能：**\n- 支持 PDF 法律文档上传和解析\n- 基于语义检索的智能问答\n- 支持多轮对话\n- 自动生成引用来源\n\n代码已开源，欢迎 Star 和贡献！ GitHub 链接在评论区。", type: "SHARE" as const, topicId: topics[2].id, authorId: author3.id, viewCount: 1250, likeCount: 89, commentCount: 31 },
    { title: "讨论：AI 会取代程序员吗？", content: "最近 Cursor 和 Claude Code 等 AI 编程工具越来越强大了，有些简单的功能几乎可以一键生成。\n\n大家怎么看待 AI 对程序员职业的影响？\n\n我的观点是：AI 不会完全取代程序员，但会大幅改变程序员的工作方式。未来的程序员更像是\"AI 的管理者\"，负责需求拆解、架构设计和质量把控。\n\n你们觉得呢？", type: "DISCUSSION" as const, topicId: topics[0].id, authorId: user2.id, viewCount: 2340, likeCount: 156, commentCount: 87 },
    { title: "面试分享：AI 创业公司的 ML 工程师面试经验", content: "最近面试了几家 AI 创业公司的 ML 工程师岗位，分享一下面试经验：\n\n**常见面试题型：**\n1. 系统设计：如何设计一个高并发的 LLM 推理服务？\n2. 算法：Transformer 注意力机制的时间复杂度？如何优化？\n3. 工程实践：模型训练中遇到的 OOM 如何排查和解决？\n4. 业务理解：如何评估 RAG 系统的效果？\n\n**面试建议：**\n- 务必熟悉至少一个 LLM 框架（Hugging Face / LangChain）\n- 了解模型部署和推理优化（vLLM、TensorRT）\n- 能讲清楚自己项目的技术方案和取舍\n\n希望对大家有帮助！", type: "SHARE" as const, topicId: topics[3].id, authorId: author1.id, viewCount: 3100, likeCount: 210, commentCount: 52 },
    { title: "如何评价 GPT-5 的推理能力？是否达到了 AGI 水平？", content: "GPT-5 发布后，在多个推理基准测试上刷新了记录。有人认为这已经接近 AGI 水平，也有人认为还差得很远。\n\n大家怎么看？有几个值得讨论的点：\n\n1. 推理能力 ≠ 通用智能\n2. benchmark 刷分和实际能力的差距\n3. AGI 的定义本身就没有共识\n\n欢迎理性讨论！", type: "DISCUSSION" as const, topicId: topics[4].id, authorId: author2.id, viewCount: 4500, likeCount: 280, commentCount: 120 },
  ];

  for (const post of postsData) {
    await prisma.post.create({ data: post });
  }
  console.log(`  ✅ 创建了 ${topics.length} 个话题和 ${postsData.length} 个帖子`);

  // ========== 评论 ==========
  console.log("💭 创建评论...");
  const articles = await prisma.article.findMany({ take: 3 });
  const posts = await prisma.post.findMany({ take: 3 });

  if (articles.length > 0) {
    await prisma.comment.create({
      data: { content: "写得非常好！Transformer 的数学推导部分很清晰，特别是 Flash Attention 的性能优化建议很实用。", authorId: user1.id, articleId: articles[0].id },
    });
    await prisma.comment.create({
      data: { content: "请问有配套的代码仓库吗？想跟着实现一遍。", authorId: user2.id, articleId: articles[0].id },
    });
  }
  if (articles.length > 1) {
    await prisma.comment.create({
      data: { content: "RAG 系统的向量数据库选型对比很有帮助，我们团队正在从 Chroma 迁移到 Milvus，性能确实有很大提升。", authorId: author3.id, articleId: articles[1].id },
    });
  }
  if (posts.length > 0) {
    await prisma.comment.create({
      data: { content: "建议先学 Andrew Ng 的机器学习课程打基础，然后看 Hugging Face 的 NLP 课程，路线很清晰。", authorId: author1.id, postId: posts[0].id },
    });
    await prisma.comment.create({
      data: { content: "数学基础方面，线性代数和概率论必须掌握，推荐《深度学习》花书配合 3Blue1Brown 的视频。", authorId: author3.id, postId: posts[0].id },
    });
  }
  console.log("  ✅ 创建了示例评论");

  // ========== 专栏 ==========
  console.log("📰 创建专栏...");
  await prisma.column.upsert({
    where: { slug: "ai-frontier" },
    update: {},
    create: { name: "AI 前沿洞察", slug: "ai-frontier", description: "深度追踪 AI 技术前沿，第一时间解读最新论文和技术趋势。", isVerified: true, followerCount: 5600, authorId: author1.id },
  });
  await prisma.column.upsert({
    where: { slug: "ai-startup-watch" },
    update: {},
    create: { name: "AI 创投观察", slug: "ai-startup-watch", description: "关注 AI 赛道的创业公司和投融资动态，解读行业趋势。", isVerified: true, followerCount: 3200, authorId: author2.id },
  });
  await prisma.column.upsert({
    where: { slug: "ai-engineering" },
    update: {},
    create: { name: "AI 工程实践", slug: "ai-engineering", description: "分享 AI 应用开发的工程化经验，从原型到生产的最佳实践。", isVerified: false, followerCount: 2100, authorId: author3.id },
  });
  console.log("  ✅ 创建了 3 个专栏");

  // ========== AI 项目库 ==========
  console.log("🏢 创建 AI 项目...");
  const projectsData = [
    { name: "OpenAI", slug: "openai", description: "OpenAI 是一家人工智能研究和部署公司，致力于确保通用人工智能（AGI）造福全人类。旗下产品包括 ChatGPT、GPT-4、DALL-E 等。", website: "https://openai.com", tags: ["大语言模型", "AGI", "API"], foundedYear: 2015, headquarters: "旧金山", teamSize: "1500+", fundingStage: "SERIES_D_PLUS" as const, totalFunding: "$11.3B", isFeatured: true, viewCount: 15000, followCount: 8900 },
    { name: "Anthropic", slug: "anthropic", description: "Anthropic 是一家 AI 安全公司，由前 OpenAI 成员创立。专注于构建可靠、可解释和可控的 AI 系统。旗下产品 Claude 在安全性和推理能力上处于领先。", website: "https://anthropic.com", tags: ["AI安全", "Claude", "对齐"], foundedYear: 2021, headquarters: "旧金山", teamSize: "800+", fundingStage: "SERIES_D_PLUS" as const, totalFunding: "$7.6B", isFeatured: true, viewCount: 12000, followCount: 6700 },
    { name: "Midjourney", slug: "midjourney", description: "Midjourney 是领先的 AI 图像生成平台，以其卓越的艺术风格和图像质量著称。通过 Discord 机器人和 Web 应用提供服务。", website: "https://midjourney.com", tags: ["图像生成", "创意AI", "设计"], foundedYear: 2022, headquarters: "旧金山", teamSize: "50+", fundingStage: "SEED" as const, totalFunding: "自筹", isFeatured: true, viewCount: 9500, followCount: 5200 },
    { name: "Perplexity AI", slug: "perplexity", description: "Perplexity AI 是一个 AI 驱动的搜索引擎和知识发现平台。通过结合大语言模型和实时搜索，提供准确、有引用来源的答案。", website: "https://perplexity.ai", tags: ["AI搜索", "知识发现", "RAG"], foundedYear: 2022, headquarters: "旧金山", teamSize: "200+", fundingStage: "SERIES_B" as const, totalFunding: "$250M", isFeatured: true, viewCount: 7800, followCount: 4100 },
    { name: "Mistral AI", slug: "mistral-ai", description: "Mistral AI 是欧洲领先的 AI 公司，专注于开发高效的开源大语言模型。其模型在同等参数量级下表现优异，受到开发者社区的广泛欢迎。", website: "https://mistral.ai", tags: ["开源", "欧洲AI", "高效模型"], foundedYear: 2023, headquarters: "巴黎", teamSize: "100+", fundingStage: "SERIES_B" as const, totalFunding: "$640M", isFeatured: false, viewCount: 5600, followCount: 3200 },
    { name: "Cursor", slug: "cursor", description: "Cursor 是一款 AI 驱动的代码编辑器，深度集成大语言模型能力，支持代码生成、补全、重构和调试等功能。已成为最受欢迎的 AI 编程工具之一。", website: "https://cursor.sh", tags: ["AI编程", "开发工具", "代码生成"], foundedYear: 2023, headquarters: "旧金山", teamSize: "50+", fundingStage: "SERIES_B" as const, totalFunding: "$400M", isFeatured: true, viewCount: 8900, followCount: 6100 },
  ];

  for (const project of projectsData) {
    const created = await prisma.aIProject.upsert({
      where: { slug: project.slug },
      update: {},
      create: project,
    });
    // 添加融资记录
    if (project.slug === "openai") {
      await prisma.funding.createMany({
        data: [
          { projectId: created.id, amount: "$1B", stage: "SERIES_A", investors: ["Microsoft"], date: new Date("2023-01-10") },
          { projectId: created.id, amount: "$10B", stage: "SERIES_D_PLUS", investors: ["Microsoft"], date: new Date("2023-04-15") },
        ],
        skipDuplicates: true,
      });
    }
    if (project.slug === "anthropic") {
      await prisma.funding.createMany({
        data: [
          { projectId: created.id, amount: "$2B", stage: "SERIES_C", investors: ["Google"], date: new Date("2023-10-01") },
          { projectId: created.id, amount: "$4B", stage: "SERIES_D_PLUS", investors: ["Lightspeed", "Google", "Salesforce"], date: new Date("2024-06-01") },
        ],
        skipDuplicates: true,
      });
    }
  }
  console.log(`  ✅ 创建了 ${projectsData.length} 个 AI 项目`);

  // ========== 课程 ==========
  console.log("📚 创建课程...");
  const course1 = await prisma.course.upsert({
    where: { slug: "llm-from-scratch" },
    update: {},
    create: {
      title: "从零构建大语言模型",
      slug: "llm-from-scratch",
      description: "本课程将带你从零开始理解和实现大语言模型的核心技术，包括 Tokenizer、Transformer 架构、预训练和微调。适合有一定深度学习基础的学习者。",
      coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aede?w=800",
      level: "ADVANCED",
      tags: ["LLM", "Transformer", "预训练"],
      isPublished: true,
      studentCount: 1280,
      authorId: author1.id,
    },
  });
  await prisma.chapter.createMany({
    data: [
      { courseId: course1.id, title: "课程介绍与环境搭建", sortOrder: 1, isFree: true },
      { courseId: course1.id, title: "文本分词与 Tokenizer", sortOrder: 2, isFree: true },
      { courseId: course1.id, title: "嵌入层与位置编码", sortOrder: 3 },
      { courseId: course1.id, title: "自注意力机制详解", sortOrder: 4 },
      { courseId: course1.id, title: "多头注意力与前馈网络", sortOrder: 5 },
      { courseId: course1.id, title: "完整 Transformer Block", sortOrder: 6 },
      { courseId: course1.id, title: "预训练目标与数据准备", sortOrder: 7 },
      { courseId: course1.id, title: "模型训练与评估", sortOrder: 8 },
      { courseId: course1.id, title: "SFT 指令微调", sortOrder: 9 },
      { courseId: course1.id, title: "RLHF 与 DPO 对齐", sortOrder: 10 },
    ],
    skipDuplicates: true,
  });

  const course2 = await prisma.course.upsert({
    where: { slug: "ai-app-development" },
    update: {},
    create: {
      title: "AI 应用开发实战",
      slug: "ai-app-development",
      description: "从零到一构建 AI 驱动的 Web 应用。涵盖 LLM API 调用、RAG 系统、AI Agent 开发、流式输出和部署上线。",
      coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
      level: "INTERMEDIATE",
      tags: ["Web开发", "LLM", "RAG", "全栈"],
      isPublished: true,
      studentCount: 2450,
      authorId: author3.id,
    },
  });
  await prisma.chapter.createMany({
    data: [
      { courseId: course2.id, title: "课程概述与技术选型", sortOrder: 1, isFree: true },
      { courseId: course2.id, title: "LLM API 基础与流式调用", sortOrder: 2, isFree: true },
      { courseId: course2.id, title: "构建智能聊天界面", sortOrder: 3 },
      { courseId: course2.id, title: "文档解析与向量化", sortOrder: 4 },
      { courseId: course2.id, title: "RAG 系统实现", sortOrder: 5 },
      { courseId: course2.id, title: "AI Agent 开发", sortOrder: 6 },
      { courseId: course2.id, title: "用户认证与权限管理", sortOrder: 7 },
      { courseId: course2.id, title: "部署与监控", sortOrder: 8 },
    ],
    skipDuplicates: true,
  });

  const course3 = await prisma.course.upsert({
    where: { slug: "prompt-engineering-mastery" },
    update: {},
    create: {
      title: "提示工程精通课程",
      slug: "prompt-engineering-mastery",
      description: "系统学习提示工程的理论和实践，从基础的 Prompt 设计到高级的 Chain-of-Thought 和 Few-shot 技巧。",
      coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      level: "BEGINNER",
      tags: ["提示工程", "ChatGPT", "入门"],
      isPublished: true,
      studentCount: 5600,
      authorId: author2.id,
    },
  });
  await prisma.chapter.createMany({
    data: [
      { courseId: course3.id, title: "什么是提示工程", sortOrder: 1, isFree: true },
      { courseId: course3.id, title: "基础 Prompt 设计原则", sortOrder: 2, isFree: true },
      { courseId: course3.id, title: "角色设定与系统提示", sortOrder: 3 },
      { courseId: course3.id, title: "Few-shot 学习技巧", sortOrder: 4 },
      { courseId: course3.id, title: "Chain-of-Thought 推理", sortOrder: 5 },
      { courseId: course3.id, title: "结构化输出控制", sortOrder: 6 },
    ],
    skipDuplicates: true,
  });
  console.log("  ✅ 创建了 3 门课程");

  // ========== 资源 ==========
  console.log("📦 创建资源...");
  const resourcesData = [
    { title: "Hugging Face Transformers", description: "最流行的 NLP 框架，提供数千个预训练模型和简单易用的 API。支持 PyTorch、TensorFlow 和 JAX。", url: "https://huggingface.co/docs/transformers", type: "TOOL" as const, tags: ["NLP", "预训练模型", "Python"], viewCount: 8900, likeCount: 456, authorId: author1.id },
    { title: "LangChain 官方文档", description: "LangChain 是构建 LLM 应用的领先框架，支持链式调用、Agent、RAG 等多种模式。", url: "https://python.langchain.com", type: "TOOL" as const, tags: ["LangChain", "LLM", "框架"], viewCount: 7200, likeCount: 389, authorId: author3.id },
    { title: "Attention Is All You Need 论文", description: "Transformer 架构的原始论文，提出了自注意力机制，开创了现代深度学习的新纪元。", url: "https://arxiv.org/abs/1706.03762", type: "PAPER" as const, tags: ["Transformer", "论文", "经典"], viewCount: 12000, likeCount: 678, authorId: author1.id },
    { title: "Common Crawl 数据集", description: "互联网大规模爬取数据集，是许多大语言模型的核心训练数据源。包含数十亿网页的文本内容。", url: "https://commoncrawl.org", type: "DATASET" as const, tags: ["数据集", "预训练", "NLP"], viewCount: 3400, likeCount: 167, authorId: author1.id },
    { title: "Ollama 本地大模型运行工具", description: "一键在本地运行 Llama、Mistral 等开源大模型，支持 macOS、Windows 和 Linux。", url: "https://ollama.ai", type: "TOOL" as const, tags: ["本地部署", "开源模型", "工具"], viewCount: 6500, likeCount: 432, authorId: author3.id },
    { title: "Prompt Engineering Guide", description: "全面的提示工程指南，涵盖各种提示技巧、模型特性和应用案例。", url: "https://www.promptingguide.ai", type: "TUTORIAL" as const, tags: ["提示工程", "指南", "教程"], viewCount: 9100, likeCount: 523, authorId: author2.id },
    { title: "LMSYS Chatbot Arena 排行榜", description: "基于众包评估的 LLM 排行榜，通过人类偏好投票对各大模型进行 ELO 排名。", url: "https://chat.lmsys.org", type: "TOOL" as const, tags: ["评测", "排行榜", "LLM"], viewCount: 5800, likeCount: 298, authorId: author2.id },
    { title: "Stable Diffusion WebUI", description: "Stable Diffusion 的 Web 界面，支持图像生成、图生图、inpainting 和各种插件扩展。", url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui", type: "TOOL" as const, tags: ["图像生成", "Stable Diffusion", "开源"], viewCount: 11000, likeCount: 589, authorId: author3.id },
  ];

  for (const resource of resourcesData) {
    await prisma.resource.create({ data: resource });
  }
  console.log(`  ✅ 创建了 ${resourcesData.length} 个资源`);

  // ========== 关注关系 ==========
  console.log("👥 创建关注关系...");
  await prisma.follow.createMany({
    data: [
      { followerId: user1.id, followingId: author1.id },
      { followerId: user1.id, followingId: author2.id },
      { followerId: user2.id, followingId: author1.id },
      { followerId: user2.id, followingId: author3.id },
      { followerId: author2.id, followingId: author1.id },
      { followerId: author3.id, followingId: author1.id },
    ],
    skipDuplicates: true,
  });
  console.log("  ✅ 创建了关注关系");

  console.log("\n🎉 种子数据填充完成！");
  console.log("   - 6 个用户（1 管理员、3 作者、2 普通用户）");
  console.log("   - 6 个分类、12 个标签");
  console.log("   - 6 篇深度文章");
  console.log("   - 12 条快讯");
  console.log("   - 6 个视频");
  console.log("   - 5 个话题、5 个帖子");
  console.log("   - 3 个专栏");
  console.log("   - 6 个 AI 项目");
  console.log("   - 3 门课程");
  console.log("   - 8 个资源");
  console.log("\n📧 测试账号: admin@aiacademy.com / password123");
}

main()
  .catch((e) => {
    console.error("❌ Seed 失败:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
