import { useEffect, useState } from "react";
import {
  getShipments, createShipment, updateShipment, deleteShipment,
} from "@/lib/api";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATUSES = [
  "Order Confirmed", "Processing", "Packed", "Container Loaded",
  "Port Departure", "In Transit", "Customs Clearance", "Delivered",
];

const CATEGORIES = [
  "Dairy Products", "Farm-Fresh Produce", "Cereals & Grains",
  "Cold-Pressed Oils", "Spices", "Dehydrated Harvest", "Animal Wellness",
];

const statusColors: Record<string, string> = {
  "Order Confirmed": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Processing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  Packed: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  "Container Loaded": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  "Port Departure": "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300",
  "In Transit": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  "Customs Clearance": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  Delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
};

interface Shipment {
  id: number;
  container_number: string;
  buyer_name: string;
  buyer_email: string | null;
  buyer_country: string | null;
  product_name: string;
  product_category: string;
  quantity: string;
  destination_port: string | null;
  origin_port: string;
  estimated_arrival: string | null;
  status: string;
  notes: string | null;
  created_at: string;
}

const emptyForm = {
  container_number: "", buyer_name: "", buyer_email: "", buyer_country: "",
  product_name: "", product_category: CATEGORIES[0], quantity: "",
  destination_port: "", origin_port: "Mundra Port, India", estimated_arrival: "", notes: "",
};

export default function AdminShipments() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const fetchShipments = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (search) params.set("search", search);
      if (statusFilter !== "all") params.set("status", statusFilter);
      const res = await getShipments(params.toString());
      setShipments(res.shipments);
      setTotal(res.total);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchShipments(); }, [page, search, statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setShowForm(true);
  };

  const openEdit = (s: Shipment) => {
    setEditingId(s.id);
    setForm({
      container_number: s.container_number,
      buyer_name: s.buyer_name,
      buyer_email: s.buyer_email || "",
      buyer_country: s.buyer_country || "",
      product_name: s.product_name,
      product_category: s.product_category,
      quantity: s.quantity,
      destination_port: s.destination_port || "",
      origin_port: s.origin_port,
      estimated_arrival: s.estimated_arrival?.split("T")[0] || "",
      notes: s.notes || "",
    });
    setFormError("");
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    try {
      const payload = {
        ...form,
        buyer_email: form.buyer_email || null,
        buyer_country: form.buyer_country || null,
        destination_port: form.destination_port || null,
        estimated_arrival: form.estimated_arrival || null,
        notes: form.notes || null,
      };
      if (editingId) {
        await updateShipment(editingId, payload);
      } else {
        await createShipment(payload);
      }
      setShowForm(false);
      fetchShipments();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteShipment(id);
      setConfirmDelete(null);
      fetchShipments();
    } catch {
      // ignore
    }
  };

  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">Shipments</h1>
          <p className="mt-1 text-sm text-muted-foreground">{total} shipment{total !== 1 ? "s" : ""} total</p>
        </div>
        <Button onClick={openCreate} size="sm">
          <Plus className="mr-1 h-4 w-4" /> New Shipment
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search container, buyer, product..."
            className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left text-xs uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-3">Container</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">Loading...</td></tr>
              ) : shipments.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">No shipments found</td></tr>
              ) : shipments.map((s) => (
                <tr key={s.id} className="border-b border-border/50 last:border-0 hover:bg-muted/20">
                  <td className="px-4 py-3 font-mono text-xs">{s.container_number}</td>
                  <td className="px-4 py-3">
                    {s.buyer_name}
                    {s.buyer_country && <div className="text-xs text-muted-foreground">{s.buyer_country}</div>}
                  </td>
                  <td className="px-4 py-3">{s.product_name}</td>
                  <td className="px-4 py-3">{s.quantity}</td>
                  <td className="px-4 py-3 text-xs">{s.destination_port || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[s.status] || "bg-muted text-muted-foreground"}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => openEdit(s)} className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => setConfirmDelete(s.id)} className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</Button>
          <span className="text-sm text-muted-foreground">Page {page} of {totalPages}</span>
          <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      )}

      {/* Create / Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-xl">
            <button onClick={() => setShowForm(false)} className="absolute right-4 top-4 rounded-md p-1 text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-display text-xl font-semibold">{editingId ? "Edit Shipment" : "New Shipment"}</h2>

            {formError && (
              <div className="mt-3 rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">{formError}</div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="font-medium">Container Number *</span>
                <input required value={form.container_number} onChange={(e) => setForm({ ...form, container_number: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40"
                  disabled={!!editingId} />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Buyer Name *</span>
                <input required value={form.buyer_name} onChange={(e) => setForm({ ...form, buyer_name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Buyer Email</span>
                <input type="email" value={form.buyer_email} onChange={(e) => setForm({ ...form, buyer_email: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Buyer Country</span>
                <input value={form.buyer_country} onChange={(e) => setForm({ ...form, buyer_country: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Product Name *</span>
                <input required value={form.product_name} onChange={(e) => setForm({ ...form, product_name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Product Category *</span>
                <select required value={form.product_category} onChange={(e) => setForm({ ...form, product_category: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="block text-sm">
                <span className="font-medium">Quantity *</span>
                <input required value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="e.g. 5 tons"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Destination Port</span>
                <input value={form.destination_port} onChange={(e) => setForm({ ...form, destination_port: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Origin Port</span>
                <input value={form.origin_port} onChange={(e) => setForm({ ...form, origin_port: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Estimated Arrival</span>
                <input type="date" value={form.estimated_arrival} onChange={(e) => setForm({ ...form, estimated_arrival: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm sm:col-span-2">
                <span className="font-medium">Notes</span>
                <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <div className="sm:col-span-2 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button type="submit">{editingId ? "Update" : "Create"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {confirmDelete !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl">
            <h3 className="font-display text-lg font-semibold">Delete Shipment?</h3>
            <p className="mt-2 text-sm text-muted-foreground">This action cannot be undone. All tracking data will be lost.</p>
            <div className="mt-4 flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setConfirmDelete(null)}>Cancel</Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(confirmDelete)}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
