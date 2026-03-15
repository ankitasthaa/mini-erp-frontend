import {
  DollarSign,
  Package,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";

const analyticsCards = [
  {
    title: "Total Products",
    metric: "128 items",
    subtext: "Products currently listed",
    change: "+8.4% vs last month",
    isIncrease: true,
    Icon: Package,
  },
  {
    title: "Total Orders",
    metric: "356 orders",
    subtext: "Orders processed this month",
    change: "+5.1% vs last month",
    isIncrease: true,
    Icon: ShoppingCart,
  },
  {
    title: "Revenue This Month",
    metric: "Rs 4,52,000",
    subtext: "Gross revenue for current month (NPR)",
    change: "+12.9% vs last month",
    isIncrease: true,
    Icon: DollarSign,
  },
  {
    title: "Low Stock Items",
    metric: "7 products",
    subtext: "Products near reorder threshold",
    change: "-2.0% vs last month",
    isIncrease: false,
    Icon: TriangleAlert,
  },
];

const monthlySalesData = [
  { month: "Jan", revenue: 338000 },
  { month: "Feb", revenue: 352000 },
  { month: "Mar", revenue: 365000 },
  { month: "Apr", revenue: 379000 },
  { month: "May", revenue: 392500 },
  { month: "Jun", revenue: 404000 },
  { month: "Jul", revenue: 418500 },
  { month: "Aug", revenue: 431000 },
  { month: "Sep", revenue: 427000 },
  { month: "Oct", revenue: 445000 },
  { month: "Nov", revenue: 461000 },
  { month: "Dec", revenue: 478500 },
];

const ordersByProductData = [
  { product: "Wai Wai", orders: 128 },
  { product: "Biscuits", orders: 94 },
  { product: "Dairy Milk", orders: 116 },
  { product: "Lays Chips", orders: 82 },
  { product: "DDC Milk", orders: 57 },
];

export default function Dashboard() {
  const chartWidth = 680;
  const chartHeight = 260;
  const paddingX = 44;
  const paddingTop = 20;
  const paddingBottom = 42;
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingTop - paddingBottom;
  const maxRevenue = Math.max(...monthlySalesData.map((item) => item.revenue));
  const minRevenue = Math.min(...monthlySalesData.map((item) => item.revenue));
  const revenueRange = Math.max(maxRevenue - minRevenue, 1);
  const formatRevenue = (value) =>
    `Rs ${value.toLocaleString("en-NP", { maximumFractionDigits: 0 })}`;
  const linePoints = monthlySalesData
    .map((item, index) => {
      const x =
        paddingX +
        (index * innerWidth) / Math.max(monthlySalesData.length - 1, 1);
      const y =
        paddingTop + ((maxRevenue - item.revenue) / revenueRange) * innerHeight;
      return `${x},${y}`;
    })
    .join(" ");

  const yGridLines = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4;
    const y = paddingTop + ratio * innerHeight;
    const value = Math.round(maxRevenue - ratio * revenueRange);
    return { y, value };
  });

  const maxOrders = Math.max(...ordersByProductData.map((item) => item.orders));

  return (
    <div className="min-h-screen w-full pt-4">
      <div className="w-full p-4">
        <h1 className="text-3xl font-bold">Mini ERP Dashboard</h1>
        <h3 className="text-sm pt-2 text-[#4e4e4e]">
          Monitor business performance, track inventory levels, and analyze
          sales activity across your operations.
        </h3>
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
                Monthly Sales Overview
              </h3>
              <div className="mt-4">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="h-72 w-full transition-transform duration-300 group-hover:scale-[1.01]"
                  role="img"
                  aria-label="Monthly Sales Trend Line Chart"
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
                        {formatRevenue(value)}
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
                  {monthlySalesData.map((item, index) => {
                    const x =
                      paddingX +
                      (index * innerWidth) /
                        Math.max(monthlySalesData.length - 1, 1);
                    const y =
                      paddingTop +
                      ((maxRevenue - item.revenue) / revenueRange) *
                        innerHeight;
                    return (
                      <g key={item.month}>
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
                          {item.month}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </article>

            <article className="group rounded-xl border border-[#d8e1e4] bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#b8d0d5] hover:shadow-lg">
              <h3 className="text-base font-semibold text-[#3f5f66] transition-colors duration-300 group-hover:text-[#2e5760]">
                Top Selling Products
              </h3>
              <div className="mt-6 grid grid-cols-5 items-end gap-3">
                {ordersByProductData.map((item) => {
                  const barHeight = `${(item.orders / maxOrders) * 100}%`;
                  return (
                    <div
                      key={item.product}
                      className="group/item flex h-56 flex-col items-center justify-end"
                    >
                      <span className="mb-2 text-xs font-medium text-[#3f5f66] transition-colors duration-300 group-hover/item:text-[#2e5760]">
                        {item.orders}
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
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
