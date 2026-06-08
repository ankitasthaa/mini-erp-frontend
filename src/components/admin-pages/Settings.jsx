import {
  Bell,
  Building2,
  CheckCircle2,
  Clock3,
  Globe2,
  KeyRound,
  Mail,
  Palette,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import { createElement, useMemo, useState } from "react";

const defaultSettings = {
  companyName: "MiniERP Trading",
  adminName: "ERP Admin",
  adminEmail: "admin@minierp.com",
  phone: "+977 9800000000",
  currency: "NPR",
  timezone: "Asia/Kathmandu",
  language: "English",
  lowStockThreshold: "10",
  invoicePrefix: "INV",
  defaultTax: "13",
};

const initialToggles = {
  stockAlerts: true,
  dailySummary: true,
  salesNotifications: true,
  twoFactorAuth: false,
  autoBackup: true,
};

const settingSections = [
  {
    title: "Company Profile",
    description: "Core identity used across reports, invoices, and records.",
    Icon: Building2,
    fields: [
      { label: "Company Name", name: "companyName", type: "text" },
      { label: "Primary Phone", name: "phone", type: "tel" },
      { label: "Admin Name", name: "adminName", type: "text" },
      { label: "Admin Email", name: "adminEmail", type: "email" },
    ],
  },
  {
    title: "System Defaults",
    description: "Set the operating defaults for inventory and billing.",
    Icon: SlidersHorizontal,
    fields: [
      { label: "Currency", name: "currency", type: "select" },
      { label: "Timezone", name: "timezone", type: "select" },
      { label: "Language", name: "language", type: "select" },
      { label: "Low Stock Threshold", name: "lowStockThreshold", type: "number" },
      { label: "Invoice Prefix", name: "invoicePrefix", type: "text" },
      { label: "Default Tax Rate (%)", name: "defaultTax", type: "number" },
    ],
  },
];

const toggleOptions = [
  {
    key: "stockAlerts",
    title: "Low Stock Alerts",
    description: "Notify admins when inventory drops below the threshold.",
    Icon: Bell,
  },
  {
    key: "dailySummary",
    title: "Daily Summary Email",
    description: "Send a compact daily overview of products, SKUs, and sales.",
    Icon: Mail,
  },
  {
    key: "salesNotifications",
    title: "Sales Notifications",
    description: "Show alerts when new sales records are created.",
    Icon: CheckCircle2,
  },
  {
    key: "twoFactorAuth",
    title: "Two Factor Authentication",
    description: "Add an extra verification step for admin sign-ins.",
    Icon: KeyRound,
  },
  {
    key: "autoBackup",
    title: "Automatic Backup",
    description: "Keep a scheduled copy of important ERP records.",
    Icon: ShieldCheck,
  },
];

const activityItems = [
  "Inventory alerts are checked every morning at 9:00 AM.",
  "Backups are scheduled after daily sales closing.",
  "Admin access follows the selected security preferences.",
];

function SelectField({ id, value, onChange }) {
  const optionsByField = {
    currency: ["NPR", "USD", "INR"],
    timezone: ["Asia/Kathmandu", "UTC", "Asia/Kolkata"],
    language: ["English", "Nepali", "Hindi"],
  };

  return (
    <select
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      className="mt-1 w-full rounded-md border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#2b4950] outline-none transition-colors focus:border-[#6A9DA6] focus:ring-2 focus:ring-[#dfecef]"
    >
      {optionsByField[id].map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export default function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [toggles, setToggles] = useState(initialToggles);
  const [saveMessage, setSaveMessage] = useState("");

  const activeToggleCount = useMemo(
    () => Object.values(toggles).filter(Boolean).length,
    [toggles]
  );

  const summaryCards = [
    {
      label: "Business Profile",
      value: settings.companyName,
      detail: settings.adminEmail,
      Icon: UserRound,
    },
    {
      label: "Regional Setup",
      value: settings.currency,
      detail: settings.timezone,
      Icon: Globe2,
    },
    {
      label: "Alert Rules",
      value: `${activeToggleCount}/5 active`,
      detail: `${settings.lowStockThreshold} unit stock threshold`,
      Icon: Bell,
    },
    {
      label: "Brand Theme",
      value: "Teal Admin",
      detail: "Matches MiniERP interface",
      Icon: Palette,
    },
  ];

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setSaveMessage("");
    setSettings((previous) => ({ ...previous, [name]: value }));
  };

  const handleToggleChange = (key) => {
    setSaveMessage("");
    setToggles((previous) => ({ ...previous, [key]: !previous[key] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaveMessage("Settings saved for this session.");
  };

  return (
    <div className="min-h-screen w-full">
      <div className="w-full p-4 sm:p-6 lg:p-8">
        <section className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Settings</h1>
              <p className="pt-2 text-sm text-[#4e4e4e]">
                Configure your ERP workspace, notifications, access rules, and
                business defaults from one place.
              </p>
            </div>
            <div className="rounded-full border border-[#c8d9dd] bg-white px-4 py-2 text-sm font-medium text-[#3f5f66] shadow-sm">
              Workspace: Admin
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map(({ label, value, detail, Icon }) => (
            <article
              key={label}
              className="group rounded-xl border border-[#d8e1e4] bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#b8d0d5] hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#6f8388]">{label}</p>
                  <p className="mt-2 text-xl font-bold text-[#2b4950]">
                    {value}
                  </p>
                </div>
                <span className="rounded-lg bg-[#edf3f4] p-2 text-[#6A9DA6] transition-all duration-300 group-hover:bg-[#dfecef] group-hover:scale-105">
                  {createElement(Icon, { className: "h-4 w-4" })}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#6f8388]">{detail}</p>
            </article>
          ))}
        </section>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            {settingSections.map(({ title, description, Icon, fields }) => (
              <section
                key={title}
                className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex items-start gap-3 border-b border-[#e2ebee] pb-4">
                  <span className="rounded-lg bg-[#edf3f4] p-2 text-[#6A9DA6]">
                    {createElement(Icon, { className: "h-5 w-5" })}
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-[#3f5f66]">
                      {title}
                    </h2>
                    <p className="mt-1 text-sm text-[#6f8388]">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {fields.map(({ label, name, type }) => (
                    <div key={name}>
                      <label
                        htmlFor={name}
                        className="block text-sm font-medium text-[#3f5f66]"
                      >
                        {label}
                      </label>
                      {type === "select" ? (
                        <SelectField
                          id={name}
                          value={settings[name]}
                          onChange={handleFieldChange}
                        />
                      ) : (
                        <input
                          id={name}
                          name={name}
                          type={type}
                          min={type === "number" ? "0" : undefined}
                          value={settings[name]}
                          onChange={handleFieldChange}
                          className="mt-1 w-full rounded-md border border-[#c8d9dd] bg-white px-3 py-2 text-sm text-[#2b4950] outline-none transition-colors placeholder:text-[#9fb3b8] focus:border-[#6A9DA6] focus:ring-2 focus:ring-[#dfecef]"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-3 border-b border-[#e2ebee] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-[#3f5f66]">
                    Notifications & Security
                  </h2>
                  <p className="mt-1 text-sm text-[#6f8388]">
                    Choose which admin alerts and safety controls should stay
                    active.
                  </p>
                </div>
                <span className="rounded-full bg-[#e9f8ef] px-3 py-1 text-xs font-medium text-[#1e8748]">
                  {activeToggleCount} enabled
                </span>
              </div>

              <div className="mt-5 grid gap-3">
                {toggleOptions.map(({ key, title, description, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleToggleChange(key)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl border border-[#edf3f4] bg-[#fbfdfd] p-4 text-left transition-all hover:border-[#c8d9dd] hover:bg-[#f3f8f9]"
                  >
                    <span className="flex items-start gap-3">
                      <span className="rounded-lg bg-[#edf3f4] p-2 text-[#6A9DA6]">
                        {createElement(Icon, { className: "h-4 w-4" })}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[#3f5f66]">
                          {title}
                        </span>
                        <span className="mt-1 block text-xs text-[#6f8388]">
                          {description}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`flex h-6 w-11 items-center rounded-full p-1 transition-colors ${
                        toggles[key] ? "bg-[#6A9DA6]" : "bg-[#c8d9dd]"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-full bg-white transition-transform ${
                          toggles[key] ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-[#d8e1e4] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-[#edf3f4] p-2 text-[#6A9DA6]">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-[#3f5f66]">
                    Operations Schedule
                  </h2>
                  <p className="text-sm text-[#6f8388]">
                    Current automation overview.
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {activityItems.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[#edf3f4] bg-[#fbfdfd] p-3 text-sm text-[#3f5f66]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#d8e1e4] bg-[#f8fbfc] p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-semibold text-[#3f5f66]">
                Save Settings
              </h2>
              <p className="mt-2 text-sm text-[#6f8388]">
                Review the workspace defaults before applying them to this ERP
                session.
              </p>
              {saveMessage ? (
                <p className="mt-4 rounded-lg bg-[#e9f8ef] px-3 py-2 text-sm font-medium text-[#1e8748]">
                  {saveMessage}
                </p>
              ) : null}
              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#6A9DA6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5b8b93]"
              >
                <Save className="h-4 w-4" />
                Save Changes
              </button>
            </section>
          </aside>
        </form>
      </div>
    </div>
  );
}
