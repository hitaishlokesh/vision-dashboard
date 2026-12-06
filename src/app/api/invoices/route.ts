
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, simulateLatency } from "@/lib/api-utils";
import { monitorRequest } from "@/lib/monitoring/request-monitor";

export async function GET(request: NextRequest) {
  return monitorRequest(request, async () => {
    await simulateLatency();

    const invoices = await prisma.invoice.findMany({
      orderBy: { order: "asc" },
    });

    return ok(invoices);
  });
}
