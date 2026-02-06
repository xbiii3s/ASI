import Link from "next/link";

const footerLinks = [
  {
    title: "内容",
    links: [
      { label: "文章", href: "/articles" },
      { label: "快讯", href: "/news" },
      { label: "视频", href: "/videos" },
      { label: "专栏", href: "/columns" },
    ],
  },
  {
    title: "社区",
    links: [
      { label: "讨论区", href: "/community" },
      { label: "项目库", href: "/projects" },
      { label: "资源广场", href: "/resources" },
      { label: "课程", href: "/courses" },
    ],
  },
  {
    title: "关于",
    links: [
      { label: "关于我们", href: "/about" },
      { label: "使用条款", href: "/terms" },
      { label: "隐私政策", href: "/privacy" },
      { label: "联系我们", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI无界学院
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              面向 AI 从业者、学习者、创业者的垂直知识库平台
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-semibold text-sm mb-3">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AI无界学院. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
