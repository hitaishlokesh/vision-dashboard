
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, simulateLatency } from "@/lib/api-utils";
import { monitorRequest } from "@/lib/monitoring/request-monitor";

export async function GET(request: NextRequest) {
  return monitorRequest(request, async () => {
    await simulateLatency();

    const [points, summary, score] = await Promise.all([
      prisma.referralPoint.findMany({ orderBy: { order: "asc" } }),
      prisma.referralSummary.findMany(),
      prisma.scoreRing.findFirst(),
    ]);

    return ok({ points, summary, score });
  });
}



