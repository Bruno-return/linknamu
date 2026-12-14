import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center px-6 py-12 sm:py-16">
      {/* 휴대폰에서는 바깥 테두리 없이, 큰 화면에서는 옅은 유리 판 위에 보여줍니다 */}
      <main className="w-full max-w-sm sm:max-w-md sm:rounded-[2.5rem] sm:border sm:border-white/60 sm:bg-white/25 sm:px-12 sm:py-14 sm:shadow-2xl sm:shadow-orange-900/5 sm:backdrop-blur-md">
        <ProfileHeader {...profile} />
        <ul className="mt-10 flex flex-col gap-6">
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
