import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface TagListProps {
  tags: { id: string; name: string; slug: string }[];
  linkPrefix?: string;
}

export function TagList({
  tags,
  linkPrefix = "/articles?tagId=",
}: TagListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Link key={tag.id} href={`${linkPrefix}${tag.id}`}>
          <Badge variant="secondary" className="cursor-pointer hover:bg-accent">
            {tag.name}
          </Badge>
        </Link>
      ))}
    </div>
  );
}
