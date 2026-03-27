/**
 * Mensa API client – same base URL as original website.
 * Endpoints: /api/category, /api/foods, /api/orders, /api/events
 * Use NEXT_PUBLIC_API_URL to override. In development, defaults to http://localhost:8000/api.
 */
function getApiBase(): string {
  if (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (typeof process !== "undefined" && process.env?.NODE_ENV === "development") {
    return "http://localhost:8000/api";
  }
  return "https://mensa-api.onrender.com/api";
}
export const API_BASE = getApiBase();

export type Category = { id: string; name: string };

export type FoodImage = { url: string };

export type VariationOption = { name: string; additionalPrice: number };

export type Variation = {
  name: string;
  options: VariationOption[];
};

export type Food = {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  categoryId: string;
  categoryName?: string;
  imageUrls?: FoodImage[];
  variations?: Variation[];
  createdAt?: unknown;
};

export type ApiResponse<T> = {
  status: boolean;
  data: T;
  message?: string;
};

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${API_BASE}/category`);
  const json: ApiResponse<Category[]> = await res.json();
  if (!json.status || !json.data) throw new Error("Failed to fetch categories");
  return json.data;
}

export async function fetchFoodsByCategory(categoryId: string): Promise<Food[]> {
  const res = await fetch(`${API_BASE}/foods/getByCategoryId/${categoryId}`);
  const json: ApiResponse<Food[]> = await res.json();
  if (!json.status) throw new Error("Failed to fetch foods");
  return json.data ?? [];
}

export async function fetchFood(id: string): Promise<Food | null> {
  const res = await fetch(`${API_BASE}/foods/${id}`);
  const json: ApiResponse<Food> = await res.json();
  if (!json.status || !json.data) return null;
  return json.data;
}

export async function fetchAllFoods(): Promise<Food[]> {
  const res = await fetch(`${API_BASE}/foods`);
  const json: ApiResponse<Food[]> = await res.json();
  if (!json.status || !json.data) return [];
  return json.data;
}

export type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  basePrice: number;
  variations: { name: string; option: string; additionalPrice: number }[];
  imageUrl?: string | null;
  totalPrice?: number;
};

export type CreateOrderPayload = {
  items: OrderItem[];
  deliveryDate: string;
  status: string;
  paymentMethod: string;
  user_id: string;
  user_email: string | null;
  user_name: string;
  deliveryAddress: string;
  specialNotes?: string;
  user_mobile: string;
  subtotal: number;
  total: number;
  createdAt: string;
};

export async function createOrder(
  payload: CreateOrderPayload
): Promise<ApiResponse<unknown>> {
  const res = await fetch(`${API_BASE}/orders/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export type Order = {
  id: string;
  status: string;
  total: number;
  deliveryDate: string;
  specialNotes?: string;
  paymentMethod: string;
  items: OrderItem[];
  createdAt: { _seconds?: number } | string;
};

export async function fetchOrdersByUserId(
  userId: string
): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/orders/getByUserId/${userId}`);
  const json: ApiResponse<Order[]> = await res.json();
  if (!json.status || !json.data) return [];
  return json.data;
}

export type EventCategory = "birthday" | "hightea" | "anniversary" | "seasonal";

export type Event = {
  id: string;
  title: string;
  category: EventCategory;
  price: string;
  description: string;
  longDescription: string;
  image?: { url: string; public_id?: string } | null;
  createdAt?: string;
  updatedAt?: string;
};

export async function fetchEvents(): Promise<Event[]> {
  try {
    const res = await fetch(`${API_BASE}/events`);
    if (!res.ok) return [];
    const json = (await res.json()) as ApiResponse<Event[]>;
    if (!json?.status || !Array.isArray(json.data)) return [];
    return json.data;
  } catch {
    return [];
  }
}

export type GalleryImage = {
  id: string;
  title: string;
  description: string;
  image: { url: string; public_id?: string } | null;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export async function fetchGalleryImages(): Promise<GalleryImage[]> {
  try {
    const res = await fetch(`${API_BASE}/gallery?active=true`);
    if (!res.ok) return [];
    const json = (await res.json()) as ApiResponse<GalleryImage[]>;
    if (!json?.status || !Array.isArray(json.data)) return [];
    return json.data;
  } catch {
    return [];
  }
}
