const plans = [
  {
    name: "Free",
    price: "$0 / month",
    description: "Best for individuals exploring the ERP system.",
    features: [
      "Basic Inventory Management",
      "Sales Tracking",
      "Limited Reports",
      "1 User Account",
    ],
  },
  {
    name: "Standard",
    price: "$19 / month",
    description: "Perfect for small businesses managing daily operations.",
    features: [
      "Inventory Management",
      "Sales & Purchase Tracking",
      "Customer Management",
      "Reports & Analytics",
      "Up to 5 Users",
    ],
  },
  {
    name: "Premium",
    price: "$49 / month",
    description: "Complete ERP solution for growing companies.",
    features: [
      "All ERP Features",
      "Advanced Business Analytics",
      "Role-Based Access Control",
      "Unlimited Users",
      "Priority Support",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-26 bg-gray-50 scroll-mt-24 flex justify-center"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Simple Pricing Plans
        </h2>

        <p className="text-center text-gray-600 mb-14">
          Choose the plan that fits your business needs.
        </p>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold mb-6">{plan.price}</p>
              <p className="text-gray-500 ">{plan.description}</p>
              {/* Button */}
              <button className="w-full bg-[#6A9DA6] text-white py-2 mt-5 mb-5 rounded-lg hover:bg-[#578189] transition">
                Get Started
              </button>

              <div className=" border-t border-gray-300"></div>

              {/* Features */}
              <ul className="space-y-2 mb-6 mt-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-gray-600">
                    • {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
