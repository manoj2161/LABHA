import { useState } from "react";
import {
  Bell,
  BellRing,
  Check,
  ChevronRight,
  Clock,
  Database,
  Download,
  IndianRupee,
  Laptop,
  LockKeyhole,
  Moon,
  Palette,
  Save,
  ShieldCheck,
  Sun,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext.jsx";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Notification preferences
const initialNotifications = [
  {
    id: "dailySummary",
    title: "Daily spending summary",
    description: "Receive a summary of your daily expenses.",
    enabled: true,
  },
  {
    id: "budgetWarnings",
    title: "Budget limit warnings",
    description: "Get notified when you approach your budget limit.",
    enabled: true,
  },
  {
    id: "recurringPayments",
    title: "Upcoming recurring payments",
    description: "Get reminders before scheduled payments.",
    enabled: true,
  },
  {
    id: "lentMoney",
    title: "Expected repayments",
    description: "Reminders for money you expect to receive.",
    enabled: true,
  },
  {
    id: "borrowedMoney",
    title: "Pending repayments",
    description: "Reminders for money you need to repay.",
    enabled: true,
  },
  {
    id: "lowBalance",
    title: "Low account balance",
    description: "Get notified when an account balance is low.",
    enabled: true,
  },
];

// Reusable section heading
function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3 mb-5">
      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Icon size={20} />
      </div>

      <div>
        <h2 className="text-base font-semibold text-on-surface">{title}</h2>

        <p className="text-xs text-on-surface-variant mt-1">{description}</p>
      </div>
    </div>
  );
}

// Reusable toggle switch
function Toggle({ enabled, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`w-11 h-6 rounded-full p-1 transition-colors shrink-0 ${
        enabled ? "bg-primary" : "bg-outline-variant"
      }`}
    >
      <span
        className={`block w-4 h-4 rounded-full bg-white transition-transform ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

// Reusable settings row
function SettingsRow({ title, description, children, last = false }) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 ${
        last ? "" : "border-b border-outline-variant"
      }`}
    >
      <div>
        <p className="text-sm font-medium text-on-surface">{title}</p>

        <p className="text-xs text-on-surface-variant mt-1">{description}</p>
      </div>

      {children}
    </div>
  );
}

// Main Settings page
export default function Settings() {
  const { user } = useAuth();

  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const [currency, setCurrency] = useState("INR");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [theme, setTheme] = useState("light");
  const [timeout, setTimeout] = useState("30");

  const [notifications, setNotifications] = useState(initialNotifications);
  const [browserNotifications, setBrowserNotifications] = useState(false);

  const [saved, setSaved] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Update individual notification preferences
  function updateNotification(id, enabled) {
    setNotifications((previous) =>
      previous.map((item) => (item.id === id ? { ...item, enabled } : item)),
    );
  }

  // Save frontend preferences
  function handleSave() {
    const preferences = {
      fullName,
      email,
      currency,
      dateFormat,
      theme,
      timeout,
      notifications,
      browserNotifications,
    };

    localStorage.setItem("labha-settings", JSON.stringify(preferences));

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  }

  // Request browser notification permission
  async function handleBrowserNotifications(enabled) {
    if (!enabled) {
      setBrowserNotifications(false);
      return;
    }

    if (!("Notification" in window)) {
      alert("Your browser does not support notifications.");
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      setBrowserNotifications(true);
    } else {
      setBrowserNotifications(false);
      alert("Browser notification permission was not granted.");
    }
  }

  // Change password placeholder
  function handlePasswordChange(event) {
    event.preventDefault();

    if (newPassword.length < 8) {
      alert("Your new password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert("Password change will be connected to the backend later.");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordModal(false);
  }

  // Download current settings as JSON
  function downloadSettings() {
    const preferences = {
      fullName,
      email,
      currency,
      dateFormat,
      theme,
      timeout,
      notifications,
      browserNotifications,
    };

    const blob = new Blob([JSON.stringify(preferences, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "labha-settings-backup.json";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Page heading */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-on-surface">Settings</h1>

            <p className="text-sm text-on-surface-variant mt-1">
              Manage your account and application preferences.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition active:scale-95"
          >
            {saved ? <Check size={17} /> : <Save size={17} />}
            {saved ? "Saved" : "Save Changes"}
          </button>
        </div>
      </ScrollReveal>

      {/* Profile settings */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={UserRound}
            title="Profile Information"
            description="Manage your personal account information."
          />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-semibold">
              {(fullName || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="text-base font-semibold text-on-surface">
                {fullName || "Your Name"}
              </p>

              <p className="text-sm text-on-surface-variant mt-1">
                {email || "Your email address"}
              </p>

              <p className="text-xs text-on-surface-variant mt-2">
                Profile picture support can be added later.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-on-surface-variant mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your name"
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-on-surface-variant mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Appearance */}
      <ScrollReveal delay={150}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={Palette}
            title="Appearance"
            description="Customize how LABHA looks on your device."
          />

          <SettingsRow
            title="Theme"
            description="Choose your preferred application appearance."
          >
            <div className="flex items-center gap-2">
              {[
                { value: "light", label: "Light", icon: Sun },
                { value: "dark", label: "Dark", icon: Moon },
                { value: "system", label: "System", icon: Laptop },
              ].map((item) => {
                const Icon = item.icon;
                const active = theme === item.value;

                return (
                  <button
                    key={item.value}
                    onClick={() => setTheme(item.value)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </SettingsRow>

          <SettingsRow
            title="Currency"
            description="Default currency used throughout LABHA."
          >
            <select
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className="w-full sm:w-48 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
            >
              <option value="INR">INR - Indian Rupee (₹)</option>
              <option value="USD">USD - US Dollar ($)</option>
              <option value="EUR">EUR - Euro (€)</option>
              <option value="GBP">GBP - British Pound (£)</option>
            </select>
          </SettingsRow>

          <SettingsRow
            title="Date Format"
            description="Choose how dates appear in the application."
            last
          >
            <select
              value={dateFormat}
              onChange={(event) => setDateFormat(event.target.value)}
              className="w-full sm:w-48 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </SettingsRow>
        </section>
      </ScrollReveal>

      {/* Notifications */}
      <ScrollReveal delay={200}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={BellRing}
            title="Notifications"
            description="Choose which financial alerts you want to receive."
          />

          <SettingsRow
            title="Browser Notifications"
            description="Allow LABHA to send notifications through your browser."
          >
            <Toggle
              enabled={browserNotifications}
              onChange={handleBrowserNotifications}
            />
          </SettingsRow>

          <div className="mt-4">
            <h3 className="text-sm font-semibold text-on-surface mb-1">
              Notification Types
            </h3>

            <p className="text-xs text-on-surface-variant mb-2">
              Manage individual financial notifications.
            </p>

            {notifications.map((item, index) => (
              <SettingsRow
                key={item.id}
                title={item.title}
                description={item.description}
                last={index === notifications.length - 1}
              >
                <Toggle
                  enabled={item.enabled}
                  onChange={(value) => updateNotification(item.id, value)}
                />
              </SettingsRow>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Security */}
      <ScrollReveal delay={250}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={ShieldCheck}
            title="Security & Privacy"
            description="Manage your account security preferences."
          />

          <SettingsRow
            title="Change Password"
            description="Update your account password."
          >
            <button
              onClick={() => setShowPasswordModal(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <LockKeyhole size={15} />
              Change Password
            </button>
          </SettingsRow>

          <SettingsRow
            title="Automatic Logout"
            description="Automatically log out after a period of inactivity."
            last
          >
            <select
              value={timeout}
              onChange={(event) => setTimeout(event.target.value)}
              className="w-full sm:w-48 px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="120">2 hours</option>
              <option value="0">Never</option>
            </select>
          </SettingsRow>
        </section>
      </ScrollReveal>

      {/* Data management */}
      <ScrollReveal delay={300}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={Database}
            title="Data Management"
            description="Manage your financial data and backups."
          />

          <SettingsRow
            title="Download Settings"
            description="Download a copy of your current application preferences."
          >
            <button
              onClick={downloadSettings}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <Download size={15} />
              Download
            </button>
          </SettingsRow>

          <SettingsRow
            title="Complete Data Backup"
            description="Download a backup of your accounts, transactions, budgets and other records."
          >
            <button
              onClick={() =>
                alert(
                  "Complete financial backup will be connected to the backend later.",
                )
              }
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <Database size={15} />
              Backup Data
            </button>
          </SettingsRow>

          <SettingsRow
            title="Restore Backup"
            description="Restore your financial records from a previous backup."
            last
          >
            <button
              onClick={() =>
                alert(
                  "Backup restoration will be implemented with backend validation.",
                )
              }
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <Download size={15} />
              Restore
            </button>
          </SettingsRow>
        </section>
      </ScrollReveal>

      {/* Danger zone */}
      <ScrollReveal delay={350}>
        <section className="bg-surface-container-lowest border border-red-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
              <Trash2 size={20} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-red-600">
                Danger Zone
              </h2>

              <p className="text-xs text-on-surface-variant mt-1">
                Actions that affect your LABHA account and data.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-on-surface">
                Delete Account
              </p>

              <p className="text-xs text-on-surface-variant mt-1">
                Permanently delete your account and associated financial data.
              </p>
            </div>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2.5 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-50 transition"
            >
              Delete Account
            </button>
          </div>
        </section>
      </ScrollReveal>

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition active:scale-95"
        >
          {saved ? <Check size={17} /> : <Save size={17} />}
          {saved ? "Changes Saved" : "Save All Changes"}
        </button>
      </div>

      {/* Change password modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-semibold text-on-surface">
                  Change Password
                </h2>

                <p className="text-xs text-on-surface-variant mt-1">
                  Enter your current and new password.
                </p>
              </div>

              <button
                onClick={() => setShowPasswordModal(false)}
                className="p-2 rounded-lg hover:bg-surface-container text-on-surface-variant"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              {[
                {
                  label: "Current Password",
                  value: currentPassword,
                  setter: setCurrentPassword,
                },
                {
                  label: "New Password",
                  value: newPassword,
                  setter: setNewPassword,
                },
                {
                  label: "Confirm New Password",
                  value: confirmPassword,
                  setter: setConfirmPassword,
                },
              ].map((item) => (
                <div key={item.label}>
                  <label className="block text-xs font-medium text-on-surface-variant mb-2">
                    {item.label}
                  </label>

                  <input
                    type="password"
                    required
                    value={item.value}
                    onChange={(event) => item.setter(event.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
                  />
                </div>
              ))}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete account confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-xl p-5 shadow-xl">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-4">
              <Trash2 size={22} />
            </div>

            <h2 className="text-lg font-semibold text-on-surface">
              Delete your account?
            </h2>

            <p className="text-sm text-on-surface-variant mt-2 leading-6">
              This action would permanently remove your account and financial
              records. This confirmation is only a frontend demonstration;
              account deletion is not connected yet.
            </p>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  alert(
                    "Account deletion will be connected to the backend later.",
                  );
                }}
                className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
