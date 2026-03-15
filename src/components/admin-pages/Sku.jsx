import { Eye, Edit, Delete } from "lucide-react";
import { useNavigate } from "react-router-dom";

const productSummaryCards = [
  { label: "Total SKUs", value: "128" },
  { label: "Active SKUs", value: "110" },
  { label: "Inactive SKUs", value: "18" },
  { label: "Categories", value: "12" },
];

const productRows = [
  {
    id: "P001",
    name: "Wai Wai Noodles",
    sku: "SKU-NP-1001",
    category: "Packaged Foods",
    price: 30,
    supplier: "Chaudhary Distribution",
    status: "Active",
  },
  {
    id: "P002",
    name: "Digestive Biscuits",
    sku: "SKU-NP-1002",
    category: "Snacks",
    price: 50,
    supplier: "Kalimati Wholesale",
    status: "Active",
  },
  {
    id: "P003",
    name: "Dairy Milk Chocolate",
    sku: "SKU-NP-1003",
    category: "Snacks",
    price: 120,
    supplier: "New Road Traders",
    status: "Active",
  },
  {
    id: "P004",
    name: "Lays Chips",
    sku: "SKU-NP-1004",
    category: "Snacks",
    price: 100,
    supplier: "PepsiCo Nepal Distributor",
    status: "Active",
  },
  {
    id: "P005",
    name: "DDC Milk 1L",
    sku: "SKU-NP-1005",
    category: "Dairy",
    price: 110,
    supplier: "DDC Supplier",
    status: "Active",
  },
  {
    id: "P006",
    name: "Chiura 1kg",
    sku: "SKU-NP-1006",
    category: "Grains",
    price: 95,
    supplier: "Ason Food Mart",
    status: "Active",
  },
  {
    id: "P007",
    name: "Soybean Oil 1L",
    sku: "SKU-NP-1007",
    category: "Cooking",
    price: 320,
    supplier: "Maitighar Distributors",
    status: "Active",
  },
  {
    id: "P008",
    name: "Basmati Rice 5kg",
    sku: "SKU-NP-1008",
    category: "Grains",
    price: 820,
    supplier: "Bhaktapur Agro Supply",
    status: "Active",
  },
  {
    id: "P009",
    name: "Tea Dust 250g",
    sku: "SKU-NP-1009",
    category: "Beverages",
    price: 210,
    supplier: "Ilam Tea House",
    status: "Active",
  },
  {
    id: "P010",
    name: "Himalayan Salt 1kg",
    sku: "SKU-NP-1010",
    category: "Cooking",
    price: 35,
    supplier: "Salt Trading Corp",
    status: "Active",
  },
  {
    id: "P011",
    name: "Toor Dal 1kg",
    sku: "SKU-NP-1011",
    category: "Pulses",
    price: 185,
    supplier: "Birgunj Grocery Hub",
    status: "Active",
  },
];

export default function Sku() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">SKUs</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Manage sku catalog, pricing, and sku information.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
              >
                + Add Sku
              </button>

              <button
                type="button"
                className="rounded-md border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] transition-colors hover:bg-[#eef4f5]"
              >
                Export
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {productSummaryCards.map(({ label, value }) => (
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
              Product List
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-[#f3f8f9] text-xs uppercase tracking-wide text-[#6f8388]">
                <tr>
                  <th className="px-4 py-3 font-semibold sm:px-6">
                    Product Name
                  </th>
                  <th className="px-4 py-3 font-semibold sm:px-6">SKU</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Category</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Price</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Supplier</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Status</th>
                  <th className="px-4 py-3 font-semibold sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {productRows.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-4 py-3 font-medium sm:px-6 hover:cursor-pointer hover:text-[#58848e]">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-[#6f8388] sm:px-6">
                      {product.sku}
                    </td>
                    <td className="px-4 py-3 sm:px-6">{product.category}</td>
                    <td className="px-4 py-3 sm:px-6">
                      Rs {product.price.toLocaleString("en-NP")}
                    </td>
                    <td className="px-4 py-3 sm:px-6">{product.supplier}</td>
                    <td className="px-4 py-3 sm:px-6">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          product.status === "Active"
                            ? "bg-[#e9f8ef] text-[#1e8748]"
                            : "bg-[#fef1ee] text-[#b14632]"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6">
                      <div className="flex flex-wrap gap-4">
                        <button
                          type="button"
                          className=" text-[#3f5f66] transition-colors hover:text-[#6b878d] h-2 w-2"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="text-[#3f5f66] transition-colors hover:text-[#6b878d] h-2 w-2"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="text-[#b14632] transition-colors hover:text-[#a97269] h-2 w-2"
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
