"use client";
// src/components/admin/AdminSidebar.tsx
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  Plus,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Pregled" },
  { href: "/admin/produkti", icon: Package, label: "Izdelki" },
  { href: "/admin/narocila", icon: ShoppingCart, label: "Naročila" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    toast.success("Odjavljeni ste");
    router.push("/admin/prijava");
    router.refresh();
  };

  return (
    <aside className="w-60 bg-stone-900 min-h-screen flex flex-col sticky top-0">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-stone-800">
        <p className="font-cormorant text-xl text-white tracking-[0.2em]">
          ZLATARNA
        </p>
        <p className="font-jost text-[9px] text-gold tracking-widest uppercase mt-0.5">
          Admin Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 font-jost text-sm transition-all ${
                active
                  ? "bg-gold/20 text-gold border-l-2 border-gold"
                  : "text-stone-400 hover:text-white hover:bg-stone-800"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}

        <div className="pt-4 border-t border-stone-800 mt-4">
          <Link
            href="/admin/produkti/nov"
            className="flex items-center gap-3 px-4 py-3 font-jost text-sm text-stone-400 hover:text-white hover:bg-stone-800 transition-all"
          >
            <Plus size={16} />
            Nov Izdelek
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-4 py-3 font-jost text-sm text-stone-400 hover:text-white hover:bg-stone-800 transition-all"
          >
            <ExternalLink size={16} />
            Poglej trgovino
          </Link>
        </div>
      </nav>

      {/* Logout */}
      <div className="px-4 py-6 border-t border-stone-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full font-jost text-sm text-stone-400 hover:text-red-400 transition-colors"
        >
          <LogOut size={16} />
          Odjava
        </button>
      </div>
    </aside>
  );
}
