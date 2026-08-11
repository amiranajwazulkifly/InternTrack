import AppShell, { type NavigationItem } from "./AppShell";

const navigation: NavigationItem[] = [
  { label: "Dashboard", to: "/admin/dashboard", icon: "dashboard" },
  { label: "Users", to: "/admin/users", icon: "users" },
  { label: "Students", to: "/admin/students", icon: "graduation" },
  { label: "Companies", to: "/admin/companies", icon: "building" },
  { label: "Coordinators", to: "/admin/coordinators", icon: "clipboard" },
];

function AdminLayout() {
  return <AppShell navigation={navigation} roleLabel="Admin workspace" />;
}

export default AdminLayout;
