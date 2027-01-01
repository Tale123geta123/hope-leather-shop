import { useEffect, useMemo, useState } from "react";
import {
  BarChart3, ClipboardList, LayoutDashboard, Package, ShoppingBag, Users, Wallet, ArrowLeft, RefreshCcw,
} from "lucide-react";
import { PRODUCTS, formatETB, loadOrders, ORDERS_KEY, type OrderRecord } from "./Home";

const DEMO_ORDERS: OrderRecord[] = [
  { id: "HOPE-DEMO1", date: "2026-12-28T10:20:00", customer: "Meron T.", contact: "0911 000 001", city: "Addis Ababa", payment: "Telebirr", items: [{ productId: "classic-tote", name: "The Classic Tote", price: 8500, qty: 1 }], total: 8500, status: "Completed" },
  { id: "HOPE-DEMO2", date: "2026-12-29T15:05:00", customer: "Selam A.", contact: "0911 000 002", city: "Addis Ababa", payment: "Bank transfer", items: [{ productId: "daily-crossbody", name: "The Daily Crossbody", price: 5500, qty: 2 }], total: 11000, status: "Processing" },
  { id: "HOPE-DEMO3", date: "2026-12-30T09:40:00", customer: "Hanna G.", contact: "0911 000 003", city: "Hawassa", payment: "Telebirr", items: [{ productId: "evening-clutch", name: "The Evening Clutch", price: 4500, qty: 1 }], total: 4500, status: "New" },
  { id: "HOPE-DEMO4", date: "2026-12-31T16:15:00", customer: "Bethlehem K.", contact: "0911 000 004", city: "Adama", payment: "Telebirr", items: [{ productId: "classic-tote", name: "The Classic Tote", price: 8500, qty: 1 }, { productId: "evening-clutch", name: "The Evening Clutch", price: 4500, qty: 1 }], total: 13000, status: "Completed" },
  { id: "HOPE-DEMO5", date: "2027-01-01T08:30:00", customer: "Yodit M.", contact: "0911 000 005", city: "Addis Ababa", payment: "Bank transfer", items: [{ productId: "daily-crossbody", name: "The Daily Crossbody", price: 5500, qty: 1 }], total: 5500, status: "New" },
];

const STATUSES = ["New", "Processing", "Completed", "Cancelled"];

export default function Admin() {
  const [realOrders, setRealOrders] = useState<OrderRecord[]>([]);
  const [useDemo, setUseDemo] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");

  const refresh = () => setRealOrders(loadOrders());
  useEffect(() => { refresh(); }, []);

  const orders = useMemo(() => {
    const base = [...realOrders, ...(useDemo ? DEMO_ORDERS : [])];
    return base.sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [realOrders, useDemo]);

  const revenue = orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const customers = new Set(orders.map(o => o.contact || o.customer)).size;
  const sold = orders.reduce((s, o) => s + o.items.reduce((n, i) => n + i.qty, 0), 0);
  const filtered = statusFilter === "All" ? orders : orders.filter(o => o.status === statusFilter);

  const productSales = PRODUCTS.map(p => {
    const qty = orders.flatMap(o => o.items).filter(i => i.productId === p.id).reduce((s, i) => s + i.qty, 0);
    return { ...p, qty, revenue: qty * p.price };
  });
  const maxRevenue = Math.max(1, ...productSales.map(p => p.revenue));

  const setStatus = (id: string, status: string) => {
    setRealOrders(prev => {
      const updated = prev.map(o => o.id === id ? { ...o, status } : o);
      try { localStorage.setItem(ORDERS_KEY, JSON.stringify(updated)); } catch {}
      return updated;
    });
  };

  const cards = [
    { icon: ClipboardList, label: "Total Orders", value: String(orders.length), sub: `${realOrders.length} from this browser` },
    { icon: Wallet, label: "Revenue (ETB)", value: formatETB(revenue), sub: "Excluding cancelled" },
    { icon: Users, label: "Customers", value: String(customers), sub: "Unique phone / email" },
    { icon: ShoppingBag, label: "Items Sold", value: String(sold), sub: `${PRODUCTS.length} products` },
  ];

  return (
    <div className="min-h-screen bg-cream font-body text-charcoal">
      <header className="sticky top-0 z-40 border-b border-leather/15 bg-cream/95 backdrop-blur">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-leather text-cream"><LayoutDashboard className="h-5 w-5" /></span>
            <div><p className="font-display text-lg font-bold leading-none">HOPE Admin</p><p className="text-xs text-charcoal/60">Dashboard — Demo</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setUseDemo(d => !d)} className={`rounded-full px-4 py-2 text-sm font-semibold ${useDemo ? "bg-leather text-cream" : "border border-leather/40 text-leather"}`}>{useDemo ? "Demo data: ON" : "Demo data: OFF"}</button>
            <button onClick={refresh} aria-label="Refresh orders" className="rounded-full border border-leather/40 p-2.5 text-leather hover:bg-leather hover:text-cream"><RefreshCcw className="h-4 w-4" /></button>
            <a href="/" className="inline-flex items-center gap-2 rounded-full bg-leather px-4 py-2.5 text-sm font-semibold text-cream hover:bg-leather-dark"><ArrowLeft className="h-4 w-4" /> Shop</a>
          </div>
        </div>
      </header>

      <main className="container py-10">
        <div className="rounded-2xl border border-leather/25 bg-white/70 p-4 text-sm text-charcoal/75">
          <strong className="text-leather">Portfolio demo:</strong> Orders placed in the shop on <em>this browser</em> appear here automatically (saved in localStorage). Sample demo orders are shown so the dashboard is not empty — turn “Demo data” off to see only real orders from this browser. A production version would store orders in a database with admin login.
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(c => (
            <div key={c.label} className="rounded-3xl border border-leather/15 bg-white p-6 shadow-[0_10px_30px_rgba(92,58,33,0.08)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-leather/10 text-leather"><c.icon className="h-5 w-5" /></span>
              <p className="mt-4 text-sm font-semibold text-charcoal/60">{c.label}</p>
              <p className="mt-1 font-display text-3xl font-bold">{c.value}</p>
              <p className="mt-1 text-xs text-charcoal/55">{c.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <section className="rounded-3xl border border-leather/15 bg-white p-6 shadow-[0_10px_30px_rgba(92,58,33,0.08)] lg:col-span-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><BarChart3 className="h-5 w-5 text-leather" /> Sales by Product</h2>
            <div className="mt-5 space-y-5">
              {productSales.map(p => (
                <div key={p.id}>
                  <div className="flex justify-between text-sm"><span className="font-medium">{p.name}</span><span className="text-charcoal/65">{p.qty} sold · {formatETB(p.revenue)}</span></div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-leather/10"><div className="h-full rounded-full bg-leather" style={{ width: `${Math.round((p.revenue / maxRevenue) * 100)}%` }} /></div>
                </div>
              ))}
            </div>
            <h3 className="mt-8 flex items-center gap-2 font-display text-xl font-semibold"><Package className="h-5 w-5 text-leather" /> Products</h3>
            <ul className="mt-4 divide-y divide-leather/10">
              {PRODUCTS.map(p => (
                <li key={p.id} className="flex items-center gap-3 py-3">
                  <img src={p.image} alt={p.alt} className="h-11 w-11 rounded-lg object-cover" />
                  <div className="flex-1"><p className="font-medium leading-tight">{p.name}</p><p className="text-xs text-charcoal/60">{p.tagline}</p></div>
                  <strong className="text-leather">{formatETB(p.price)}</strong>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-leather/15 bg-white p-6 shadow-[0_10px_30px_rgba(92,58,33,0.08)] lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">Orders & Customers</h2>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="h-10 rounded-full border border-leather/30 bg-white px-3 text-sm" aria-label="Filter by status">
                <option>All</option>{STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            {filtered.length === 0 ? (
              <p className="mt-8 text-center text-charcoal/65">No orders yet. Place an order in the shop — it will appear here.</p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead><tr className="border-b border-leather/15 text-xs uppercase tracking-wide text-charcoal/55">
                    <th className="py-3 pr-3">Order</th><th className="pr-3">Customer</th><th className="pr-3">City</th><th className="pr-3">Items</th><th className="pr-3">Total</th><th>Status</th>
                  </tr></thead>
                  <tbody>
                    {filtered.map(o => (
                      <tr key={o.id} className="border-b border-leather/10 align-top">
                        <td className="py-3 pr-3"><strong>{o.id}</strong><br /><span className="text-xs text-charcoal/55">{new Date(o.date).toLocaleDateString("en-GB")}</span></td>
                        <td className="pr-3">{o.customer}<br /><span className="text-xs text-charcoal/55">{o.contact} · {o.payment}</span></td>
                        <td className="pr-3">{o.city}</td>
                        <td className="pr-3">{o.items.map(i => `${i.name} ×${i.qty}`).join(", ")}</td>
                        <td className="pr-3 font-semibold text-leather">{formatETB(o.total)}</td>
                        <td>{o.id.startsWith("HOPE-DEMO") ? <span className="rounded-full bg-cream-deep px-3 py-1 text-xs font-semibold">{o.status}</span> :
                          <select value={o.status} onChange={e => setStatus(o.id, e.target.value)} className="rounded-full border border-leather/30 px-2 py-1 text-xs" aria-label={`Status for ${o.id}`}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
        <p className="mt-8 text-center text-xs text-charcoal/50">HOPE Leather — Admin Dashboard demo · Built by Talegeta Asfaw · Portfolio showcase</p>
      </main>
    </div>
  );
}
