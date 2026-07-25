import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./root.route.jsx";
import CustomerMenu from "../pages/customer/CustomerMenu.jsx";

const customerMenuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/menu/$id",
  component: CustomerMenu,
});

export default customerMenuRoute;