import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us an email and we will respond within 24 hours.",
      detail: "support@minierp.com",
    },
    {
      icon: MapPin,
      title: "Office Location",
      description: "Visit our office for business inquiries.",
      detail: "Kathmandu, Nepal",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Available Monday to Friday during office hours.",
      detail: "+977 9800000000",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team for quick help.",
      detail: "Start Chat",
    },
  ];

  return (
    <section id="contact" className="py-24  scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-4">Contact Us</h2>

        <p className="text-center text-gray-600 mb-14">
          Have questions about MiniERP? Our support team is here to help.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {contacts.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm  hover:shadow-md transition"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                  <Icon className="w-6 h-6 text-[#8BB5BC]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>

                {/* Description */}
                <p className="text-gray-600 mb-3 text-sm">{item.description}</p>

                {/* Detail */}
                <p className="font-medium text-gray-900">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
