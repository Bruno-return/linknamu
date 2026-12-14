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

// 아래는 모두 보여주기용 더미 값입니다. 진짜 내용으로 바꿔 주세요.
export const profile: Profile = {
  name: "Bruno",
  intro: "Amateur Tennis player",
  photo: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
