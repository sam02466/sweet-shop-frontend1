import type { Category, Order, OrderStatus, OrderType, PaymentStatus } from "./types";
import { artVariantForCategory } from "./art";

/**
 * Empty string = same-origin (correct once frontend+backend are merged
 * into one Next.js app at integration time). Set to the backend's local
 * URL (e.g. http://localhost:3001) to test against it while the two
 * packages still run as separate servers — see README.md.
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

/** Shape GET /api/orders/{id} actually returns — raw Prisma output, not
 *  the frontend's Order type. See lib/types.ts's Order for the target
 *  shape and why a mapper is needed (no productArtVariant server-side,
 *  items nest a `product` object instead of flat productName, etc). */
interface RawApiOrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  subtotal: number;
  product: { name: string; image: string; category: string };
}

interface RawApiOrder {
  id: string;
  customerName: string;
  phone: string;
  address: string | null;
  orderType: OrderType;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  assignedAgentId: string | null;
  qrToken: string | null;
  deliveredAt: string | null;
  items: RawApiOrderItem[];
  assignedAgent: { name: string; phone: string | null } | null;
}

function mapApiOrder(raw: RawApiOrder): Order {
  return {
    id: raw.id,
    customerName: raw.customerName,
    phone: raw.phone,
    address: raw.address,
    orderType: raw.orderType,
    paymentStatus: raw.paymentStatus,
    orderStatus: raw.orderStatus,
    subtotal: raw.subtotal,
    deliveryCharge: raw.deliveryCharge,
    totalAmount: raw.totalAmount,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    qrToken: raw.qrToken ?? "",
    deliveredAt: raw.deliveredAt,
    assignedAgent:
      raw.assignedAgent && raw.assignedAgentId
        ? { id: raw.assignedAgentId, name: raw.assignedAgent.name }
        : null,
    items: raw.items.map((it) => ({
      id: it.id,
      orderId: it.orderId,
      productId: it.productId,
      productName: it.product.name,
      productArtVariant: artVariantForCategory(it.product.category as Category),
      quantity: it.quantity,
      price: it.price,
      subtotal: it.subtotal,
    })),
  };
}

/**
 * Fetches the live order from the real backend. Returns null on any
 * failure (network error, 404, backend not running) rather than
 * throwing — every call site treats "couldn't fetch" and "genuinely
 * doesn't exist" the same way (see order-confirmation page's fallback
 * to the mocked session-stored order).
 */
export async function fetchOrder(orderId: string): Promise<Order | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json.success || !json.data) return null;
    return mapApiOrder(json.data as RawApiOrder);
  } catch {
    return null; // network error / backend unreachable
  }
}

/**
 * Fetches every order placed with this phone number (GET /api/orders/{id}'s
 * sibling mode on the same backend path — see backend README's "Order
 * history" section for the phone-as-credential trade-off). Distinguishes
 * "couldn't reach the backend" (null — show an error/retry) from
 * "reached it, no orders for this number" (empty array — a normal,
 * expected result, not a failure) so the order-history page can message
 * each correctly instead of treating both the same way fetchOrder does.
 */
export async function fetchOrdersByPhone(phone: string): Promise<Order[] | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/orders?phone=${encodeURIComponent(phone)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json.success || !json.data?.orders) return null;
    return (json.data.orders as RawApiOrder[]).map(mapApiOrder);
  } catch {
    return null;
  }
}
