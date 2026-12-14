import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, intro, photo }: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리와 두 겹의 그림자로 입체감을 줍니다 */}
      <div className="rounded-full bg-linear-to-b from-white to-orange-100 p-1.5 shadow-[0_2px_6px_rgb(154_79_45/0.12),0_20px_40px_-12px_rgb(154_79_45/0.35)]">
        {photo ? (
          <Image
            src={photo}
            alt={`${name} 프로필 사진`}
            width={144}
            height={144}
            className="size-36 rounded-full object-cover"
            preload
            // 외부 주소의 사진은 Next.js의 이미지 변환을 거치지 않고 그대로 보여줍니다
            unoptimized={photo.startsWith("http")}
          />
        ) : (
          // 사진이 없으면 이름의 첫 글자를 보여줍니다
          <div
            aria-hidden="true"
            className="flex size-36 items-center justify-center rounded-full bg-linear-to-br from-orange-300 to-rose-400 text-5xl font-bold text-white"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{intro}</p>
    </header>
  );
}
