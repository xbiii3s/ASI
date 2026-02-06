import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, Eye, UserPlus } from "lucide-react";

async function getStats() {
  const [totalUsers, totalArticles, totalViews, recentUsers] =
    await Promise.all([
      prisma.user.count(),
      prisma.article.count({ where: { deletedAt: null } }),
      prisma.article.aggregate({ _sum: { viewCount: true } }),
      prisma.user.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
          },
        },
      }),
    ]);

  return {
    totalUsers,
    totalArticles,
    totalViews: totalViews._sum.viewCount || 0,
    recentUsers,
  };
}

export default async function AdminDashboard() {
  let stats = { totalUsers: 0, totalArticles: 0, totalViews: 0, recentUsers: 0 };

  try {
    stats = await getStats();
  } catch {
    // Database not connected yet
  }

  const cards = [
    {
      title: "总用户数",
      value: stats.totalUsers,
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "总文章数",
      value: stats.totalArticles,
      icon: FileText,
      color: "text-green-500",
    },
    {
      title: "总浏览量",
      value: stats.totalViews,
      icon: Eye,
      color: "text-orange-500",
    },
    {
      title: "今日新用户",
      value: stats.recentUsers,
      icon: UserPlus,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最新文章</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              连接数据库后将显示最新文章列表
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最新评论</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              连接数据库后将显示最新评论列表
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
