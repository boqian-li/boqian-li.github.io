import { News } from "@/data/news";

export function NewsEntry({ news }: { news: News }) {
  if (news.pinned) {
    return (
      <p
        className="mb-3 border-l-2 border-[#1e86c8] pl-3 text-sm text-pretty text-zinc-700 [&_a]:text-[#1e86c8] [&_a]:font-semibold"
        dangerouslySetInnerHTML={{ __html: news.description }}
      />
    );
  }

  return (
    <div className="flex flex-row gap-4 py-2">
      <p className="w-24 flex-shrink-0 text-sm text-zinc-500 tabular-nums whitespace-nowrap">
        {news.date}
      </p>
      <p
        className="text-sm text-zinc-700 [&_a]:text-[#1e86c8] [&_a]:font-semibold [&_a:hover]:text-blue-400"
        dangerouslySetInnerHTML={{ __html: news.description }}
      />
    </div>
  );
}
