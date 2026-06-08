import {
  DollarSign,
  Package,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { endpoints } from "../../constants/endpoints";

const LOW_STOCK_THRESHOLD = 10;

const toArray = (payload) => {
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

const normalizeProductRows = (payload) => {
  const items = toArray(payload);
  return items.map((item, index) => {
    const rawId = item?.id ?? item?.productId ?? index + 1;
    const rawName =
      item?.translations?.[0]?.name ?? item?.name ?? item?.productName ?? "N/A";
    const rawTotalQuantity = item?.totalQuantity ?? item?.quantity ?? 0;
    const rawStatus = item?.availability ?? item?.status ?? "Unknown";
    const normalizedQuantity = Number(rawTotalQuantity);

    return {
      id: String(rawId),
      name: String(rawName),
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
    const rawStatus = item?.availability ?? item?.status ?? "Unknown";

    return {
      id: String(rawId),
      productId: String(rawProductId),
      productName: String(rawProductName),
      status:
        typeof rawStatus === "boolean"
          ? rawStatus
            ? "Available"
            : "UnAvailable"
          : String(rawStatus),
    };
  });
};

const shortenLabel = (value, maxLength = 10) => {
  const text = String(value ?? "").trim();
  if (!text) return "N/A";
  return text.length > maxLength ? `${text.slice(0, maxLength - 3)}...` : text;
};

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [skus, setSkus] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [productsError, setProductsError] = useState("");
  const [skusError, setSkusError] = useState("");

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

    const loadDashboardData = async () => {
      setIsLoading(true);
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

      setIsLoading(false);
    };

    loadDashboardData();

    return () => {
      cancelled = true;
    };
  }, []);

  const analyticsCards = useMemo(() => {
    const totalProducts = products.length;
    const totalSkus = skus.length;
    const totalStockQuantity = products.reduce(
      (sum, item) => sum + item.totalQuantity,
      0
    );
    const linkedSkuCount = skus.filter((item) => Boolean(item.productId)).length;
    const availableSkuCount = skus.filter((item) =>
      isActiveStatus(item.status)
    ).length;
    const lowStockProductCount = products.filter(
      (item) => item.totalQuantity <= LOW_STOCK_THRESHOLD
    ).length;
    const averageStockPerProduct =
      totalProducts > 0 ? Math.round(totalStockQuantity / totalProducts) : 0;

    return [
      {
        title: "Total Products",
        metric: `${totalProducts.toLocaleString("en-NP")} items`,
        subtext: "Products currently listed",
        change: `${products
          .filter((item) => isActiveStatus(item.status))
          .length.toLocaleString("en-NP")} available`,
        isIncrease: true,
        Icon: Package,
      },
      {
        title: "Total SKUs",
        metric: `${totalSkus.toLocaleString("en-NP")} SKUs`,
        subtext: "SKU records in the catalog",
        change: `${linkedSkuCount.toLocaleString("en-NP")} linked to products`,
        isIncrease: true,
        Icon: ShoppingCart,
      },
      {
        title: "Total Stock Quantity",
        metric: `${totalStockQuantity.toLocaleString("en-NP")} units`,
        subtext: "Combined quantity from products",
        change: `${averageStockPerProduct.toLocaleString(
          "en-NP"
        )} avg units per product`,
        isIncrease: true,
        Icon: DollarSign,
      },
      {
        title: "Low Stock Items",
        metric: `${lowStockProductCount.toLocaleString("en-NP")} products`,
        subtext: `Products at or below ${LOW_STOCK_THRESHOLD} units`,
        change: `${availableSkuCount.toLocaleString("en-NP")} SKUs available`,
        isIncrease: lowStockProductCount === 0,
        Icon: TriangleAlert,
      },
    ];
  }, [products, skus]);

  const inventoryByProductData = useMemo(() => {
    return [...products]
      .sort((a, b) => b.totalQuantity - a.totalQuantity)
      .slice(0, 12)
      .map((item) => ({
        label: shortenLabel(item.name),
        fullLabel: item.name,
        quantity: item.totalQuantity,
      }));
  }, [products]);

  const skuCountByProductData = useMemo(() => {
    const productNameById = new Map(
      products.map((item) => [normalizeId(item.id), item.name])
    );
    const counts = new Map();

    skus.forEach((sku) => {
      const mappedProductName = productNameById.get(normalizeId(sku.productId));
      const productName =
        sku.productName && sku.productName !== "N/A"
          ? sku.productName
          : mappedProductName || `Product ${sku.productId || sku.id}`;
      counts.set(productName, (counts.get(productName) || 0) + 1);
    });

    return [...counts.entries()]
      .map(([product, skuCount]) => ({
        product: shortenLabel(product, 14),
        skuCount,
      }))
      .sort((a, b) => b.skuCount - a.skuCount)
      .slice(0, 5);
  }, [products, skus]);

  const chartWidth = 680;
  const chartHeight = 260;
  const paddingX = 44;
  const paddingTop = 20;
  const paddingBottom = 42;
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingTop - paddingBottom;
  const maxQuantity = Math.max(
    ...inventoryByProductData.map((item) => item.quantity),
    0
  );
  const minQuantity = Math.min(
    ...inventoryByProductData.map((item) => item.quantity),
    0
  );
  const quantityRange = Math.max(maxQuantity - minQuantity, 1);
  const formatQuantity = (value) =>
    `${value.toLocaleString("en-NP", { maximumFractionDigits: 0 })} units`;
  const linePoints = inventoryByProductData
    .map((item, index) => {
      const x =
        paddingX +
        (index * innerWidth) / Math.max(inventoryByProductData.length - 1, 1);
      const y =
        paddingTop + ((maxQuantity - item.quantity) / quantityRange) * innerHeight;
      return `${x},${y}`;
    })
    .join(" ");

  const yGridLines = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4;
    const y = paddingTop + ratio * innerHeight;
    const value = Math.round(maxQuantity - ratio * quantityRange);
    return { y, value };
  });

  const maxSkuCount = Math.max(
    ...skuCountByProductData.map((item) => item.skuCount),
    1
  );

  return (
    <div className="min-h-screen w-full pt-4">
      <div className="w-full p-4">
        <h1 className="text-3xl font-bold">Mini ERP Dashboard</h1>
        <h3 className="text-sm pt-2 text-[#4e4e4e]">
          Monitor business performance, track inventory levels, and analyze
          product and SKU activity across your operations.
        </h3>
        <p className="pt-2 text-xs text-[#6f8388]">
          {isLoading ? "Syncing products and SKUs..." : "Synced with live API data."}
        </p>
        {productsError || skusError ? (
          <div className="mt-2 space-y-1 text-xs text-[#b14632]">
            {productsError ? <p>Products sync error: {productsError}</p> : null}
            {skusError ? <p>SKU sync error: {skusError}</p> : null}
          </div>
        ) : null}
        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
          {analyticsCards.map(
            ({ title, metric, subtext, change, isIncrease, Icon }) => (
              <article
                key={title}
                className="group rounded-xl border border-[#d8e1e4] bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#b8d0d5] hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-[#3f5f66]">{title}</p>
                  <span className="rounded-lg bg-[#edf3f4] p-2 text-[#6A9DA6] transition-all duration-300 group-hover:bg-[#dfecef] group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-bold text-[#22363b] transition-colors duration-300 group-hover:text-[#2e5760]">
                  {metric}
                </p>
                <p className="mt-1 text-xs text-[#6f8388]">{subtext}</p>
                <p
                  className={`mt-3 inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                    isIncrease
                      ? "bg-[#e9f8ef] text-[#1e8748]"
                      : "bg-[#fef1ee] text-[#b14632]"
                  }`}
                >
                  {isIncrease ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" />
                  )}
                  {change}
                </p>
              </article>
            )
          )}
        </section>
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-[#3f5f66]">
            Charts Section
          </h2>
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <article className="group rounded-xl border border-[#d8e1e4] bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#b8d0d5] hover:shadow-lg">
              <h3 className="text-base font-semibold text-[#3f5f66] transition-colors duration-300 group-hover:text-[#2e5760]">
                Inventory Quantity by Product
              </h3>
              <div className="mt-4">
                {inventoryByProductData.length === 0 ? (
                  <p className="py-24 text-center text-sm text-[#6f8388]">
                    No product data available.
                  </p>
                ) : (
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="h-72 w-full transition-transform duration-300 group-hover:scale-[1.01]"
                  role="img"
                  aria-label="Product Inventory Line Chart"
                >
                  {yGridLines.map(({ y, value }) => (
                    <g key={value}>
                      <line
                        x1={paddingX}
                        y1={y}
                        x2={chartWidth - paddingX}
                        y2={y}
                        stroke="#e7eff1"
                        strokeWidth="1"
                      />
                      <text
                        x={paddingX - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill="#7a8f94"
                      >
                        {formatQuantity(value)}
                      </text>
                    </g>
                  ))}
                  <polyline
                    fill="none"
                    stroke="#6A9DA6"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={linePoints}
                    className="transition-colors duration-300 group-hover:stroke-[#4f8a94]"
                  />
                  {inventoryByProductData.map((item, index) => {
                    const x =
                      paddingX +
                      (index * innerWidth) /
                        Math.max(inventoryByProductData.length - 1, 1);
                    const y =
                      paddingTop +
                      ((maxQuantity - item.quantity) / quantityRange) *
                        innerHeight;
                    return (
                      <g key={`${item.fullLabel}-${index}`}>
                        <circle
                          cx={x}
                          cy={y}
                          r="4"
                          fill="#6A9DA6"
                          className="transition-colors duration-300 group-hover:fill-[#4f8a94]"
                        />
                        <text
                          x={x}
                          y={chartHeight - 12}
                          textAnchor="middle"
                          fontSize="10"
                          fill="#6f8388"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                )}
              </div>
            </article>

            <article className="group rounded-xl border border-[#d8e1e4] bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#b8d0d5] hover:shadow-lg">
              <h3 className="text-base font-semibold text-[#3f5f66] transition-colors duration-300 group-hover:text-[#2e5760]">
                Top Products by SKU Count
              </h3>
              {skuCountByProductData.length === 0 ? (
                <p className="py-24 text-center text-sm text-[#6f8388]">
                  No SKU data available.
                </p>
              ) : (
              <div className="mt-6 grid grid-cols-5 items-end gap-3">
                {skuCountByProductData.map((item) => {
                  const barHeight = `${(item.skuCount / maxSkuCount) * 100}%`;
                  return (
                    <div
                      key={item.product}
                      className="group/item flex h-56 flex-col items-center justify-end"
                    >
                      <span className="mb-2 text-xs font-medium text-[#3f5f66] transition-colors duration-300 group-hover/item:text-[#2e5760]">
                        {item.skuCount}
                      </span>
                      <div className="flex h-44 w-full items-end">
                        <div
                          className="w-full origin-bottom rounded-t-md bg-[#6A9DA6] transition-all duration-300 group-hover:bg-[#5f9099] group-hover/item:scale-y-105 group-hover/item:bg-[#4f7f88]"
                          style={{ height: barHeight }}
                        />
                      </div>
                      <span className="mt-2 text-xs text-[#6f8388] transition-colors duration-300 group-hover/item:text-[#3f5f66]">
                        {item.product}
                      </span>
                    </div>
                  );
                })}
              </div>
              )}
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
