import { ChevronDown, ChevronRight, Database, MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function Menu({
  onToggle,
  isOpen,
  onClose,
  onLogoClick,
  logoTo = "/",
}) {
  const location = useLocation();
  const menuWidth = "max(15rem, 20vw)";
  const baseMenuItemClass =
    "block rounded-md px-3 py-2 text-sm font-medium transition-colors";
  const inactiveMenuItemClass = "hover:bg-[#edf3f4] hover:text-[#6A9DA6]";
  const activeMenuItemClass = "bg-[#edf3f4] text-[#6A9DA6]";
  const menuItems = [
    { label: "Dashboard", to: "/dashboard" },
    {
      label: "Product",
      to: "/product",
      children: [{ label: "SKU", to: "/sku" }],
    },
    { label: "Sales", to: "/sales" },
    { label: "Customers", to: "/customers" },
    { label: "Settings", to: "/settings" },
  ];
  const isSkuPageActive =
    location.pathname === "/sku" || location.pathname.startsWith("/sku/");
  const isProductSectionActive =
    location.pathname === "/product" ||
    location.pathname.startsWith("/product/") ||
    location.pathname === "/AddProduct" ||
    location.pathname.startsWith("/AddProduct/") ||
    isSkuPageActive;
  const [manualProductOpenPath, setManualProductOpenPath] = useState(null);
  const isProductOpen =
    isSkuPageActive || manualProductOpenPath === location.pathname;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div className="relative flex items-center justify-start text-[#608e97]">
      {!isOpen ? (
        <button
          type="button"
          onClick={onToggle}
          className="cursor-pointer text-[#608e97] transition-colors hover:bg-[#f3f8f9]"
        >
          <MenuIcon />
        </button>
      ) : null}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen border-r bg-white text-[#6a9da6b8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        }`}
        style={{ width: menuWidth }}
      >
        <div className="relative flex h-20 items-center justify-between px-6 bg-[#F8F8F8] border-b">
          <Link
            to={logoTo}
            className="flex items-center gap-1 py-2 text-[#6A9DA6]"
            onClick={onLogoClick}
          >
            <Database className="h-7 w-7" strokeWidth={2.5} />
            <span className="text-2xl font-bold">MINIERP</span>
          </Link>
          <button
            type="button"
            onClick={onToggle}
            className="cursor-pointer text-[#608e97] transition-colors hover:bg-[#f3f8f9]"
          >
            <MenuIcon />
          </button>
        </div>
        <nav className="px-6 py-6">
          <ul className="space-y-2 text-[#3f5f66]">
            {menuItems.map(({ label, to, children }) => (
              <li key={label}>
                {children?.length ? (
                  <>
                    <div
                      className={`flex items-center gap-1 rounded-md ${
                        isProductSectionActive ? "bg-[#edf3f4]" : ""
                      }`}
                    >
                      <NavLink
                        to={to}
                        end
                        className={({ isActive }) =>
                          `${baseMenuItemClass} flex-1 ${
                            isActive || isProductSectionActive
                              ? activeMenuItemClass
                              : inactiveMenuItemClass
                          }`
                        }
                      >
                        {label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() =>
                          setManualProductOpenPath((prev) =>
                            prev === location.pathname
                              ? null
                              : location.pathname
                          )
                        }
                        aria-label={
                          isProductOpen
                            ? "Collapse product menu"
                            : "Expand product menu"
                        }
                        className="rounded-md p-2 text-[#3f5f66] transition-colors hover:bg-[#edf3f4] hover:text-[#6A9DA6]"
                      >
                        {isProductOpen ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {isProductOpen ? (
                      <ul className="ml-3 mt-1 space-y-1 border-l border-[#e2ebee] pl-3">
                        {children.map((child) => (
                          <li key={child.label}>
                            <NavLink
                              to={child.to}
                              end
                              className={({ isActive }) =>
                                `${baseMenuItemClass} ${
                                  isActive
                                    ? activeMenuItemClass
                                    : inactiveMenuItemClass
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : to ? (
                  <NavLink
                    to={to}
                    end
                    className={({ isActive }) =>
                      `${baseMenuItemClass} ${
                        isActive ? activeMenuItemClass : inactiveMenuItemClass
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ) : (
                  <span className="block rounded-md px-3 py-2 text-sm font-medium">
                    {label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
