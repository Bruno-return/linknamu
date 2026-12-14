import type { LinkItem } from "@/data/profile";

export default function LinkCard({ title, url }: LinkItem) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-5 py-4 font-semibold tracking-tight shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_8px_24px_-8px_rgb(154_79_45/0.18)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_14px_28px_-10px_rgb(154_79_45/0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {title}
    </a>
  );
}
