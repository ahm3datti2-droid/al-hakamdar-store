import AdminShell from "./AdminShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}

export async function generateMetadata() {
  return { title: "لوحة التحكم | الحكمدار ستور", robots: { index: false, follow: false } };
}
