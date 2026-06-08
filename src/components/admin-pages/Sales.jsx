import { Delete, Edit, Eye } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { endpoints } from "../../constants/endpoints";

const SALES_STORAGE_KEY = "erp-sales-records-v1";

const toArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

const normalizeId = (value) => String(value ?? "").trim().toLowerCase();

const normalizeStatus = (status) => String(status ?? "").trim().toLowerCase();

const isCompletedStatus = (status) => normalizeStatus(status) === "completed";

const isPendingStatus = (status) => normalizeStatus(status) === "pending";

const normalizeProductRows = (payload) => {
  const items = toArray(payload);
  return items.map((item, index) => {
    const rawId = item?.id ?? item?.productId ?? index + 1;
    const rawName =
      item?.translations?.[0]?.name ?? item?.name ?? item?.productName ?? "N/A";

    return {
      id: String(rawId),
      name: String(rawName),
    };
  });
};

const normalizeSkuRows = (payload) => {
  const items = toArray(payload);
  return items.map((item, index) => {
    const rawId = item?.id ?? item?.skuId ?? index + 1;
    const rawProductId =
      item?.productId ?? item?.product?.id ?? item?.product?.productId ?? "";
    const rawProductName =
      item?.product?.translations?.[0]?.name ??
      item?.productName ??
      item?.name ??
      "N/A";
    const rawSkuName =
      item?.translations?.[0]?.name ?? item?.skuName ?? item?.name ?? "N/A";
    const rawSkuCode = item?.sku ?? item?.skuCode ?? item?.code ?? `SKU-${rawId}`;
    const rawCategory = item?.category ?? item?.product?.category ?? "Uncategorized";
    const rawAvailableQuantity = item?.totalQuantity ?? item?.quantity ?? 0;
    const normalizedQuantity = Number(rawAvailableQuantity);

    return {
      id: String(rawId),
      productId: String(rawProductId),
      productName: String(rawProductName),
      skuName: String(rawSkuName),
      skuCode: String(rawSkuCode),
      category: String(rawCategory),
      availableQuantity: Number.isFinite(normalizedQuantity)
        ? normalizedQuantity
        : 0,
    };
  });
};

const parseCurrency = (value) => {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return 0;
  return amount;
};

const formatCurrency = (value) =>
  `Rs ${Number(value || 0).toLocaleString("en-NP", {
    maximumFractionDigits: 2,
  })}`;

const formatDisplayDate = (value) => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return parsed.toLocaleDateString("en-NP", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const createSaleId = () =>
  `S-${Date.now()}-${Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")}`;

const readStoredSalesRecords = () => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SALES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item, index) => ({
        id: String(item?.id ?? `SALE-${index + 1}`),
        customerName: String(item?.customerName ?? "N/A"),
        productName: String(item?.productName ?? "N/A"),
        skuName: String(item?.skuName ?? "N/A"),
        skuCode: String(item?.skuCode ?? "N/A"),
        quantity: Number(item?.quantity ?? 0) || 0,
        unitPrice: parseCurrency(item?.unitPrice ?? 0),
        totalAmount: parseCurrency(item?.totalAmount ?? 0),
        paymentMethod: String(item?.paymentMethod ?? "Cash"),
        status: String(item?.status ?? "Completed"),
        createdAt: String(item?.createdAt ?? new Date().toISOString()),
      }))
      .filter((item) => item.quantity > 0);
  } catch {
    return [];
  }
};

const persistSalesRecords = (records) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(records));
};

export default function Sales() {
  const [products, setProducts] = useState([]);
  const [skus, setSkus] = useState([]);
  const [salesRecords, setSalesRecords] = useState([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(false);
  const [productsError, setProductsError] = useState("");
  const [skusError, setSkusError] = useState("");
  const [saleError, setSaleError] = useState("");
  const [isCreatingSale, setIsCreatingSale] = useState(false);
  const [saleForm, setSaleForm] = useState({
    customerName: "",
    productId: "",
    skuId: "",
    quantity: "1",
    unitPrice: "0",
    paymentMethod: "Cash",
    status: "Completed",
  });

  useEffect(() => {
    setSalesRecords(readStoredSalesRecords());
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchCollection = async (url, fallbackMessage) => {
      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });

      const contentType = response.headers.get("content-type") || "";
      const responseBody = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

      if (!response.ok) {
        throw new Error(
          typeof responseBody === "string" ? responseBody : fallbackMessage
        );
      }

      return responseBody;
    };

    const loadCatalog = async () => {
      setIsLoadingCatalog(true);
      setProductsError("");
      setSkusError("");

      const [productsResult, skusResult] = await Promise.allSettled([
        fetchCollection(endpoints.GetProducts, "Failed to fetch products"),
        fetchCollection(endpoints.GetSkus, "Failed to fetch SKUs"),
      ]);

      if (cancelled) return;

      if (productsResult.status === "fulfilled") {
        setProducts(normalizeProductRows(productsResult.value));
      } else {
        setProducts([]);
        setProductsError(
          productsResult.reason instanceof Error
            ? productsResult.reason.message
            : "Failed to fetch products"
        );
      }

      if (skusResult.status === "fulfilled") {
        setSkus(normalizeSkuRows(skusResult.value));
      } else {
        setSkus([]);
        setSkusError(
          skusResult.reason instanceof Error
            ? skusResult.reason.message
            : "Failed to fetch SKUs"
        );
      }

      setIsLoadingCatalog(false);
    };

    loadCatalog();

    return () => {
      cancelled = true;
    };
  }, []);

  const productNameById = useMemo(
    () =>
      new Map(products.map((product) => [normalizeId(product.id), product.name])),
    [products]
  );

  const skuOptionsForSelectedProduct = useMemo(() => {
    const selectedProductId = normalizeId(saleForm.productId);
    if (!selectedProductId) return [];
    return skus.filter(
      (sku) => normalizeId(sku.productId) === selectedProductId
    );
  }, [skus, saleForm.productId]);

  const salesSummaryCards = useMemo(() => {
    const totalOrders = salesRecords.length;
    const totalRevenue = salesRecords.reduce(
      (sum, sale) => sum + parseCurrency(sale.totalAmount),
      0
    );
    const completedOrders = salesRecords.filter((sale) =>
      isCompletedStatus(sale.status)
    ).length;
    const pendingOrders = salesRecords.filter((sale) =>
      isPendingStatus(sale.status)
    ).length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const now = new Date();
    const monthlyRevenue = salesRecords
      .filter((sale) => {
        const date = new Date(sale.createdAt);
        return (
          !Number.isNaN(date.getTime()) &&
          date.getFullYear() === now.getFullYear() &&
          date.getMonth() === now.getMonth()
        );
      })
      .reduce((sum, sale) => sum + parseCurrency(sale.totalAmount), 0);

    return [
      {
        label: "Total Revenue",
        value: formatCurrency(totalRevenue),
      },
      { label: "Total Orders", value: totalOrders.toLocaleString("en-NP") },
      { label: "Pending Orders", value: pendingOrders.toLocaleString("en-NP") },
      {
        label: "Completed Orders",
        value: completedOrders.toLocaleString("en-NP"),
      },
      {
        label: "Average Order Value",
        value: formatCurrency(averageOrderValue),
      },
      { label: "Monthly Revenue", value: formatCurrency(monthlyRevenue) },
    ];
  }, [salesRecords]);

  const salesRows = useMemo(() => {
    return [...salesRecords].sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return bTime - aTime;
    });
  }, [salesRecords]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setSaleError("");
    setSaleForm((previous) => {
      if (name === "productId") {
        return { ...previous, productId: value, skuId: "" };
      }
      return { ...previous, [name]: value };
    });
  };

  const handleCreateSale = (event) => {
    event.preventDefault();
    setSaleError("");

    const customerName = saleForm.customerName.trim();
    if (!customerName) {
      setSaleError("Customer name is required.");
      return;
    }

    if (!saleForm.productId) {
      setSaleError("Please select a product.");
      return;
    }

    if (!saleForm.skuId) {
      setSaleError("Please select a SKU.");
      return;
    }

    const selectedSku = skus.find(
      (sku) => normalizeId(sku.id) === normalizeId(saleForm.skuId)
    );
    if (!selectedSku) {
      setSaleError("Selected SKU was not found.");
      return;
    }

    const quantity = Number(saleForm.quantity);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setSaleError("Quantity must be greater than 0.");
      return;
    }

    if (quantity > selectedSku.availableQuantity) {
      setSaleError(
        `Quantity exceeds available SKU stock (${selectedSku.availableQuantity}).`
      );
      return;
    }

    const unitPrice = parseCurrency(saleForm.unitPrice);
    const totalAmount = unitPrice * quantity;
    const resolvedProductName =
      productNameById.get(normalizeId(saleForm.productId)) ||
      selectedSku.productName ||
      "N/A";

    const newSale = {
      id: createSaleId(),
      customerName,
      productName: resolvedProductName,
      skuName: selectedSku.skuName,
      skuCode: selectedSku.skuCode,
      quantity,
      unitPrice,
      totalAmount,
      paymentMethod: saleForm.paymentMethod,
      status: saleForm.status,
      createdAt: new Date().toISOString(),
    };

    setSalesRecords((previous) => {
      const updated = [newSale, ...previous];
      persistSalesRecords(updated);
      return updated;
    });

    setSaleForm({
      customerName: "",
      productId: "",
      skuId: "",
      quantity: "1",
      unitPrice: "0",
      paymentMethod: "Cash",
      status: "Completed",
    });
    setIsCreatingSale(false);
  };

  const handleDeleteSale = (saleId) => {
    setSalesRecords((previous) => {
      const updated = previous.filter(
        (sale) => normalizeId(sale.id) !== normalizeId(saleId)
      );
      persistSalesRecords(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Sales</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Sales records update only when a customer purchase is submitted.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCreatingSale((previous) => !previous)}
                className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
              >
                {isCreatingSale ? "Close Form" : "+ New Sale"}
              </button>
              <button
                type="button"
                className="rounded-md border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] transition-colors hover:bg-[#eef4f5]"
              >
                Export Sales
              </button>
            </div>
          </div>
          <p className="pt-2 text-xs text-[#6f8388]">
            {isLoadingCatalog
              ? "Syncing product and SKU catalog..."
              : "Catalog synced for sale entry."}
          </p>
          {productsError || skusError ? (
            <div className="mt-2 space-y-1 text-xs text-[#b14632]">
              {productsError ? <p>Products sync error: {productsError}</p> : null}
              {skusError ? <p>SKU sync error: {skusError}</p> : null}
            </div>
          ) : null}
        </section>

        {isCreatingSale ? (
          <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-[#3f5f66]">
              Record Customer Purchase
            </h2>
            <form
              className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              onSubmit={handleCreateSale}
            >
              <div>
                <label
                  htmlFor="customerName"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Customer Name
                </label>
                <input
                  id="customerName"
                  name="customerName"
                  value={saleForm.customerName}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <label
                  htmlFor="productId"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Product
                </label>
                <select
                  id="productId"
                  name="productId"
                  value={saleForm.productId}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                >
                  <option value="" disabled>
                    Select product
                  </option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="skuId"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  SKU
                </label>
                <select
                  id="skuId"
                  name="skuId"
                  value={saleForm.skuId}
                  onChange={handleFormChange}
                  required
                  disabled={!saleForm.productId}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6] disabled:bg-[#f3f8f9] disabled:text-[#8aa0a5]"
                >
                  <option value="" disabled>
                    {saleForm.productId ? "Select SKU" : "Select product first"}
                  </option>
                  {skuOptionsForSelectedProduct.map((sku) => (
                    <option key={sku.id} value={sku.id}>
                      {sku.skuName} ({sku.skuCode}) - stock:{" "}
                      {sku.availableQuantity.toLocaleString("en-NP")}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="quantity"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Quantity
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  value={saleForm.quantity}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                />
              </div>
              <div>
                <label
                  htmlFor="unitPrice"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Unit Price
                </label>
                <input
                  id="unitPrice"
                  name="unitPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={saleForm.unitPrice}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                />
              </div>
              <div>
                <label
                  htmlFor="paymentMethod"
                  className="mb-1 block text-sm font-medium text-[#3f5f66]"
                >
                  Payment Method
                </label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={saleForm.paymentMethod}
                  onChange={handleFormChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Online">Online</option>
                </select>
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
                  value={saleForm.status}
                  onChange={handleFormChange}
                  className="w-full rounded-xl border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#1f2d31] outline-none transition-colors focus:border-[#6A9DA6]"
                >
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
                >
                  Save Sale
                </button>
              </div>
            </form>
            {saleError ? (
              <p className="pt-3 text-xs text-[#b14632]">{saleError}</p>
            ) : null}
          </section>
        ) : null}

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
                    key={sale.id}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-4 py-3 font-medium sm:px-6">{sale.id}</td>
                    <td className="px-4 py-3 sm:px-6">{sale.customerName}</td>
                    <td className="px-4 py-3 sm:px-6">
                      {formatDisplayDate(sale.createdAt)}
                    </td>
                    <td className="px-4 py-3 sm:px-6">
                      {sale.quantity.toLocaleString("en-NP")}
                    </td>
                    <td className="px-4 py-3 sm:px-6">
                      {formatCurrency(sale.totalAmount)}
                    </td>
                    <td className="px-4 py-3 sm:px-6">{sale.paymentMethod}</td>
                    <td className="px-4 py-3 sm:px-6">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          isCompletedStatus(sale.status)
                            ? "bg-[#e9f8ef] text-[#1e8748]"
                            : isPendingStatus(sale.status)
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
                          title={`${sale.productName} / ${sale.skuName} (${sale.skuCode})`}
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
                          onClick={() => handleDeleteSale(sale.id)}
                          className="h-2 w-2 text-[#b14632] transition-colors hover:text-[#a97269]"
                        >
                          <Delete className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!isLoadingCatalog && salesRows.length === 0 ? (
                  <tr className="border-t border-[#edf3f4] text-sm text-[#6f8388]">
                    <td className="px-4 py-4 sm:px-6" colSpan={8}>
                      No sales recorded yet. Create a customer purchase to update
                      this table.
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
