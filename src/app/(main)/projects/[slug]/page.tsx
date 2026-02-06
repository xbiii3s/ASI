"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Globe, Calendar, Users, Loader2, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { FUNDING_STAGE_MAP } from "@/lib/constants";
import type { AIProjectWithFundings } from "@/types";

export default function ProjectDetailPage() {
  const params = useParams();
  const [project, setProject] = useState<AIProjectWithFundings | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProject() {
      try {
        const res = await fetch(`/api/projects/${params.slug}`);
        const data = await res.json();
        if (data.success) setProject(data.data);
      } catch (error) {
        console.error("Failed to fetch project:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProject();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">项目不存在</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* Project header */}
      <div className="flex items-start gap-4 mb-6">
        {project.logo ? (
          <img
            src={project.logo}
            alt={project.name}
            className="h-16 w-16 rounded-xl object-cover"
          />
        ) : (
          <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
            {project.name.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
            {project.fundingStage && (
              <Badge variant="outline">
                {FUNDING_STAGE_MAP[project.fundingStage]}
              </Badge>
            )}
            {project.headquarters && <span>{project.headquarters}</span>}
            {project.foundedYear && <span>成立于 {project.foundedYear}</span>}
          </div>
        </div>
        {project.website && (
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <Globe className="h-4 w-4" />
            官网
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {project.description && (
        <p className="text-muted-foreground mb-6">{project.description}</p>
      )}

      {project.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <Separator className="mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Project info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">项目信息</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {project.teamSize && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>团队规模: {project.teamSize}</span>
              </div>
            )}
            {project.totalFunding && (
              <div className="flex items-center gap-2">
                <span>总融资: {project.totalFunding}</span>
              </div>
            )}
            {project.investors.length > 0 && (
              <div>
                <span className="text-muted-foreground">投资方: </span>
                {project.investors.join(", ")}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Funding timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">融资历程</CardTitle>
          </CardHeader>
          <CardContent>
            {project.fundings.length === 0 ? (
              <p className="text-sm text-muted-foreground">暂无融资记录</p>
            ) : (
              <div className="space-y-4">
                {project.fundings.map((funding) => (
                  <div
                    key={funding.id}
                    className="flex items-start gap-3 text-sm"
                  >
                    <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(funding.date), "yyyy-MM")}
                    </div>
                    <div>
                      <Badge variant="outline" className="text-xs">
                        {FUNDING_STAGE_MAP[funding.stage]}
                      </Badge>
                      {funding.amount && (
                        <span className="ml-2">
                          {funding.amount} {funding.currency}
                        </span>
                      )}
                      {funding.investors.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {funding.investors.join(", ")}
                        </p>
                      )}
                    </div>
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
