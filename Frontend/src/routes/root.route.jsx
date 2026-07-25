import { createRootRoute, createRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import App from "../App.jsx";
import loginRoute from "./login.route.jsx";
import registerRoute from "./register.route.jsx";

import dashboardRoute from "./dashboard.route.jsx";
import customerMenuRoute from "./customerMenu.route.jsx";
import paymentStatusRoute from "./paymentStatus.route.jsx";

export const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: App,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  dashboardRoute,
  customerMenuRoute,
  paymentStatusRoute,
]);

export default routeTree;
