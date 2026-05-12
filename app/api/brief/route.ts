import { NextResponse } from "next/server";
import { getBrief } from "@/lib/brief";

export async function GET() {
  const brief = await getBrief();
  return NextResponse.json(brief, {
    headers: {
      "Cache-Control": "s-maxage=900, stale-while-revalidate=3600",
    },
  });
}
