import { connection } from "next/server";
import { links } from "@/data/profile";
import { getCounts } from "@/lib/clicks";

// GET /api/clicks : 모든 링크의 현재 클릭 수
export async function GET() {
  await connection(); // 미리 만들어 두지 않고, 요청이 올 때마다 새로 읽습니다
  try {
    const counts = await getCounts(links.map((link) => link.id));
    return Response.json({ counts });
  } catch (error) {
    console.error("클릭 수 읽기 실패:", error);
    return Response.json({ error: "클릭 수를 읽지 못했습니다" }, { status: 500 });
  }
}
