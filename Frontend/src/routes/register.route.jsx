import { createRoute } from "@tanstack/react-router";
import { Register } from "../pages/Register";
import { rootRoute } from "./root.route.jsx";

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: Register,
});

export default registerRoute ;