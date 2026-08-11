import AppShell, { type NavigationItem } from "./AppShell";

const navigation: NavigationItem[] = [
  { label: "Dashboard", to: "/company/dashboard", icon: "dashboard" },
  { label: "My Internships", to: "/company/internships", icon: "briefcase" },
  { label: "Create Internship", to: "/company/internships/new", icon: "plus" },
  { label: "Company Profile", to: "/company/profile", icon: "building" },
];

function CompanyLayout() {
  return <AppShell navigation={navigation} roleLabel="Company workspace" />;
}

export default CompanyLayout;
