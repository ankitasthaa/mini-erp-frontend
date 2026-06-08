import "./App.css";
import Login from "./components/pages/Login";
import Registration from "./components/pages/Registration";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Landing from "./components/pages/Landing";
import Dashboard from "./components/admin-pages/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import Product from "./components/admin-pages/Product";
import AddProduct from "./components/admin-pages/AddProduct";
import Sales from "./components/admin-pages/Sales";
import Customers from "./components/admin-pages/Customers";
import Settings from "./components/admin-pages/Settings";
import Sku from "./components/admin-pages/Sku";
import AddSku from "./components/admin-pages/AddSku";
import ProductSkuList from "./components/admin-pages/ProductSkuList";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="w-full flex-1">
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Landing />} />
          </Route>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/registration" element={<Registration />} />
          </Route>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/product" element={<Product />} />
            <Route path="/AddProduct" element={<AddProduct />} />
            <Route path="/sku" element={<Sku />} />
            <Route
              path="/sku/product/:productId"
              element={<ProductSkuList />}
            />
            <Route path="/AddSku" element={<AddSku />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
