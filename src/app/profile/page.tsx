"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/auth-context";
import { fetchOrdersByUserId, type Order } from "@/lib/api";
import { PageHero } from "@/components/layout/page-hero";

// Diamond icon component
function DiamondIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 9L12 22L22 9L12 2Z" />
      <path d="M2 9H22" />
      <path d="M12 2L8 9L12 22L16 9L12 2Z" />
    </svg>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"profile" | "orders">("profile");

  useEffect(() => {
    if (!user && !authLoading) {
      router.replace("/login?redirect=/profile");
      return;
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user?.uid) return;
    setOrdersLoading(true);
    fetchOrdersByUserId(user.uid)
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
  }, [user?.uid]);

  const handleLogout = async () => {
    const { success, error } = await logout();
    if (success) {
      toast.success("Logged out.");
      router.push("/");
    } else {
      toast.error(error ?? "Logout failed.");
    }
  };

  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-luxury-tan border-t-transparent" />
      </div>
    );
  }

  const memberSince = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    })
    : "—";

  return (
    <>
      <PageHero
        title="My Account"
        subtitle={`Welcome back, ${user?.displayName || "Guest"}`}
      />

      <section className="relative py-12 md:py-20 bg-luxury-neutral-warm overflow-hidden">
        {/* Luxury background effects */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(215,191,164,0.1),transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse,rgba(148,79,28,0.06),transparent_70%)]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-luxury-tan/10 overflow-hidden"
              >
                {/* Profile Card */}
                <div className="p-6 text-center border-b border-luxury-tan/10 bg-gradient-to-br from-luxury-tan/5 to-transparent">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 rounded-full border-2 border-luxury-tan/30" />
                    <Image
                      src={user?.photoURL ?? "/img/avatar.png"}
                      alt=""
                      width={80}
                      height={80}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-luxury-primary mt-4">
                    {user?.displayName || user?.email || "User"}
                  </h3>
                  <p className="text-luxury-neutral-muted text-sm mt-1">
                    Member since {memberSince}
                  </p>
                </div>

                {/* Nav */}
                <nav className="p-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "profile"
                        ? "bg-gradient-to-r from-luxury-tan/20 to-transparent text-luxury-tan border-l-2 border-luxury-tan"
                        : "text-luxury-primary/70 hover:bg-luxury-tan/5"
                      }`}
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === "orders"
                        ? "bg-gradient-to-r from-luxury-tan/20 to-transparent text-luxury-tan border-l-2 border-luxury-tan"
                        : "text-luxury-primary/70 hover:bg-luxury-tan/5"
                      }`}
                  >
                    My Orders
                  </button>
                  <div className="my-2 h-px bg-luxury-tan/10" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
                  >
                    Logout
                  </button>
                </nav>
              </motion.div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {activeTab === "profile" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-lg border border-luxury-tan/10 overflow-hidden"
                >
                  <div className="p-6 border-b border-luxury-tan/10 flex items-center gap-3">
                    <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                    <h2 className="font-display text-lg font-semibold text-luxury-primary">
                      Personal Information
                    </h2>
                  </div>
                  <div className="p-6 space-y-6">
                    <div>
                      <label className="block text-sm text-luxury-neutral-muted mb-1">Name</label>
                      <p className="text-luxury-primary font-medium">
                        {user?.displayName || user?.email || "—"}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm text-luxury-neutral-muted mb-1">Email</label>
                      <p className="text-luxury-primary font-medium">{user?.email ?? "—"}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-luxury-neutral-muted mb-1">Account Status</label>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-sm">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        Active
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "orders" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-lg border border-luxury-tan/10 overflow-hidden"
                >
                  <div className="p-6 border-b border-luxury-tan/10 flex items-center gap-3">
                    <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                    <h2 className="font-display text-lg font-semibold text-luxury-primary">
                      Order History
                    </h2>
                  </div>
                  <div className="p-6">
                    {ordersLoading ? (
                      <div className="flex justify-center py-12">
                        <div className="h-10 w-10 animate-spin rounded-full border-2 border-luxury-tan border-t-transparent" />
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-luxury-tan/10 mb-4">
                          <DiamondIcon className="w-6 h-6 text-luxury-tan/40" />
                        </div>
                        <p className="text-luxury-neutral-muted mb-6">You haven&apos;t placed any orders yet.</p>
                        <Link
                          href="/menu"
                          className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full overflow-hidden transition-all hover:scale-105"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                          <span className="relative z-10 text-luxury-primary font-semibold">Browse Menu</span>
                        </Link>
                      </div>
                    ) : (
                      <ul className="space-y-4">
                        {orders.map((order) => {
                          const created =
                            typeof order.createdAt === "object" &&
                              order.createdAt &&
                              "_seconds" in order
                              ? new Date((order.createdAt as { _seconds: number })._seconds * 1000)
                              : new Date(String(order.createdAt));
                          const delivery = new Date(order.deliveryDate);
                          const statusClass =
                            order.status === "completed"
                              ? "bg-green-500/10 text-green-600"
                              : order.status === "cancelled"
                                ? "bg-red-500/10 text-red-600"
                                : "bg-amber-500/10 text-amber-600";
                          return (
                            <li
                              key={order.id}
                              className="rounded-xl border border-luxury-tan/10 p-5 hover:border-luxury-tan/30 transition-colors"
                            >
                              <div className="flex flex-wrap justify-between gap-2 mb-3">
                                <span className="font-medium text-luxury-primary">
                                  Order #{order.id.slice(0, 8)}
                                </span>
                                <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusClass}`}>
                                  {order.status}
                                </span>
                              </div>
                              <div className="text-sm text-luxury-neutral-muted space-y-1">
                                <p>
                                  {created.toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </p>
                                <p>Delivery: {delivery.toLocaleDateString("en-US")}</p>
                                {order.specialNotes && <p className="italic">{order.specialNotes}</p>}
                              </div>
                              <div className="mt-4 flex justify-between items-center border-t border-luxury-tan/10 pt-4">
                                <span className="text-luxury-neutral-muted text-sm">
                                  {order.items?.length ?? 0} item(s)
                                </span>
                                <span className="font-bold bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent bg-clip-text text-transparent">
                                  LKR {order.total.toLocaleString()}
                                </span>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
