import type { Order } from "@/types";

export type Stage = 1 | 2 | 3;

/**
 * 1 Get project -> 2 Choose setup -> 3 Done (request submitted; payment and
 * fulfillment for paid setup requests are handled offline by the admin).
 */
export function getStage(order: Order | undefined): Stage {
  if (!order) return 1;
  if (!order.setup) return 2;
  return 3;
}
