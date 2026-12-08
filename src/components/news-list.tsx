"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { News } from "@/data/news";
import { NewsEntry } from "@/components/news-entry";

// Shows pinned items plus the most recent few; the rest fold behind "Show all".
export function NewsList({ items, initialCount = 4 }: { items: News[]; initialCount?: number }) {
  const [expanded, setExpanded] = useState(false);
  const pinned = items.filter((n) => n.pinned);
  const dated = items.filter((n) => !n.pinned);
  const visible = expanded ? dated : dated.slice(0, initialCount);
  const hiddenCount = dated.length - visible.length;

  return (
    <div>
      {pinned.map((news, i) => (
        <NewsEntry key={`p${i}`} news={news} />
      ))}
      <ul className="divide-y divide-zinc-100">
        {visible.map((news, i) => (
          <li key={i}>
            <NewsEntry news={news} />
          </li>
        ))}
      </ul>
      {(hiddenCount > 0 || expanded) && dated.length > initialCount && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#1e86c8] hover:text-[#16679c] transition-colors"
        >
          {expanded ? "Show less" : `Show all ${dated.length} news`}
          <ChevronDown size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </div>
  );
}
