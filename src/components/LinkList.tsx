"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 비어 있고, 화면에는 0회로 보입니다
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 클릭 수를 한 번에 가져옵니다
  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ counts: saved }: { counts: Counts }) => {
        setCounts((now) => {
          const next = { ...now };
          // 받는 동안 이미 누른 링크가 있으면 더 큰 값을 남깁니다
          for (const [id, count] of Object.entries(saved)) {
            next[id] = Math.max(count, next[id] ?? 0);
          }
          return next;
        });
      })
      .catch((error) => console.error("클릭 수를 가져오지 못했습니다:", error));
  }, []);

  function handleClick(id: string) {
    // 화면의 숫자를 먼저 올리고, 저장은 뒤에서 합니다
    setCounts((now) => ({ ...now, [id]: (now[id] ?? 0) + 1 }));

    fetch(`/api/clicks/${id}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ count }: { count: number }) => {
        setCounts((now) => ({ ...now, [id]: Math.max(count, now[id] ?? 0) }));
      })
      .catch((error) => {
        console.error("클릭 수를 저장하지 못했습니다:", error);
        // 저장에 실패하면 올렸던 숫자를 되돌립니다
        setCounts((now) => ({ ...now, [id]: Math.max((now[id] ?? 1) - 1, 0) }));
      });
  }

  return (
    <ul className="mt-10 flex flex-col gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
