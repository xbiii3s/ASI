"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
} from "@/components/ui/command";
import { useUIStore } from "@/stores/use-ui-store";

export function SearchBar() {
  const router = useRouter();
  const { isSearchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setSearchOpen]);

  const handleSearch = useCallback(() => {
    if (query.trim()) {
      router.push("/search?q=" + encodeURIComponent(query.trim()));
      setSearchOpen(false);
      setQuery("");
    }
  }, [query, router, setSearchOpen]);

  return (
    <CommandDialog open={isSearchOpen} onOpenChange={setSearchOpen}>
      <CommandInput
        placeholder="搜索文章、快讯、项目..."
        value={query}
        onValueChange={setQuery}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
      />
      <CommandList>
        <CommandEmpty>
          {query ? "按回车搜索" : "输入关键词搜索"}
        </CommandEmpty>
      </CommandList>
    </CommandDialog>
  );
}
