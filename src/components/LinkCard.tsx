import type { LinkItem } from "@/data/profile";

export default function LinkCard({ title, url }: LinkItem) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold transition hover:border-sky-500 hover:text-sky-600 hover:shadow-md hover:shadow-sky-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
    >
      {title}
    </a>
  );
}
