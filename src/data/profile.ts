// 화면에 보이는 내용은 이 파일만 고치면 됩니다.

export type Profile = {
  name: string;
  intro: string;
  /** 프로필 사진 경로. 예: "/profile.jpg" (public 폴더에 사진을 넣은 뒤 적습니다) */
  photo?: string;
};

export type LinkItem = {
  id: string; // 링크마다 다른 이름 (나중에 클릭 수를 셀 때 사용)
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "Bruno",
  intro: "Amateur Tennis PlayerㅣJakarta",
  photo: "/profile2.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "🐙 GitHub", url: "https://github.com/Bruno-return" },
  { id: "blog", title: "✨ Blog", url: "https://bruno-return.github.io/my-blog/#/" },
  { id: "instagram", title: "🎥 Instagram", url: "https://www.instagram.com/why_bruno/" },
];
