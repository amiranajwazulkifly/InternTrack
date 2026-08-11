import AppShell, { type NavigationItem } from "./AppShell";

const navigation: NavigationItem[] = [
  { label: "Dashboard", to: "/student/dashboard", icon: "dashboard" },
  { label: "Browse Internships", to: "/student/internships", icon: "briefcase" },
  { label: "My Applications", to: "/student/applications", icon: "file" },
  { label: "My Placement", to: "/student/placement", icon: "award" },
  { label: "Profile", to: "/student/profile", icon: "user" },
];

function StudentLayout() {
  return <AppShell navigation={navigation} roleLabel="Student workspace" />;
}

export default StudentLayout;
