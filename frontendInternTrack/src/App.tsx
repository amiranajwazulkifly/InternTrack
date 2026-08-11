import { Navigate, Route, Routes } from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import StudentDashboardPage from "./pages/student/StudentDashboardPage";
import InternshipsPage from "./pages/student/InternshipsPage";
import ApplicationsPage from "./pages/student/ApplicationsPage";
import PlacementPage from "./pages/student/PlacementPage";
import StudentProfilePage from "./pages/student/StudentProfilePage";
import InternshipDetailsPage from "./pages/student/InternshipDetailsPage";

import CompanyDashboardPage from "./pages/company/CompanyDashboardPage";
import CompanyInternshipsPage from "./pages/company/CompanyInternshipsPage";
import CompanyInternshipFormPage from "./pages/company/CompanyInternshipFormPage";
import CompanyApplicantsPage from "./pages/company/CompanyApplicantsPage";
import CompanyProfilePage from "./pages/company/CompanyProfilePage";

import CoordinatorDashboardPage from "./pages/coordinator/CoordinatorDashboardPage";
import PlacementsPage from "./pages/coordinator/PlacementsPage";
import CoordinatorStudentsPage from "./pages/coordinator/CoordinatorStudentsPage";
import CoordinatorStudentDetailsPage from "./pages/coordinator/CoordinatorStudentDetailsPage";
import CoordinatorCompaniesPage from "./pages/coordinator/CoordinatorCompaniesPage";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminStudentsPage from "./pages/admin/AdminStudentsPage";
import AdminCompaniesPage from "./pages/admin/AdminCompaniesPage";
import AdminCoordinatorsPage from "./pages/admin/AdminCoordinatorsPage";

import UnauthorizedPage from "./pages/UnauthorizedPage";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

import StudentLayout from "./layouts/StudentLayout";
import CompanyLayout from "./layouts/CompanyLayout";
import CoordinatorLayout from "./layouts/CoordinatorLayout";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterPage />} />

      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>
        {/* Student */}

        <Route element={<RoleRoute allowedRoles={["student"]} />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route path="dashboard" element={<StudentDashboardPage />} />

            <Route path="internships" element={<InternshipsPage />} />

            <Route path="internships/:id" element={<InternshipDetailsPage />} />

            <Route path="applications" element={<ApplicationsPage />} />

            <Route path="placement" element={<PlacementPage />} />

            <Route path="profile" element={<StudentProfilePage />} />
          </Route>
        </Route>

        {/* Company */}

        <Route element={<RoleRoute allowedRoles={["company"]} />}>
          <Route path="/company" element={<CompanyLayout />}>
            <Route path="dashboard" element={<CompanyDashboardPage />} />

            <Route path="internships" element={<CompanyInternshipsPage />} />

            <Route
              path="internships/new"
              element={<CompanyInternshipFormPage />}
            />

            <Route
              path="internships/:id/edit"
              element={<CompanyInternshipFormPage />}
            />

            <Route
              path="internships/:id/applications"
              element={<CompanyApplicantsPage />}
            />

            <Route path="profile" element={<CompanyProfilePage />} />
          </Route>
        </Route>

        {/* Coordinator */}

        <Route element={<RoleRoute allowedRoles={["coordinator"]} />}>
          <Route path="/coordinator" element={<CoordinatorLayout />}>
            <Route path="dashboard" element={<CoordinatorDashboardPage />} />

            <Route path="placements" element={<PlacementsPage />} />

            <Route path="students" element={<CoordinatorStudentsPage />} />

            <Route path="students/:studentId" element={<CoordinatorStudentDetailsPage />} />

            <Route path="companies" element={<CoordinatorCompaniesPage />} />
          </Route>
        </Route>

        {/* Admin */}

        <Route element={<RoleRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboardPage />} />

            <Route path="users" element={<AdminUsersPage />} />

            <Route path="students" element={<AdminStudentsPage />} />

            <Route path="companies" element={<AdminCompaniesPage />} />

            <Route path="coordinators" element={<AdminCoordinatorsPage />} />
          </Route>
        </Route>
      </Route>

      {/* Redirects */}

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
