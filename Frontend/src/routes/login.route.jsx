import { createRoute } from "@tanstack/react-router";
import { Login } from "../pages/Login";
import { rootRoute } from "./root.route.jsx";

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});

export default loginRoute;