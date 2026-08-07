import type { CustomerSummary, DashboardStats, DeliveryAgent, Order, Product } from "./types";

/**
 * MOCK DATA — Task 1 (Frontend) scope only.
 *
 * Task.md is explicit: the frontend ships with mocked data and no live
 * APIs, database, or auth. Task 4 (Integration) replaces every import of
 * this file with real fetches against 05_API_SPECIFICATION.md once
 * Task 2/3 land. Shapes match lib/types.ts exactly for a drop-in swap.
 */

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_kaju_katli",
    name: "Kaju Katli",
    category: "SWEETS",
    description: "Diamond-cut cashew fudge finished with a whisper of silver leaf.",
    image: "",
    artVariant: "barfi",
    price: 68000,
    stock: 24,
    isAvailable: true,
    createdAt: "2026-06-01T05:00:00.000Z",
    updatedAt: "2026-07-20T05:00:00.000Z",
  },
  {
    id: "prod_motichoor_ladoo",
    name: "Motichoor Ladoo",
    category: "SWEETS",
    description: "Tiny gram-flour pearls, syrup-soaked and pressed into a ladoo.",
    image: "",
    artVariant: "ladoo",
    price: 52000,
    stock: 30,
    isAvailable: true,
    createdAt: "2026-06-01T05:00:00.000Z",
    updatedAt: "2026-07-18T05:00:00.000Z",
  },
  {
    id: "prod_gulab_jamun",
    name: "Gulab Jamun",
    category: "SWEETS",
    description: "Milk-solid dumplings simmered in rose-cardamom syrup.",
    image: "",
    artVariant: "ladoo",
    price: 48000,
    stock: 40,
    isAvailable: true,
    createdAt: "2026-06-02T05:00:00.000Z",
    updatedAt: "2026-07-18T05:00:00.000Z",
  },
  {
    id: "prod_soan_papdi",
    name: "Soan Papdi",
    category: "SWEETS",
    description: "Flaky, saffron-scented threads that dissolve on the tongue.",
    image: "",
    artVariant: "barfi",
    price: 38000,
    stock: 0,
    isAvailable: false,
    createdAt: "2026-06-02T05:00:00.000Z",
    updatedAt: "2026-07-25T05:00:00.000Z",
  },
  {
    id: "prod_rasgulla",
    name: "Rasgulla",
    category: "SWEETS",
    description: "Spongy chhena balls in a light, chilled sugar syrup.",
    image: "",
    artVariant: "ladoo",
    price: 44000,
    stock: 18,
    isAvailable: true,
    createdAt: "2026-06-03T05:00:00.000Z",
    updatedAt: "2026-07-15T05:00:00.000Z",
  },
  {
    id: "prod_moong_dal_namkeen",
    name: "Moong Dal Namkeen",
    category: "NAMKEEN",
    description: "Split, fried, and salted lentils with a hit of black pepper.",
    image: "",
    artVariant: "namkeen",
    price: 22000,
    stock: 50,
    isAvailable: true,
    createdAt: "2026-06-04T05:00:00.000Z",
    updatedAt: "2026-07-10T05:00:00.000Z",
  },
  {
    id: "prod_bhujia",
    name: "Bikaneri Bhujia",
    category: "NAMKEEN",
    description: "Thin, crisp gram-flour strands, sharply spiced.",
    image: "",
    artVariant: "namkeen",
    price: 26000,
    stock: 35,
    isAvailable: true,
    createdAt: "2026-06-04T05:00:00.000Z",
    updatedAt: "2026-07-10T05:00:00.000Z",
  },
  {
    id: "prod_mixture",
    name: "Shop-Special Mixture",
    category: "NAMKEEN",
    description: "The house blend — sev, peanuts, curry leaf, and puffed rice.",
    image: "",
    artVariant: "namkeen",
    price: 24000,
    stock: 45,
    isAvailable: true,
    createdAt: "2026-06-05T05:00:00.000Z",
    updatedAt: "2026-07-12T05:00:00.000Z",
  },
  {
    id: "prod_samosa",
    name: "Samosa (Pack of 6)",
    category: "SNACKS",
    description: "Hand-folded pastry, spiced potato filling, fried to order.",
    image: "",
    artVariant: "namkeen",
    price: 18000,
    stock: 20,
    isAvailable: true,
    createdAt: "2026-06-06T05:00:00.000Z",
    updatedAt: "2026-07-22T05:00:00.000Z",
  },
  {
    id: "prod_kachori",
    name: "Kachori (Pack of 6)",
    category: "SNACKS",
    description: "Flaky pastry stuffed with a moong-dal and fennel filling.",
    image: "",
    artVariant: "namkeen",
    price: 16000,
    stock: 15,
    isAvailable: true,
    createdAt: "2026-06-06T05:00:00.000Z",
    updatedAt: "2026-07-22T05:00:00.000Z",
  },
  {
    id: "prod_jalebi",
    name: "Jalebi",
    category: "SEASONAL",
    description: "Crisp coiled batter soaked in saffron syrup — made fresh mornings only.",
    image: "",
    artVariant: "jalebi",
    price: 32000,
    stock: 12,
    isAvailable: true,
    createdAt: "2026-06-07T05:00:00.000Z",
    updatedAt: "2026-07-28T05:00:00.000Z",
  },
  {
    id: "prod_gift_box",
    name: "Festival Gift Box (1 kg Assorted)",
    category: "SEASONAL",
    description: "A curated assortment of six sweets, boxed and ribboned for gifting.",
    image: "",
    artVariant: "gift-box",
    price: 120000,
    stock: 10,
    isAvailable: true,
    createdAt: "2026-06-08T05:00:00.000Z",
    updatedAt: "2026-07-28T05:00:00.000Z",
  },
];

export const FEATURED_PRODUCT_IDS = [
  "prod_kaju_katli",
  "prod_motichoor_ladoo",
  "prod_gift_box",
  "prod_bhujia",
];

export const MOCK_AGENTS: DeliveryAgent[] = [
  { id: "agent_ramesh", username: "ramesh", name: "Ramesh Kumar", phone: "9812345670", isActive: true },
  { id: "agent_suresh", username: "suresh", name: "Suresh Yadav", phone: "9812345671", isActive: true },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord_1042",
    customerName: "Ananya Rao",
    phone: "9876543210",
    address: "14 Lakeview Road, Whitefield, Bengaluru",
    orderType: "DELIVERY",
    paymentStatus: "PAID",
    orderStatus: "OUT_FOR_DELIVERY",
    subtotal: 116000,
    deliveryCharge: 4000,
    totalAmount: 120000,
    items: [
      {
        id: "item_1",
        orderId: "ord_1042",
        productId: "prod_kaju_katli",
        productName: "Kaju Katli",
        productArtVariant: "barfi",
        quantity: 1,
        price: 68000,
        subtotal: 68000,
      },
      {
        id: "item_2",
        orderId: "ord_1042",
        productId: "prod_gulab_jamun",
        productName: "Gulab Jamun",
        productArtVariant: "ladoo",
        quantity: 1,
        price: 48000,
        subtotal: 48000,
      },
    ],
    createdAt: "2026-08-05T04:12:00.000Z",
    updatedAt: "2026-08-05T06:30:00.000Z",
    qrToken: "qrt_ord1042_9f3ka1",
    assignedAgent: { id: "agent_ramesh", name: "Ramesh Kumar" },
    deliveredAt: null,
  },
  {
    id: "ord_1043",
    customerName: "Deepak Nair",
    phone: "9871122334",
    address: "7 Canal Road, Salt Lake, Kolkata",
    orderType: "DELIVERY",
    paymentStatus: "PAID",
    orderStatus: "OUT_FOR_DELIVERY",
    subtotal: 68000,
    deliveryCharge: 0,
    totalAmount: 68000,
    items: [
      {
        id: "item_8",
        orderId: "ord_1043",
        productId: "prod_kaju_katli",
        productName: "Kaju Katli",
        productArtVariant: "barfi",
        quantity: 1,
        price: 68000,
        subtotal: 68000,
      },
    ],
    createdAt: "2026-08-05T05:00:00.000Z",
    updatedAt: "2026-08-05T06:10:00.000Z",
    qrToken: "qrt_ord1043_7bq2lz",
    assignedAgent: { id: "agent_ramesh", name: "Ramesh Kumar" },
    deliveredAt: null,
  },
  {
    id: "ord_1041",
    customerName: "Vikram Shetty",
    phone: "9123456780",
    address: null,
    orderType: "PICKUP",
    paymentStatus: "PAID",
    orderStatus: "PREPARING",
    subtotal: 54000,
    deliveryCharge: 0,
    totalAmount: 54000,
    items: [
      {
        id: "item_3",
        orderId: "ord_1041",
        productId: "prod_motichoor_ladoo",
        productName: "Motichoor Ladoo",
        productArtVariant: "ladoo",
        quantity: 1,
        price: 52000,
        subtotal: 52000,
      },
    ],
    createdAt: "2026-08-05T03:40:00.000Z",
    updatedAt: "2026-08-05T03:55:00.000Z",
    qrToken: "qrt_ord1041_2md9xp",
    assignedAgent: null,
    deliveredAt: null,
  },
  {
    id: "ord_1040",
    customerName: "Priya Menon",
    phone: "9988776655",
    address: "22 MG Road, Kochi",
    orderType: "DELIVERY",
    paymentStatus: "PENDING",
    orderStatus: "PENDING",
    subtotal: 44000,
    deliveryCharge: 4000,
    totalAmount: 48000,
    items: [
      {
        id: "item_4",
        orderId: "ord_1040",
        productId: "prod_rasgulla",
        productName: "Rasgulla",
        productArtVariant: "ladoo",
        quantity: 1,
        price: 44000,
        subtotal: 44000,
      },
    ],
    createdAt: "2026-08-05T02:05:00.000Z",
    updatedAt: "2026-08-05T02:05:00.000Z",
    qrToken: "qrt_ord1040_5wcz3f",
    assignedAgent: null,
    deliveredAt: null,
  },
  {
    id: "ord_1039",
    customerName: "Rahul Deshpande",
    phone: "9012345678",
    address: null,
    orderType: "PICKUP",
    paymentStatus: "PAID",
    orderStatus: "DELIVERED",
    subtotal: 42000,
    deliveryCharge: 0,
    totalAmount: 42000,
    items: [
      {
        id: "item_5",
        orderId: "ord_1039",
        productId: "prod_bhujia",
        productName: "Bikaneri Bhujia",
        productArtVariant: "namkeen",
        quantity: 1,
        price: 26000,
        subtotal: 26000,
      },
      {
        id: "item_6",
        orderId: "ord_1039",
        productId: "prod_samosa",
        productName: "Samosa (Pack of 6)",
        productArtVariant: "namkeen",
        quantity: 1,
        price: 18000,
        subtotal: 18000,
      },
    ],
    createdAt: "2026-08-04T11:20:00.000Z",
    updatedAt: "2026-08-04T12:45:00.000Z",
    qrToken: "qrt_ord1039_8ntv6h",
    assignedAgent: null,
    deliveredAt: "2026-08-04T12:45:00.000Z",
  },
  {
    id: "ord_1038",
    customerName: "Fatima Sheikh",
    phone: "9765432109",
    address: "9 Church Street, Pune",
    orderType: "DELIVERY",
    paymentStatus: "FAILED",
    orderStatus: "CANCELLED",
    subtotal: 32000,
    deliveryCharge: 4000,
    totalAmount: 36000,
    items: [
      {
        id: "item_7",
        orderId: "ord_1038",
        productId: "prod_jalebi",
        productName: "Jalebi",
        productArtVariant: "jalebi",
        quantity: 1,
        price: 32000,
        subtotal: 32000,
      },
    ],
    createdAt: "2026-08-04T09:00:00.000Z",
    updatedAt: "2026-08-04T09:10:00.000Z",
    qrToken: "qrt_ord1038_1rle4y",
    assignedAgent: null,
    deliveredAt: null,
  },
];

export const MOCK_DASHBOARD_STATS: DashboardStats = {
  todaysOrders: 3,
  pendingOrders: 1,
  totalRevenue: 300000,
  productCount: MOCK_PRODUCTS.length,
  dailySales: [
    { label: "Mon", amount: 182000 },
    { label: "Tue", amount: 154000 },
    { label: "Wed", amount: 221000 },
    { label: "Thu", amount: 169000 },
    { label: "Fri", amount: 248000 },
    { label: "Sat", amount: 312000 },
    { label: "Sun", amount: 300000 },
  ],
  weeklySales: [
    { label: "Wk 1", amount: 1180000 },
    { label: "Wk 2", amount: 1340000 },
    { label: "Wk 3", amount: 1225000 },
    { label: "Wk 4", amount: 1586000 },
  ],
  monthlySales: [
    { label: "May", amount: 4820000 },
    { label: "Jun", amount: 5210000 },
    { label: "Jul", amount: 5890000 },
    { label: "Aug", amount: 1586000 },
  ],
};

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export function getOrderById(id: string): Order | undefined {
  return MOCK_ORDERS.find((o) => o.id === id);
}

export function getAgentById(id: string): DeliveryAgent | undefined {
  return MOCK_AGENTS.find((a) => a.id === id);
}

/** Same aggregation logic as the backend's GET /api/admin/customers —
 *  see its route file for why this is done by reducing in JS (most-
 *  recent name) rather than a naive groupBy (alphabetically-last name). */
export function getMockCustomers(): CustomerSummary[] {
  const sorted = [...MOCK_ORDERS].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  const byPhone = new Map<string, CustomerSummary>();

  for (const order of sorted) {
    let entry = byPhone.get(order.phone);
    if (!entry) {
      entry = { phone: order.phone, name: order.customerName, orderCount: 0, totalSpent: 0, lastOrderAt: order.createdAt };
      byPhone.set(order.phone, entry);
    }
    entry.orderCount += 1;
    if (order.paymentStatus === "PAID") entry.totalSpent += order.totalAmount;
  }

  return [...byPhone.values()].sort((a, b) => (a.lastOrderAt < b.lastOrderAt ? 1 : -1));
}
