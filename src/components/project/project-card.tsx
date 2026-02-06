import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Eye } from "lucide-react";
import { FUNDING_STAGE_MAP } from "@/lib/constants";
import type { AIProject } from "@prisma/client";

interface ProjectCardProps {
  project: AIProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <Card className="transition-all hover:shadow-md h-full">
        <CardContent className="p-5 space-y-3">
          <div className="flex items-start gap-3">
            {project.logo ? (
              <img
                src={project.logo}
                alt={project.name}
                className="h-10 w-10 rounded-lg object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {project.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{project.name}</h3>
              {project.fundingStage && (
                <Badge variant="outline" className="text-xs mt-1">
                  {FUNDING_STAGE_MAP[project.fundingStage]}
                </Badge>
              )}
            </div>
          </div>

          {project.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {project.description}
            </p>
          )}

          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {project.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {project.website && (
              <div className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                <span>官网</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>{project.viewCount}</span>
            </div>
            {project.totalFunding && (
              <span>融资: {project.totalFunding}</span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
