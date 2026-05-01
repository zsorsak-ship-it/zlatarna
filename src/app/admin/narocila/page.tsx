// src/app/admin/narocila/page.tsx
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice, orderStatusLabels, orderStatusColors } from "@/lib/utils";
import OrderStatusUpdater from "@/components/admin/OrderStatusUpdater";

export default async function AdminOrdersPage() {
  const session = await requireAdmin();
  if (!session) redirect("/admin/prijava");

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl text-stone-800">Naročila</h1>
        <p className="font-jost text-sm text-stone-500 mt-1">
          {orders.length} naročil skupaj
        </p>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-white border border-stone-200 p-12 text-center">
            <p className="font-cormorant text-2xl text-stone-400">
              Ni naročil
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="bg-white border border-stone-200 overflow-hidden">
              {/* Order header */}
              <div className="flex flex-wrap items-start justify-between gap-4 px-6 py-4 border-b border-stone-100 bg-stone-50">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <p className="font-mono text-sm text-stone-500">
                      #{order.id.slice(-12)}
                    </p>
                    <span className={`font-jost text-xs px-2 py-0.5 rounded-full ${orderStatusColors[order.status]}`}>
                      {orderStatusLabels[order.status]}
                    </span>
                  </div>
                  <p className="font-jost text-xs text-stone-400">
                    {new Date(order.createdAt).toLocaleString("sl-SI")}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-cormorant text-xl text-stone-800">
                      {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                  <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
                </div>
              </div>

              {/* Customer + items */}
              <div className="px-6 py-4 grid md:grid-cols-2 gap-6">
                {/* Customer info */}
                <div>
                  <p className="font-jost text-xs text-stone-400 uppercase tracking-wider mb-2">
                    Stranka
                  </p>
                  <p className="font-jost text-sm font-medium text-stone-700">
                    {order.customerName}
                  </p>
                  <p className="font-jost text-sm text-stone-500">{order.customerEmail}</p>
                  {order.customerPhone && (
                    <p className="font-jost text-sm text-stone-500">{order.customerPhone}</p>
                  )}
                  <div className="mt-2 font-jost text-xs text-stone-400">
                    <p>{order.addressLine1}</p>
                    {order.addressLine2 && <p>{order.addressLine2}</p>}
                    <p>{order.postalCode} {order.city}, {order.country}</p>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <p className="font-jost text-xs text-stone-400 uppercase tracking-wider mb-2">
                    Naročeni izdelki
                  </p>
                  <ul className="space-y-1">
                    {order.items.map((item) => (
                      <li key={item.id} className="flex justify-between font-jost text-sm text-stone-600">
                        <span>
                          {item.quantity}× {item.product?.name || "Izbrisan izdelek"}
                        </span>
                        <span>{formatPrice(item.price * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
