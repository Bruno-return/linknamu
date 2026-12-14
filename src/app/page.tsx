import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
      <main className="w-full max-w-sm rounded-3xl border border-white bg-white/65 px-5 py-10 shadow-xl shadow-slate-900/5 sm:px-9 sm:py-12">
        <ProfileHeader {...profile} />
        <ul className="mt-8 flex flex-col gap-6">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
