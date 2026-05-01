// src/app/admin/page.tsx
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice, orderStatusLabels, orderStatusColors } from "@/lib/utils";
import Link from "next/link";
import { Package, ShoppingCart, TrendingUp, DollarSign, ArrowRight } from "lucide-react";

export default async function AdminDashboard() {
  const session = await requireAdmin();
  if (!session) redirect("/admin/prijava");

  // Fetch stats
  const [productCount, orderCount, totalRevenue, recentOrders] =
    await Promise.all([
      prisma.product.count({ where: { active: true } }),
      prisma.order.count(),
      prisma.order.aggregate({
        where: { status: { in: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"] } },
        _sum: { totalAmount: true },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { items: { include: { product: true } } },
      }),
    ]);

  const revenue = totalRevenue._sum.totalAmount || 0;

  const stats = [
    {
      icon: Package,
      label: "Aktivni izdelki",
      value: productCount.toString(),
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: ShoppingCart,
      label: "Naročila skupaj",
      value: orderCount.toString(),
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      icon: DollarSign,
      label: "Skupni promet",
      value: formatPrice(revenue),
      color: "text-gold-dark",
      bg: "bg-amber-50",
    },
    {
      icon: TrendingUp,
      label: "Povprečno naročilo",
      value: orderCount > 0 ? formatPrice(revenue / orderCount) : "—",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl text-stone-800">Dashboard</h1>
        <p className="font-jost text-sm text-stone-500 mt-1">
          Pregled poslovanja Zlatarne Kristal
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {stats.map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-white border border-stone-200 p-6">
            <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-4`}>
              <Icon size={20} className={color} />
            </div>
            <p className="font-jost text-xs text-stone-400 uppercase tracking-wider mb-1">
              {label}
            </p>
            <p className="font-cormorant text-2xl text-stone-800">{value}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white border border-stone-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h2 className="font-jost font-medium text-stone-700">Zadnja naročila</h2>
          <Link
            href="/admin/narocila"
            className="font-jost text-xs text-gold hover:text-gold-dark flex items-center gap-1"
          >
            Vsa naročila <ArrowRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50">
              <tr>
                {["ID", "Stranka", "Znesek", "Status", "Datum"].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left font-jost text-xs text-stone-400 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center font-jost text-sm text-stone-400">
                    Ni naročil
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-stone-500">
                      #{order.id.slice(-8)}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-jost text-sm font-medium text-stone-700">
                        {order.customerName}
                      </p>
                      <p className="font-jost text-xs text-stone-400">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="px-6 py-4 font-jost text-sm font-medium text-stone-700">
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-jost text-xs px-2 py-1 rounded-full ${orderStatusColors[order.status]}`}>
                        {orderStatusLabels[order.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-jost text-xs text-stone-400">
                      {new Date(order.createdAt).toLocaleDateString("sl-SI")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
