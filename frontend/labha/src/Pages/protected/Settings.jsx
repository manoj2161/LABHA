import { useEffect, useState } from "react";
import {
  Check,
  Database,
  Download,
  LockKeyhole,
  Moon,
  Palette,
  Save,
  ShieldCheck,
  Sun,
  Laptop,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext.jsx";
import api from "../../api/axios.js";
import ScrollReveal from "../../components/common/ScrollReveal.jsx";

// Default notification preferences
const initialNotifications = {
  dailySummary: true,
  budgetWarnings: true,
  recurringPayments: true,
  repaymentReminders: true,
  lowBalance: true,
};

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

  const [currency, setCurrency] = useState("INR");
  const [theme, setTheme] = useState("system");
  const [notifications, setNotifications] = useState(initialNotifications);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [deletePassword, setDeletePassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [modalError, setModalError] = useState("");

  // Fetch settings from backend
  useEffect(() => {
    async function fetchSettings() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/settings");

        const settings = response.data.settings;

        setCurrency(settings?.currency || "INR");
        setTheme(settings?.theme || "system");

        setNotifications({
          ...initialNotifications,
          ...settings?.notifications,
        });
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load your settings.",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  // Update individual notification preference
  function updateNotification(id, enabled) {
    setNotifications((previous) => ({
      ...previous,
      [id]: enabled,
    }));
  }

  // Save settings to backend
  async function handleSave() {
    try {
      setSaving(true);
      setError("");
      setSuccessMessage("");
      setSaved(false);

      const response = await api.put("/settings", {
        currency,
        theme,
        notifications,
      });

      const settings = response.data.settings;

      setCurrency(settings.currency);
      setTheme(settings.theme);
      setNotifications({
        ...initialNotifications,
        ...settings.notifications,
      });

      setSaved(true);
      setSuccessMessage("Settings saved successfully.");

      setTimeout(() => {
        setSaved(false);
        setSuccessMessage("");
      }, 2500);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to save your settings.",
      );
    } finally {
      setSaving(false);
    }
  }

  // Download settings as JSON
  function downloadSettings() {
    const preferences = {
      currency,
      theme,
      notifications,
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

  // Download complete financial backup
  async function downloadBackup() {
    try {
      setError("");

      const response = await api.get("/backup");

      const backup = response.data.backup;

      const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "labha-complete-backup.json";
      link.click();

      URL.revokeObjectURL(url);

      setSuccessMessage("Backup downloaded successfully.");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to download your backup.",
      );
    }
  }

  // Change account password
  async function handlePasswordChange(event) {
    event.preventDefault();

    setModalError("");

    if (newPassword.length < 8) {
      setModalError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setModalError("New password and confirm password do not match.");
      return;
    }

    try {
      setPasswordLoading(true);

      const response = await api.put("/password/change", {
        currentPassword,
        newPassword,
      });

      setShowPasswordModal(false);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setSuccessMessage(
        response.data.message || "Password changed successfully.",
      );
    } catch (error) {
      setModalError(
        error.response?.data?.message || "Unable to change your password.",
      );
    } finally {
      setPasswordLoading(false);
    }
  }

  // Permanently delete account
  async function handleDeleteAccount(event) {
    event.preventDefault();

    setModalError("");

    if (!deletePassword) {
      setModalError("Please enter your password.");
      return;
    }

    try {
      setDeleteLoading(true);

      await api.delete("/account-deletion", {
        data: {
          password: deletePassword,
        },
      });

      // Reload the application after the backend clears the cookie.
      window.location.href = "/auth?mode=login";
    } catch (error) {
      setModalError(
        error.response?.data?.message || "Unable to delete your account.",
      );
    } finally {
      setDeleteLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-on-surface-variant">
        Loading settings...
      </div>
    );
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
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition active:scale-95 disabled:opacity-60"
          >
            {saved ? <Check size={17} /> : <Save size={17} />}
            {saving ? "Saving..." : saved ? "Saved" : "Save Changes"}
          </button>
        </div>
      </ScrollReveal>

      {/* Error and success messages */}
      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm">
          {successMessage}
        </div>
      )}

      {/* Profile information */}
      <ScrollReveal delay={100}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={UserRound}
            title="Profile Information"
            description="Your registered account information."
          />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-semibold">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="text-base font-semibold text-on-surface">
                {user?.name || "Your Name"}
              </p>

              <p className="text-sm text-on-surface-variant mt-1">
                {user?.email || "Your email address"}
              </p>

              <p className="text-xs text-on-surface-variant mt-2">
                Profile editing is not currently supported.
              </p>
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
            last
          >
            <div className="flex flex-wrap items-center gap-2">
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
                    type="button"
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
            last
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
              <option value="CAD">CAD - Canadian Dollar ($)</option>
              <option value="AUD">AUD - Australian Dollar ($)</option>
            </select>
          </SettingsRow>
        </section>
      </ScrollReveal>

      {/* Notifications */}
      <ScrollReveal delay={200}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={ShieldCheck}
            title="Notifications"
            description="Choose which financial alerts you want to receive."
          />

          {[
            {
              id: "dailySummary",
              title: "Daily spending summary",
              description: "Receive a summary of your daily expenses.",
            },
            {
              id: "budgetWarnings",
              title: "Budget limit warnings",
              description: "Get notified when you approach your budget limit.",
            },
            {
              id: "recurringPayments",
              title: "Upcoming recurring payments",
              description: "Get reminders before scheduled payments.",
            },
            {
              id: "repaymentReminders",
              title: "Repayment reminders",
              description: "Get reminders about pending repayments.",
            },
            {
              id: "lowBalance",
              title: "Low account balance",
              description: "Get notified when an account balance is low.",
            },
          ].map((item, index, array) => (
            <SettingsRow
              key={item.id}
              title={item.title}
              description={item.description}
              last={index === array.length - 1}
            >
              <Toggle
                enabled={notifications[item.id]}
                onChange={(value) => updateNotification(item.id, value)}
              />
            </SettingsRow>
          ))}
        </section>
      </ScrollReveal>

      {/* Security */}
      <ScrollReveal delay={250}>
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
          <SectionHeading
            icon={ShieldCheck}
            title="Security & Privacy"
            description="Manage your account security."
          />

          <SettingsRow
            title="Change Password"
            description="Update your account password."
            last
          >
            <button
              type="button"
              onClick={() => {
                setModalError("");
                setShowPasswordModal(true);
              }}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <LockKeyhole size={15} />
              Change Password
            </button>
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
            description="Download your current application preferences."
          >
            <button
              type="button"
              onClick={downloadSettings}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <Download size={15} />
              Download
            </button>
          </SettingsRow>

          <SettingsRow
            title="Complete Data Backup"
            description="Download your accounts, transactions, budgets and other records."
          >
            <button
              type="button"
              onClick={downloadBackup}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
            >
              <Database size={15} />
              Backup Data
            </button>
          </SettingsRow>

          <SettingsRow
            title="Restore Backup"
            description="Backup restoration is not currently supported."
            last
          >
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-outline-variant text-sm text-on-surface-variant opacity-50 cursor-not-allowed"
            >
              <Download size={15} />
              Restore Unavailable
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
              type="button"
              onClick={() => {
                setModalError("");
                setShowDeleteModal(true);
              }}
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
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition active:scale-95 disabled:opacity-60"
        >
          {saved ? <Check size={17} /> : <Save size={17} />}
          {saving ? "Saving..." : saved ? "Changes Saved" : "Save All Changes"}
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
                type="button"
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

              {modalError && (
                <p className="text-sm text-red-600">{modalError}</p>
              )}

              <button
                type="submit"
                disabled={passwordLoading}
                className="w-full py-3 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition disabled:opacity-60"
              >
                {passwordLoading ? "Updating..." : "Update Password"}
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
              This permanently deletes your account and all associated financial
              records. This action cannot be undone.
            </p>

            <form onSubmit={handleDeleteAccount}>
              <label className="block text-xs font-medium text-on-surface-variant mt-5 mb-2">
                Enter your password to confirm
              </label>

              <input
                type="password"
                required
                value={deletePassword}
                onChange={(event) => setDeletePassword(event.target.value)}
                placeholder="Your current password"
                className="w-full px-3 py-2.5 rounded-lg border border-outline-variant bg-transparent text-sm text-on-surface outline-none focus:border-primary"
              />

              {modalError && (
                <p className="text-sm text-red-600 mt-3">{modalError}</p>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeletePassword("");
                    setModalError("");
                  }}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-sm text-on-surface hover:bg-surface-container transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={deleteLoading}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition disabled:opacity-60"
                >
                  {deleteLoading ? "Deleting..." : "Delete Permanently"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
