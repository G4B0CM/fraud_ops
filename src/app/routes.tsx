import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { AlertDashboard } from "./components/AlertDashboard";
import { ImpactSimulator } from "./components/ImpactSimulator";
import { AdminDashboard } from "./components/AdminDashboard";
import { Login } from "./components/Login";
import { CreateAnalyst } from "./components/CreateAnalyst";
import { SystemAuditDashboard } from "./components/SystemAuditDashboard";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/auditoria",
    Component: SystemAuditDashboard,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: AlertDashboard },
      { path: "simulador", Component: ImpactSimulator },
      { path: "admin", Component: AdminDashboard },
      { path: "admin/nuevo", Component: CreateAnalyst },
    ],
  },
]);

