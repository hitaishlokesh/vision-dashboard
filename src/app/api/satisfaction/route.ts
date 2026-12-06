
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { fail, ok, simulateLatency } from "@/lib/api-utils";
import { monitorRequest } from "@/lib/monitoring/request-monitor";

export async function GET(request: NextRequest) {
  return monitorRequest(request, async () => {
    await simulateLatency();

    const rate = await prisma.satisfactionRate.findFirst();

    if (!rate) {
      return fail("Satisfaction data not found", 404);
    }

    return ok(rate);
  });
}
