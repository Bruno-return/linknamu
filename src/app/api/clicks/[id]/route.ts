import { links } from "@/data/profile";
import { addClick } from "@/lib/clicks";

// POST /api/clicks/링크이름 : 그 링크의 클릭 수를 1 늘립니다
export async function POST(_request: Request, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // 화면에 있는 링크만 셉니다
  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "없는 링크입니다" }, { status: 404 });
  }

  try {
    return Response.json({ count: await addClick(id) });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다" }, { status: 500 });
  }
}
