import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, intro, photo }: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      {photo ? (
        <Image
          src={photo}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          className="size-36 rounded-full object-cover shadow-lg shadow-sky-500/30"
          preload
        />
      ) : (
        // 사진이 없으면 이름의 첫 글자를 보여줍니다
        <div
          aria-hidden="true"
          className="flex size-36 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-sky-500 text-5xl font-bold text-white shadow-lg shadow-sky-500/30"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{name}</h1>
      <p className="mt-2 text-base break-keep text-slate-600">{intro}</p>
    </header>
  );
}
