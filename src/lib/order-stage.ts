import type { Order } from "@/types";

export type Stage = 1 | 2 | 3 | 4 | 5;

/**
 * 1 Get project -> 2 Choose setup -> 3 Pay for setup (skipped for self-setup)
 * -> 4 In progress (skipped for self-setup) -> 5 Done
 */
export function getStage(order: Order | undefined): Stage {
  if (!order) return 1;
  if (!order.setup) return 2;
  const needsPayment = order.setup.method !== "self_setup";
  if (needsPayment && !order.setup.paid) return 3;
  if (order.status === "completed") return 5;
  return 4;
}
