const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

async function request(path: string, opts: RequestInit = {}) {
  const token = localStorage.getItem("trf_admin_token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(opts.headers as Record<string, string> || {}),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error || "Request failed");
  }
  return res.json();
}

// ── Auth ──
export function adminLogin(email: string, password: string) {
  return request("/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

// ── Dashboard ──
export function getDashboard() {
  return request("/dashboard");
}

// ── Shipments ──
export function createShipment(data: Record<string, unknown>) {
  return request("/shipments", { method: "POST", body: JSON.stringify(data) });
}

export function getShipments(params?: string) {
  return request(`/shipments${params ? `?${params}` : ""}`);
}

export function getShipment(id: number) {
  return request(`/shipments/${id}`);
}

export function updateShipment(id: number, data: Record<string, unknown>) {
  return request(`/shipments/${id}`, { method: "PUT", body: JSON.stringify(data) });
}

export function deleteShipment(id: number) {
  return request(`/shipments/${id}`, { method: "DELETE" });
}

// ── Tracking ──
export function updateTracking(data: { shipment_id: number; status: string; location?: string; notes?: string }) {
  return request("/tracking/update", { method: "POST", body: JSON.stringify(data) });
}

export function getPublicTracking(containerNumber: string) {
  return request(`/tracking/${containerNumber}`);
}

// ── Audit Logs ──
export function getAuditLogs(params?: string) {
  return request(`/audit-logs${params ? `?${params}` : ""}`);
}
