import { Routes, Route, Link, Navigate } from "react-router-dom";
import Index from "./routes/index";
import About from "./routes/about";
import Products from "./routes/products";
import Tracking from "./routes/tracking";
import Contact from "./routes/contact";
import Login from "./routes/login";
import AdminLogin from "./routes/admin/AdminLogin";
import { AdminLayout } from "./components/AdminLayout";
import AdminDashboard from "./routes/admin/AdminDashboard";
import AdminShipments from "./routes/admin/AdminShipments";
import AdminTracking from "./routes/admin/AdminTracking";
import AdminAuditLogs from "./routes/admin/AdminAuditLogs";

function AdminGuard({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("trf_admin_token");
  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
        <Route index element={<AdminDashboard />} />
        <Route path="shipments" element={<AdminShipments />} />
        <Route path="tracking" element={<AdminTracking />} />
        <Route path="audit-logs" element={<AdminAuditLogs />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}