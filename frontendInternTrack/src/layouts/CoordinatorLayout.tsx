import AppShell, { type NavigationItem } from "./AppShell";

const navigation: NavigationItem[] = [
  { label: "Dashboard", to: "/coordinator/dashboard", icon: "dashboard" },
  { label: "Students", to: "/coordinator/students", icon: "graduation" },
  { label: "Companies", to: "/coordinator/companies", icon: "building" },
  { label: "Pending Placements", to: "/coordinator/placements", icon: "clipboard" },
];

function CoordinatorLayout() {
  return <AppShell navigation={navigation} roleLabel="Coordinator workspace" />;
}

export default CoordinatorLayout;
