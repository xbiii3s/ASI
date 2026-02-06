"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Loader2, Users } from "lucide-react";
import type { ColumnWithAuthor } from "@/types";

export default function ColumnsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["columns"],
    queryFn: async () => {
      const res = await fetch("/api/columns");
      const json = await res.json();
      return json.data as ColumnWithAuthor[];
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">大V专栏</h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : !data || data.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          暂无专栏
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((column) => (
            <Link key={column.id} href={`/columns/${column.slug}`}>
              <Card className="transition-all hover:shadow-md h-full">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={column.author.image || ""} />
                    <AvatarFallback className="text-lg">
                      {column.author.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{column.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {column.author.name}
                    </p>
                  </div>
                  {column.isVerified && (
                    <Badge variant="default" className="text-xs">
                      认证作者
                    </Badge>
                  )}
                  {column.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {column.description}
                    </p>
                  )}
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{column.followerCount} 关注者</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
