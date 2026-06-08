import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { endpoints } from "../../constants/endpoints";

const toSkuArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

const normalizeId = (value) => String(value ?? "").trim().toLowerCase();

const isActiveStatus = (status) => {
  const normalizedStatus = String(status ?? "")
    .trim()
    .toLowerCase();
  return ["available", "active", "in stock", "enabled", "true"].includes(
    normalizedStatus
  );
};

const normalizeSkuRows = (payload) => {
  const items = toSkuArray(payload);

  return items.map((item, index) => {
    const rawId = item?.id ?? item?.skuId ?? index + 1;
    const rawProductId =
      item?.productId ?? item?.product?.id ?? item?.product?.productId ?? "";
    const rawProductName =
      item?.product?.translations?.[0]?.name ??
      item?.productName ??
      item?.name ??
      "Selected Product";
    const rawSkuName =
      item?.translations?.[0]?.name ?? item?.skuName ?? item?.name ?? "N/A";
    const rawSkuCode = item?.sku ?? item?.skuCode ?? item?.code ?? `SKU-${rawId}`;
    const rawCategory = item?.category ?? item?.product?.category ?? "Uncategorized";
    const rawTotalQuantity = item?.totalQuantity ?? 0;
    const rawStatus = item?.availability ?? "Available";
    const normalizedQuantity = Number(rawTotalQuantity);

    return {
      id: `SKU-${rawId}`,
      productId: String(rawProductId),
      productName: String(rawProductName),
      skuName: String(rawSkuName),
      skuCode: String(rawSkuCode),
      category: String(rawCategory),
      totalQuantity: Number.isFinite(normalizedQuantity)
        ? normalizedQuantity
        : 0,
      status:
        typeof rawStatus === "boolean"
          ? rawStatus
            ? "Available"
            : "UnAvailable"
          : String(rawStatus),
    };
  });
};

export default function ProductSkuList() {
  const navigate = useNavigate();
  const location = useLocation();
  const { productId } = useParams();
  const selectedProductName = location.state?.productName;
  const [fetchedSkus, setFetchedSkus] = useState([]);
  const [isLoadingSkus, setIsLoadingSkus] = useState(false);
  const [skusError, setSkusError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadSkus = async () => {
      setIsLoadingSkus(true);
      setSkusError("");

      try {
        const response = await fetch(endpoints.GetSkus, {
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
              : "Failed to fetch product SKUs"
          );
        }

        if (!cancelled) {
          setFetchedSkus(normalizeSkuRows(responseBody));
        }
      } catch (error) {
        if (!cancelled) {
          setSkusError(
            error instanceof Error ? error.message : "Failed to fetch product SKUs"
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

  const filteredSkus = useMemo(() => {
    return fetchedSkus.filter(
      (sku) => normalizeId(sku.productId) === normalizeId(productId)
    );
  }, [fetchedSkus, productId]);

  const pageProductName = useMemo(() => {
    if (selectedProductName) return selectedProductName;
    if (filteredSkus.length > 0) return filteredSkus[0].productName;
    return "Selected Product";
  }, [selectedProductName, filteredSkus]);

  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <button
                type="button"
                className="text-sm font-medium text-[#6A9DA6] transition-colors hover:text-[#5b8b93]"
                onClick={() => navigate("/sku")}
              >
                ← Back to SKU Page
              </button>
              <h1 className="pt-2 text-3xl font-bold text-[#000000]">
                {pageProductName} SKUs
              </h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                {isLoadingSkus
                  ? "Loading product SKUs..."
                  : `Showing ${filteredSkus.length} SKUs for product ID ${productId}`}
              </p>
            </div>
            <button
              type="button"
              className="rounded-md bg-[#6A9DA6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
              onClick={() =>
                navigate("/AddSku", {
                  state: { productId, productName: pageProductName },
                })
              }
            >
              + Add SKU
            </button>
          </div>
          {skusError ? (
            <p className="pt-2 text-xs text-[#b14632]">
              Could not fetch product SKUs: {skusError}
            </p>
          ) : null}
        </section>

        <section className="mt-6 rounded-2xl border border-[#d8e1e4] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-[#f3f8f9] text-xs uppercase tracking-wide text-[#6f8388]">
                <tr>
                  <th className="px-6 py-3 font-semibold sm:px-6">SKU Name</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">SKU Code</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Category</th>
                  <th className="px-6 py-3 font-semibold sm:px-6">
                    Total Quantity
                  </th>
                  <th className="px-6 py-3 font-semibold sm:px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredSkus.map((sku) => (
                  <tr
                    key={sku.id}
                    className="border-t border-[#edf3f4] text-sm text-[#3f5f66]"
                  >
                    <td className="px-6 py-3 font-medium sm:px-6">
                      {sku.skuName}
                    </td>
                    <td className="px-6 py-3 text-[#6f8388] sm:px-6">
                      {sku.skuCode}
                    </td>
                    <td className="px-6 py-3 sm:px-6">{sku.category}</td>
                    <td className="px-6 py-3 sm:px-6">
                      {sku.totalQuantity.toLocaleString("en-NP")}
                    </td>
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
                  </tr>
                ))}
                {!isLoadingSkus && filteredSkus.length === 0 ? (
                  <tr className="border-t border-[#edf3f4] text-sm text-[#6f8388]">
                    <td className="px-6 py-4 sm:px-6" colSpan={5}>
                      No SKUs found for this product.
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
