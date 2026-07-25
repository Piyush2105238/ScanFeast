import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./root.route.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import { checkAuth } from "../utils/Auth.jsx";

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
  beforeLoad: checkAuth,
});

export default dashboardRoute;
