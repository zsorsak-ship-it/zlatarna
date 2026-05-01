"use client";
// src/app/admin/prijava/page.tsx
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, Loader2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Napačni podatki");
      }

      toast.success("Dobrodošli!");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Napaka pri prijavi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle at 30% 50%, #c9a96e 0%, transparent 60%)"
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <p className="font-cormorant text-3xl text-white tracking-[0.2em] font-light">
            ZLATARNA
          </p>
          <p className="text-[9px] tracking-[0.35em] text-gold font-jost uppercase mt-0.5">
            ADMIN PANEL
          </p>
        </div>

        {/* Form */}
        <div className="bg-stone-800 border border-stone-700 p-8">
          <h1 className="font-cormorant text-2xl text-white mb-8 text-center">
            Prijava
          </h1>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="font-jost text-xs text-stone-400 uppercase tracking-widest block mb-2">
                E-pošta
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zlatarna.si"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-stone-700 border border-stone-600 text-white placeholder:text-stone-500 focus:outline-none focus:border-gold font-jost text-sm"
                />
              </div>
            </div>

            <div>
              <label className="font-jost text-xs text-stone-400 uppercase tracking-widest block mb-2">
                Geslo
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-3 bg-stone-700 border border-stone-600 text-white placeholder:text-stone-500 focus:outline-none focus:border-gold font-jost text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gold hover:bg-gold-dark text-white font-jost text-xs tracking-[0.3em] uppercase transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Prijavljam...
                </>
              ) : (
                "Prijava"
              )}
            </button>
          </form>

          <p className="font-jost text-xs text-stone-500 text-center mt-6">
            Privzeto: admin@zlatarna.si / admin123
          </p>
        </div>

        <p className="text-center font-jost text-xs text-stone-600 mt-6">
          © 2024 Zlatarna Kristal
        </p>
      </motion.div>
    </div>
  );
}
