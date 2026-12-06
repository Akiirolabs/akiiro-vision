import type { Metadata } from "next";
import PurchaseTracking from "../../components/PurchaseTracking";
import "../legal.css";

export const metadata: Metadata = {
  title: "Your checkout | Akiiro",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return <main className="legal-page">
    <PurchaseTracking />
    <nav className="legal-nav" aria-label="Checkout navigation"><a href="/">AKIIRO®</a><a href="/support">Support</a></nav>
    <header className="legal-header">
      <p className="legal-kicker">AKIIRO / YOUR CHECKOUT</p>
      <h1>Thank you for choosing Akiiro.</h1>
      <p>Check your email for Stripe’s payment confirmation and receipt.</p>
      <p>Questions about your order? <a href="mailto:support@akiiro.com">Contact support@akiiro.com</a>.</p>
      <p><a href="/">Return to Akiiro ↗</a></p>
    </header>
  </main>;
}
