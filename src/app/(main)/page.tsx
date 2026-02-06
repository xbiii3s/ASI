import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Zap,
  Video,
  FolderKanban,
  Users,
  BookOpen,
  Layers,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "深度文章",
    description: "AI 行业深度分析、技术解读、趋势洞察",
    href: "/articles",
    color: "text-blue-500",
  },
  {
    icon: Zap,
    title: "AI 快讯",
    description: "实时追踪 AI 行业最新动态与融资消息",
    href: "/news",
    color: "text-yellow-500",
  },
  {
    icon: Video,
    title: "视频资源",
    description: "精选 AI 教程、演讲、Demo 演示视频",
    href: "/videos",
    color: "text-red-500",
  },
  {
    icon: FolderKanban,
    title: "项目数据库",
    description: "AI 创业项目追踪与融资动态一览",
    href: "/projects",
    color: "text-green-500",
  },
  {
    icon: Users,
    title: "社区交流",
    description: "与 AI 从业者、学习者交流讨论",
    href: "/community",
    color: "text-purple-500",
  },
  {
    icon: BookOpen,
    title: "体系课程",
    description: "从入门到进阶的 AI 学习路径",
    href: "/courses",
    color: "text-orange-500",
  },
  {
    icon: Layers,
    title: "资源广场",
    description: "AI 工具、数据集、模型、论文等资源汇总",
    href: "/resources",
    color: "text-cyan-500",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              AI 垂直知识库平台
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI无界学院
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              集深度内容、社区交流、资源共享、学习成长于一体的 AI 知识平台。
              <br />
              为 AI 从业者、学习者、创业者提供一站式知识服务。
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/articles">
                  开始探索
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/register">免费注册</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">核心模块</h2>
          <p className="mt-2 text-muted-foreground">
            全方位覆盖 AI 行业的学习与交流需求
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href}>
              <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
                <CardHeader>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary">8+</div>
              <div className="mt-1 text-sm text-muted-foreground">核心模块</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">40+</div>
              <div className="mt-1 text-sm text-muted-foreground">功能点</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="mt-1 text-sm text-muted-foreground">开源免费</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">AI</div>
              <div className="mt-1 text-sm text-muted-foreground">智能驱动</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
