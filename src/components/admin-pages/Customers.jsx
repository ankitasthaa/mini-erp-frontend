import { Delete, Edit, Eye } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { endpoints } from "../../constants/endpoints";

const toCustomerArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

const normalizeCustomerRows = (payload) => {
  const items = toCustomerArray(payload);

  return items.map((item, index) => {
    const rawId = item?.id ?? item?.customerId ?? index + 1;
    const firstName = String(item?.firstName ?? "").trim();
    const lastName = String(item?.lastName ?? "").trim();
    const nameFromParts = `${firstName} ${lastName}`.trim();
    const rawName =
      item?.name ??
      item?.fullName ??
      item?.customerName ??
      (nameFromParts || null) ??
      "N/A";
    const rawEmail = item?.email ?? item?.emailAddress ?? "N/A";
    const rawPhone = item?.phone ?? item?.phoneNumber ?? "N/A";
    const rawAddress = item?.address ?? item?.location ?? "N/A";
    const rawStatus = item?.status ?? item?.isActive ?? "Active";

    return {
      id: String(rawId),
      name: String(rawName),
      email: String(rawEmail),
      phone: String(rawPhone),
      address: String(rawAddress),
      status:
        typeof rawStatus === "boolean"
          ? rawStatus
            ? "Active"
            : "Inactive"
          : String(rawStatus),
    };
  });
};

const isActiveStatus = (status) => {
  const normalizedStatus = String(status ?? "")
    .trim()
    .toLowerCase();
  return ["active", "available", "enabled", "true"].includes(normalizedStatus);
};

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [isLoadingCustomers, setIsLoadingCustomers] = useState(false);
  const [customersError, setCustomersError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isCreateFormVisible, setIsCreateFormVisible] = useState(false);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    status: "Active",
  });

  const loadCustomers = async () => {
    setIsLoadingCustomers(true);
    setCustomersError("");

    try {
      const response = await fetch(endpoints.GetCustomers, {
        method: "GET",
        credentials: "include",
      });

      const contentType = response.headers.get("content-type") || "";
      const responseBody = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

      if (!response.ok) {
        throw new Error(
          typeof responseBody === "string"
            ? responseBody
            : "Failed to fetch customers"
        );
      }

      setCustomers(normalizeCustomerRows(responseBody));
    } catch (error) {
      setCustomers([]);
      setCustomersError(
        error instanceof Error ? error.message : "Failed to fetch customers"
      );
    } finally {
      setIsLoadingCustomers(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const customerSummaryCards = useMemo(() => {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter((customer) =>
      isActiveStatus(customer.status)
    ).length;
    const inactiveCustomers = totalCustomers - activeCustomers;
    const uniqueLocations = new Set(
      customers
        .map((customer) => String(customer.address ?? "").trim())
        .filter((value) => value && value !== "N/A")
    ).size;

    return [
      { label: "Total Customers", value: String(totalCustomers) },
      { label: "Active Customers", value: String(activeCustomers) },
      { label: "Inactive Customers", value: String(inactiveCustomers) },
      { label: "Unique Locations", value: String(uniqueLocations) },
    ];
  }, [customers]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setSubmitError("");
    setNewCustomer((previous) => ({ ...previous, [name]: value }));
  };

  const handleCreateCustomer = async (event) => {
    event.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const trimmedName = newCustomer.name.trim();
      const trimmedEmail = newCustomer.email.trim();
      const trimmedPhone = newCustomer.phone.trim();
      const trimmedStatus = String(newCustomer.status ?? "").trim();

      if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedStatus) {
        throw new Error("Customer name, email, phone, and status are required.");
      }

      const payload = {
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        address: newCustomer.address.trim(),
        status: trimmedStatus,
      };

      const response = await fetch(endpoints.AddCustomer, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      const contentType = response.headers.get("content-type") || "";
      const responseBody = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

      if (!response.ok) {
        throw new Error(
          typeof responseBody === "string"
            ? responseBody
            : "Failed to create customer"
        );
      }

      setNewCustomer({
        name: "",
        email: "",
        phone: "",
        address: "",
        status: "Active",
      });
      setIsCreateFormVisible(false);
      await loadCustomers();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Failed to create customer"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Customers</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Manage your customers and keep customer records in sync.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
                onClick={() => setIsCreateFormVisible((previous) => !previous)}
              >
                {isCreateFormVisible ? "Close Form" : "+ Add Customer"}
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

        {isCreateFormVisible ? (
          <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-[#3f5f66]">Add Customer</h2>
            <form
              className="mt-4 grid gap-4 md:grid-cols-2"
              onSubmit={handleCreateCustomer}
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Customer Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={newCustomer.name}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                  placeholder="Enter customer name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={newCustomer.email}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  required
                  value={newCustomer.phone}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  required
                  value={newCustomer.status}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="address"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  required
                  value={newCustomer.address}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                  placeholder="Enter customer address"
                />
              </div>

              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93] disabled:cursor-not-allowed disabled:bg-[#93b6bd]"
                >
                  {isSubmitting ? "Saving..." : "Save Customer"}
                </button>
              </div>
            </form>
            {submitError ? (
              <p className="pt-3 text-xs text-[#b14632]">{submitError}</p>
            ) : null}
          </section>
        ) : null}

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {customerSummaryCards.map(({ label, value }) => (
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
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold text-[#3f5f66]">
                Customer List
              </h2>
              <p className="text-xs text-[#6f8388]">
                {isLoadingCustomers
                  ? "Loading customers..."
                  : `Showing ${customers.length} customers`}
              </p>
            </div>
            {customersError ? (
              <p className="mt-2 text-xs text-[#b14632]">
                Could not fetch API customers: {customersError}
              </p>
            ) : null}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-[#f3f8f9] text-xs uppercase tracking-wide text-[#6f8388]">
                <tr>
                  <th className="px-6 py-3 font-semibold sm:px-6">
                    Customer Name
                  </th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Email</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Phone</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Address</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Status</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-6 py-3 font-medium sm:px-6">
                      {customer.name}
                    </td>
                    <td className="px-6 py-3 sm:px-6">{customer.email}</td>
                    <td className="px-6 py-3 sm:px-6">{customer.phone}</td>
                    <td className="px-6 py-3 sm:px-6">{customer.address}</td>
                    <td className="px-6 py-3 sm:px-6">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          isActiveStatus(customer.status)
                            ? "bg-[#e9f8ef] text-[#1e8748]"
                            : "bg-[#fef1ee] text-[#b14632]"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 sm:px-6">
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
                {!isLoadingCustomers && customers.length === 0 ? (
                  <tr className="border-t border-[#edf3f4] text-sm text-[#6f8388]">
                    <td className="px-6 py-4 sm:px-6" colSpan={6}>
                      No customers found.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
