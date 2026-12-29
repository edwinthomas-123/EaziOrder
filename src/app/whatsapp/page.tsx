import { WhatsAppDashboard } from "@/components/WhatsAppDashboard";

const TEMPLATES = [
  {
    "id": "confirm",
    "title": "Order Confirmed & Prep Time",
    "trigger": "New Order",
    "enabled": true,
    "message": "Hi {customerName}! Your {shopName} order ({orderCode}) of ₹{amount} is confirmed. Ready in ~15 mins!"
  },
  {
    "id": "bundle",
    "title": "3-Pack Bundle Offer",
    "trigger": "Cart Follow-Up",
    "enabled": true,
    "message": "Hey {customerName}! Grab a 3-Pack bundle at {shopName} and save ₹417 + free delivery today."
  },
  {
    "id": "ready",
    "title": "Packed in EaziBox & Ready",
    "trigger": "Order Packed",
    "enabled": true,
    "message": "Your {shopName} EaziBox ({orderCode}) is hot, sealed & ready for pickup or delivery!"
  },
  {
    "id": "autoreply",
    "title": "Kitchen Auto-Reply",
    "trigger": "Inbound Message",
    "enabled": true,
    "message": "Welcome to {shopName}! Build your custom burger, ice cream cup or plate directly on our ordering link."
  }
];

export default function WhatsAppPage() {
  return (
    <WhatsAppDashboard
      appKey="eaziorder"
      appName="EaziOrder"
      defaultShopName="Crust & grill kitchen"
      defaultTemplates={TEMPLATES}
    />
  );
}
