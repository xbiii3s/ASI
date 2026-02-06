"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { FUNDING_STAGE_MAP } from "@/lib/constants";

interface ProjectFilterProps {
  activeStage?: string;
  onStageChange: (stage: string | undefined) => void;
}

export function ProjectFilter({
  activeStage,
  onStageChange,
}: ProjectFilterProps) {
  const stages = Object.entries(FUNDING_STAGE_MAP);

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant={!activeStage ? "default" : "outline"}
        className="cursor-pointer"
        onClick={() => onStageChange(undefined)}
      >
        全部
      </Badge>
      {stages.map(([key, label]) => (
        <Badge
          key={key}
          variant={activeStage === key ? "default" : "outline"}
          className={cn("cursor-pointer")}
          onClick={() => onStageChange(key)}
        >
          {label}
        </Badge>
      ))}
    </div>
  );
}
