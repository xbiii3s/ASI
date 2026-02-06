"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Users, Lock, PlayCircle, Loader2 } from "lucide-react";
import { COURSE_LEVEL_MAP } from "@/lib/constants";
import type { CourseWithChapters } from "@/types";

export default function CourseDetailPage() {
  const params = useParams();
  const [course, setCourse] = useState<CourseWithChapters | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchCourse() {
      try {
        const res = await fetch(`/api/courses/${params.courseId}`);
        const data = await res.json();
        if (data.success) setCourse(data.data);
      } catch (error) {
        console.error("Failed to fetch course:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchCourse();
  }, [params.courseId]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">课程不存在</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="space-y-6">
        <div>
          <Badge className="mb-2">
            {COURSE_LEVEL_MAP[course.level]}
          </Badge>
          <h1 className="text-3xl font-bold">{course.title}</h1>
          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={course.author.image || ""} />
                <AvatarFallback>
                  {course.author.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <span>{course.author.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{course.studentCount} 学员</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>{course.chapters.length} 章节</span>
            </div>
          </div>
        </div>

        {course.description && (
          <p className="text-muted-foreground">{course.description}</p>
        )}

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">课程目录</CardTitle>
          </CardHeader>
          <CardContent>
            {course.chapters.length === 0 ? (
              <p className="text-sm text-muted-foreground">暂无章节</p>
            ) : (
              <div className="space-y-2">
                {course.chapters.map((chapter, index) => (
                  <div
                    key={chapter.id}
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent/50 transition-colors"
                  >
                    <span className="text-sm text-muted-foreground w-8">
                      {index + 1}.
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{chapter.title}</p>
                    </div>
                    {chapter.isFree ? (
                      <PlayCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
