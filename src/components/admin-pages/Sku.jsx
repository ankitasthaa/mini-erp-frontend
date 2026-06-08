import { Eye, Edit, Delete } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { endpoints } from "../../constants/endpoints";

const toSkuArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

const normalizeSkuRows = (payload) => {
  const items = toSkuArray(payload);

  return items.map((item, index) => {
    const rawProductId = item?.productId ?? item?.id ?? index + 1;
    const rawName =
      item?.translations?.[0]?.name ?? item?.name ?? item?.productName ?? "N/A";
    const rawSku =
      item?.sku ?? item?.skuCode ?? item?.code ?? `SKU-${rawProductId}`;
    const rawCategory = item?.category ?? "Uncategorized";
    const rawTotalQuantity = item?.totalQuantity ?? 0;
    const rawSupplier = item?.supplier ?? "N/A";
    const rawStatus = item?.availability ?? "Available";
    const normalizedQuantity = Number(rawTotalQuantity);

    return {
      id: `API-${rawProductId}`,
      productId: String(rawProductId),
      name: String(rawName),
      sku: String(rawSku),
      category: String(rawCategory),
      totalQuantity: Number.isFinite(normalizedQuantity)
        ? normalizedQuantity
        : 0,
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

export default function Sku() {
  const navigate = useNavigate();
  const [fetchedSkus, setFetchedSkus] = useState([]);
  const [isLoadingSkus, setIsLoadingSkus] = useState(false);
  const [skusError, setSkusError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadSkus = async () => {
      setIsLoadingSkus(true);
      setSkusError("");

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
              : "Failed to fetch SKUs"
          );
        }

        if (!cancelled) {
          setFetchedSkus(normalizeSkuRows(responseBody));
        }
      } catch (error) {
        if (!cancelled) {
          setSkusError(
            error instanceof Error ? error.message : "Failed to fetch SKUs"
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingSkus(false);
        }
      }
    };

    loadSkus();

    return () => {
      cancelled = true;
    };
  }, []);

  const mergedSkuRows = useMemo(() => [...fetchedSkus], [fetchedSkus]);

  const skuSummaryCards = useMemo(() => {
    const totalSkus = mergedSkuRows.length;
    const activeSkus = mergedSkuRows.filter((sku) =>
      isActiveStatus(sku.status)
    ).length;
    const inactiveSkus = totalSkus - activeSkus;
    const categoryCount = new Set(
      mergedSkuRows
        .map((sku) => String(sku.category ?? "").trim())
        .filter(Boolean)
    ).size;

    return [
      { label: "Total SKUs", value: String(totalSkus) },
      { label: "Available SKUs", value: String(activeSkus) },
      { label: "Unavailable SKUs", value: String(inactiveSkus) },
      { label: "Categories", value: String(categoryCount) },
    ];
  }, [mergedSkuRows]);

  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">SKUs</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Manage SKU catalog and stock information.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
                onClick={() => navigate("/AddSku")}
              >
                + Add SKU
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
          {skuSummaryCards.map(({ label, value }) => (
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
              <h2 className="text-lg font-semibold text-[#3f5f66]">SKU List</h2>
              <p className="text-xs text-[#6f8388]">
                {isLoadingSkus
                  ? "Loading SKUs..."
                  : `Showing ${mergedSkuRows.length} SKUs`}
              </p>
            </div>
            {skusError ? (
              <p className="mt-2 text-xs text-[#b14632]">
                Could not fetch API SKUs: {skusError}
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
                  <th className="px-6 py-3 font-semibold sm:px-6">SKU</th>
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
                {mergedSkuRows.map((sku) => (
                  <tr
                    key={sku.id}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-6 py-3 font-medium sm:px-6">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/sku/product/${encodeURIComponent(sku.productId)}`,
                            {
                              state: { productName: sku.name },
                            }
                          )
                        }
                        className="text-left transition-colors hover:cursor-pointer hover:text-[#58848e]"
                      >
                        {sku.name}
                      </button>
                    </td>
                    <td className="px-6 py-3 text-[#6f8388] sm:px-6">
                      {sku.sku}
                    </td>
                    <td className="px-6 py-3 sm:px-6">{sku.category}</td>
                    <td className="px-6 py-3 sm:px-6">
                      {sku.totalQuantity.toLocaleString("en-NP")}
                    </td>
                    <td className="px-6 py-3 sm:px-6">{sku.supplier}</td>
                    <td className="px-6 py-3 sm:px-6">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          isActiveStatus(sku.status)
                            ? "bg-[#e9f8ef] text-[#1e8748]"
                            : "bg-[#fef1ee] text-[#b14632]"
                        }`}
                      >
                        {sku.status}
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
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
