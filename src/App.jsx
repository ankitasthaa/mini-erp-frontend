import "./App.css";
import Login from "./components/pages/Login";
import Registration from "./components/pages/Registration";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Landing from "./components/pages/Landing";
import Dashboard from "./components/pages/Dashboard";
import AdminLayout from "./layouts/AdminLayout";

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
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
