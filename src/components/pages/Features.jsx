import {
  Boxes,
  ChartLine,
  FileText,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Boxes,
    title: "Inventory Management",
    description: "Track product stock levels and manage inventory efficiently.",
  },
  {
    icon: FileText,
    title: "Sales & Invoicing",
    description: "Generate invoices and manage sales transactions easily.",
  },
  {
    icon: ShoppingCart,
    title: "Purchase Management",
    description: "Manage suppliers and purchase orders in one place.",
  },
  {
    icon: Users,
    title: "Customer Management",
    description: "Store customer details and track purchase history.",
  },
  {
    icon: ChartLine,
    title: "Reports & Analytics",
    description: "Analyze sales, inventory, and business performance.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description: "Control access with secure user roles and permissions.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 from-[#f4fbfc] to-[#ffffff] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold text-[#2d4750]">
          Powerful ERP Features
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          Everything you need to manage your business in one platform.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="rounded-xl border border-[#d5e8eb] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e6f2f4]">
                  <Icon className="h-6 w-6 text-[#6A9DA6]" />
                </div>

                <h3 className="mb-2 text-xl font-semibold text-[#2d4750]">
                  {feature.title}
                </h3>

                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
