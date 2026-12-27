import { redirect } from "next/navigation";

// Removed: the legacy /payment page contained a simulated credit-card form that
// never actually processed a payment. Checkout now handles payment locally with
// Cash on Delivery / bank-transfer options, so there is no fake card form to
// serve. Any old links to /payment are redirected to /checkout.
export default function LegacyPaymentRoute() {
  redirect("/checkout");
}
