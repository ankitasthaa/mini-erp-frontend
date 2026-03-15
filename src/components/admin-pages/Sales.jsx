import { Delete, Edit, Eye } from "lucide-react";

const salesSummaryCards = [
  { label: "Total Sales Today", value: "Rs 1,25,000" },
  { label: "Total Orders", value: "56" },
  { label: "Pending Orders", value: "8" },
  { label: "Completed Orders", value: "48" },
  { label: "Average Order Value", value: "Rs 2,230" },
  { label: "Monthly Revenue", value: "Rs 9,80,000" },
];

const salesRows = [
  {
    orderId: "S1021",
    customer: "Sita Sharma",
    date: "12 Mar",
    items: 2,
    totalAmount: 1250,
    paymentMethod: "Card",
    status: "Completed",
  },
  {
    orderId: "S1022",
    customer: "Ramesh Thapa",
    date: "12 Mar",
    items: 1,
    totalAmount: 80,
    paymentMethod: "Cash",
    status: "Pending",
  },
  {
    orderId: "S1023",
    customer: "Anita Rai",
    date: "11 Mar",
    items: 3,
    totalAmount: 210,
    paymentMethod: "Online",
    status: "Completed",
  },
  {
    orderId: "S1024",
    customer: "Prakash Gurung",
    date: "11 Mar",
    items: 4,
    totalAmount: 920,
    paymentMethod: "Cash",
    status: "Cancelled",
  },
  {
    orderId: "S1025",
    customer: "Maya Karki",
    date: "10 Mar",
    items: 2,
    totalAmount: 540,
    paymentMethod: "Online",
    status: "Completed",
  },
  {
    orderId: "S1026",
    customer: "Kiran Adhikari",
    date: "10 Mar",
    items: 1,
    totalAmount: 120,
    paymentMethod: "Card",
    status: "Pending",
  },

  {
    orderId: "S1030",
    customer: "Pooja Khadka",
    date: "09 Mar",
    items: 6,
    totalAmount: 2450,
    paymentMethod: "Cash",
    status: "Completed",
  },
  {
    orderId: "S1031",
    customer: "Sagar Neupane",
    date: "08 Mar",
    items: 2,
    totalAmount: 390,
    paymentMethod: "Online",
    status: "Cancelled",
  },
  {
    orderId: "S1032",
    customer: "Asmita Tiwari",
    date: "08 Mar",
    items: 4,
    totalAmount: 1290,
    paymentMethod: "Card",
    status: "Completed",
  },
  {
    orderId: "S1033",
    customer: "Rojan Lamichhane",
    date: "08 Mar",
    items: 1,
    totalAmount: 95,
    paymentMethod: "Cash",
    status: "Pending",
  },
  {
    orderId: "S1034",
    customer: "Kabita Oli",
    date: "07 Mar",
    items: 3,
    totalAmount: 870,
    paymentMethod: "Online",
    status: "Completed",
  },

  {
    orderId: "S1036",
    customer: "Prerana KC",
    date: "07 Mar",
    items: 5,
    totalAmount: 1730,
    paymentMethod: "Cash",
    status: "Pending",
  },
];

export default function Sales() {
  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className=" p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Sales</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Track orders, manage sales transactions, and monitor revenue.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
              >
                + New Sale
              </button>
              <button
                type="button"
                className="rounded-md border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] transition-colors hover:bg-[#eef4f5]"
              >
                Export Sales
              </button>
              <button
                type="button"
                className="rounded-md border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] transition-colors hover:bg-[#eef4f5]"
              >
                Date Filter
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {salesSummaryCards.map(({ label, value }) => (
            <article
              key={label}
              className="rounded-xl border border-[#d8e1e4] bg-white p-4 shadow-sm"
            >
              <p className="text-sm font-medium text-[#6f8388]">{label}</p>
              <p className="mt-2 text-2xl font-bold text-[#2b4950]">{value}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-[#d8e1e4] bg-white shadow-sm">
          <div className="border-b border-[#e2ebee] px-4 py-3 sm:px-6">
            <h2 className="text-lg font-semibold text-[#3f5f66]">
              Sales Orders
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-[#f3f8f9] text-xs uppercase tracking-wide text-[#6f8388]">
                <tr>
                  <th className="px-4 py-3 font-semibold sm:px-6">Order ID</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Customer</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Date</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Items</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">
                    Total Amount
                  </th>
                  <th className="px-4 py-3 font-semibold sm:px-6">
                    Payment Method
                  </th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Status</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {salesRows.map((sale) => (
                  <tr
                    key={sale.orderId}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-4 py-3 font-medium sm:px-6">
                      {sale.orderId}
                    </td>
                    <td className="px-4 py-3 sm:px-6">{sale.customer}</td>
                    <td className="px-4 py-3 sm:px-6">{sale.date}</td>
                    <td className="px-4 py-3 sm:px-6">{sale.items}</td>
                    <td className="px-4 py-3 sm:px-6">
                      Rs {sale.totalAmount.toLocaleString("en-NP")}
                    </td>
                    <td className="px-4 py-3 sm:px-6">{sale.paymentMethod}</td>
                    <td className="px-4 py-3 sm:px-6">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          sale.status === "Completed"
                            ? "bg-[#e9f8ef] text-[#1e8748]"
                            : sale.status === "Pending"
                            ? "bg-[#fff8e8] text-[#9a6a00]"
                            : "bg-[#fef1ee] text-[#b14632]"
                        }`}
                      >
                        {sale.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6">
                      <div className="flex flex-wrap gap-4">
                        <button
                          type="button"
                          className="h-2 w-2 text-[#3f5f66] transition-colors hover:text-[#6b878d]"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="h-2 w-2 text-[#3f5f66] transition-colors hover:text-[#6b878d]"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="h-2 w-2 text-[#b14632] transition-colors hover:text-[#a97269]"
                        >
                          <Delete className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
