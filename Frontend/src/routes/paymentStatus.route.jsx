import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./root.route.jsx";
import PaymentStatus from "../pages/customer/PaymentStatus.jsx";

const paymentStatusRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment/callback",
  component: PaymentStatus,
  validateSearch: (search) => {
    // Accept any string for orderId and status
    return {
      orderId: typeof search.orderId === "string" ? search.orderId : undefined,
      status: typeof search.status === "string" ? search.status : undefined,
    };
  },
});

export default paymentStatusRoute;
