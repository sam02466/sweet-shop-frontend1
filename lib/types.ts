/**
 * Shared frontend types.
 *
 * Field names and enums are kept identical to the Prisma schema in
 * 03_IMPLEMENTATION_PLAN.md so that when Task 2/3 wire up real APIs,
 * the mocked shapes here can be swapped for live data with no renaming.
 * Prices are integers in paise, per the schema's comment, formatted with
 * lib/utils.ts#formatPrice for display.
 */

export type Category = "SWEETS" | "NAMKEEN" | "SNACKS" | "SEASONAL";

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "SWEETS", label: "Sweets" },
  { value: "NAMKEEN", label: "Namkeen" },
  { value: "SNACKS", label: "Snacks" },
  { value: "SEASONAL", label: "Seasonal" },
];

export type OrderType = "DELIVERY" | "PICKUP";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PREPARING"
  | "READY"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export const ORDER_STATUS_SEQUENCE: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

/** Placeholder art family used until Task 2's upload API supplies a real
 *  image URL for the Product.image field. Purely a frontend rendering
 *  concern — not part of the approved data model. */
export type ArtVariant =
  | "ladoo"
  | "barfi"
  | "jalebi"
  | "namkeen"
  | "gift-box"
  | "seasonal";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string | null;
  image: string;
  artVariant: ArtVariant;
  price: number; // paise
  stock: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productArtVariant: ArtVariant;
  quantity: number;
  price: number; // paise, unit price at time of order
  subtotal: number; // paise
}

export interface Order {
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
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
  // Delivery-agent / QR-handover fields — not part of the original
  // mocked shape, added alongside the feature. See lib/agent-mock-data.ts.
  qrToken: string;
  assignedAgent: { id: string; name: string } | null;
  deliveredAt: string | null;
}

/** A delivery agent account. Mirrors the backend's DeliveryAgent model —
 *  new alongside the delivery-agent feature, not in the original schema. */
export interface DeliveryAgent {
  id: string;
  username: string;
  name: string;
  phone: string | null;
  isActive: boolean;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface DashboardStats {
  todaysOrders: number;
  pendingOrders: number;
  totalRevenue: number; // paise
  productCount: number;
  dailySales: { label: string; amount: number }[];
  weeklySales: { label: string; amount: number }[];
  monthlySales: { label: string; amount: number }[];
}

/** Derived from Order rows grouped by phone — there's no Customer model
 *  anywhere (backend aggregates the same way; see its README's "Order
 *  history + customer list" section for why). */
export interface CustomerSummary {
  phone: string;
  name: string;
  orderCount: number;
  totalSpent: number; // paise, paid orders only
  lastOrderAt: string;
}
