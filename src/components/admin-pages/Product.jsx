import { Eye, Edit, Delete } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { endpoints } from "../../constants/endpoints";

const toProductArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

const normalizeProductRows = (payload) => {
  const items = toProductArray(payload);

  return items.map((item, index) => {
    const rawId = item?.id ?? item?.productId ?? index + 1;
    const rawName =
      item?.translations?.[0]?.name ?? item?.name ?? item?.productName ?? "N/A";
    const rawCategory = item?.category ?? "Uncategorized";
    const rawTotalQuantity = item?.totalQuantity ?? 0;
    const rawSupplier = item?.supplier ?? "N/A";
    const rawStatus = item?.availability ?? "Available";
    const normalizedPrice = Number(rawTotalQuantity);

    return {
      id: String(rawId),
      name: String(rawName),
      category: String(rawCategory),
      price: Number.isFinite(normalizedPrice) ? normalizedPrice : 0,
      supplier: String(rawSupplier),
      status:
        typeof rawStatus === "boolean"
          ? rawStatus
            ? "Available"
            : "UnAvailable"
          : String(rawStatus),
    };
  });
};

const isActiveStatus = (status) => {
  const normalizedStatus = String(status ?? "")
    .trim()
    .toLowerCase();
  return ["available", "active", "in stock", "enabled", "true"].includes(
    normalizedStatus
  );
};

export default function Product() {
  const navigate = useNavigate();
  const [fetchedProducts, setFetchedProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [productsError, setProductsError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setIsLoadingProducts(true);
      setProductsError("");

      try {
        const response = await fetch(endpoints.GetProducts, {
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
              : "Failed to fetch products"
          );
        }

        if (!cancelled) {
          setFetchedProducts(normalizeProductRows(responseBody));
        }
      } catch (error) {
        if (!cancelled) {
          setProductsError(
            error instanceof Error ? error.message : "Failed to fetch products"
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingProducts(false);
        }
      }
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  const mergedProductRows = useMemo(
    () => [...fetchedProducts],
    [fetchedProducts]
  );
  const productSummaryCards = useMemo(() => {
    const totalProducts = mergedProductRows.length;
    const activeProducts = mergedProductRows.filter((product) =>
      isActiveStatus(product.status)
    ).length;
    const inactiveProducts = totalProducts - activeProducts;
    const categoryCount = new Set(
      mergedProductRows
        .map((product) => String(product.category ?? "").trim())
        .filter(Boolean)
    ).size;

    return [
      { label: "Total Products", value: String(totalProducts) },
      { label: "Available Products", value: String(activeProducts) },
      { label: "Unavailable Products", value: String(inactiveProducts) },
      { label: "Categories", value: String(categoryCount) },
    ];
  }, [mergedProductRows]);

  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Products</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Manage product catalog, pricing, and product information.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
                onClick={() => navigate("/AddProduct")}
              >
                + Add Product
              </button>
              <button
                type="button"
                className="rounded-md border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] transition-colors hover:bg-[#eef4f5]"
              >
                Import Products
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
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold text-[#3f5f66]">
                Product List
              </h2>
              <p className="text-xs text-[#6f8388]">
                {isLoadingProducts
                  ? "Loading products..."
                  : `Showing ${mergedProductRows.length} products`}
              </p>
            </div>
            {productsError ? (
              <p className="mt-2 text-xs text-[#b14632]">
                Could not fetch API products: {productsError}
              </p>
            ) : null}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-[#f3f8f9] text-xs uppercase tracking-wide text-[#6f8388]">
                <tr>
                  <th className="px-6 py-3 font-semibold sm:px-6">
                    Product Name
                  </th>

                  <th className="px-6 py-3 font-semibold sm:px-6">Category</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">
                    Total Quantity
                  </th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Supplier</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Status</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mergedProductRows.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-6 py-3 font-medium sm:px-6">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/sku/product/${encodeURIComponent(product.id)}`,
                            { state: { productName: product.name } }
                          )
                        }
                        className="text-left transition-colors hover:cursor-pointer hover:text-[#58848e]"
                      >
                        {product.name}
                      </button>
                    </td>

                    <td className="px-6 py-3 sm:px-6">{product.category}</td>
                    <td className="px-6 py-3 sm:px-6">
                      {product.price.toLocaleString("en-NP")}
                    </td>
                    <td className="px-6 py-3 sm:px-6">{product.supplier}</td>
                    <td className="px-6 py-3 sm:px-6">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          product.status === "Available"
                            ? "bg-[#e9f8ef] text-[#1e8748]"
                            : "bg-[#fef1ee] text-[#b14632]"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 sm:px-6">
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
