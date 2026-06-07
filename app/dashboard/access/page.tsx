"use client";
import { useState } from "react";
import { X, Search } from "lucide-react";

type Role = "Super Admin" | "HR Admin" | "Manager" | "Employee";

interface User {
  id: string;
  name: string;
  empId: string;
  email: string;
  role: Role;
  lastLogin: string;
  status: "Active" | "Inactive";
}

const initUsers: User[] = [
  { id: "1", name: "Ravi Kumar", empId: "EMP003", email: "ravi.kumar@hrpulse.in", role: "Super Admin", lastLogin: "2026-05-23 09:12", status: "Active" },
  { id: "2", name: "Ananya Singh", empId: "EMP004", email: "ananya.singh@hrpulse.in", role: "HR Admin", lastLogin: "2026-05-23 09:45", status: "Active" },
  { id: "3", name: "Priya Patel", empId: "EMP002", email: "priya.patel@hrpulse.in", role: "Manager", lastLogin: "2026-05-23 08:55", status: "Active" },
  { id: "4", name: "Arjun Sharma", empId: "EMP001", email: "arjun.sharma@hrpulse.in", role: "Employee", lastLogin: "2026-05-22 17:30", status: "Active" },
  { id: "5", name: "Vikram Mehta", empId: "EMP005", email: "vikram.mehta@hrpulse.in", role: "Manager", lastLogin: "2026-05-21 10:20", status: "Active" },
  { id: "6", name: "Suresh Nair", empId: "EMP007", email: "suresh.nair@hrpulse.in", role: "Employee", lastLogin: "2026-05-23 09:00", status: "Active" },
  { id: "7", name: "Deepa Krishnan", empId: "EMP008", email: "deepa.krishnan@hrpulse.in", role: "Employee", lastLogin: "2026-05-22 18:10", status: "Active" },
  { id: "8", name: "Kavya Reddy", empId: "EMP006", email: "kavya.reddy@hrpulse.in", role: "Employee", lastLogin: "2026-05-23 08:40", status: "Active" },
];

const roleCards = [
  { role: "Super Admin", border: "border-purple-400", bg: "bg-purple-50", text: "text-purple-700", desc: "Full access to all modules including settings, access control, payroll, and system configuration.", count: 1 },
  { role: "HR Admin", border: "border-blue-400", bg: "bg-blue-50", text: "text-blue-700", desc: "Access to Hiring, Employees, Attendance, Leave management, and Compensation modules.", count: 2 },
  { role: "Manager", border: "border-green-400", bg: "bg-green-50", text: "text-green-700", desc: "Access to Team Goals, Leave Approval, and Attendance Visibility for their direct reports.", count: 2 },
];

const permissionModules = [
  { module: "Employee Management", perms: ["View", "Edit", "Delete"] },
  { module: "Recruitment", perms: ["View", "Edit"] },
  { module: "Attendance", perms: ["View", "Approve"] },
  { module: "Leave", perms: ["View", "Approve", "Override"] },
  { module: "Compensation", perms: ["View", "Edit"] },
  { module: "Reports", perms: ["View", "Download"] },
  { module: "Settings", perms: ["View", "Edit"] },
  { module: "Notifications", perms: ["Send"] },
];

export default function AccessPage() {
  const [users, setUsers] = useState<User[]>(initUsers);
  const [showPerms, setShowPerms] = useState<string | null>(null);
  const [permissions, setPermissions] = useState<Record<string, boolean>>({});
  const [roleEdits, setRoleEdits] = useState<Record<string, Role>>({});
  const [resetSearch, setResetSearch] = useState("");
  const [resetSuccess, setResetSuccess] = useState<string | null>(null);
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetSending, setResetSending] = useState(false);

  function togglePerm(key: string) {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function saveRole(userId: string) {
    if (roleEdits[userId]) {
      setUsers(users.map((u) => u.id === userId ? { ...u, role: roleEdits[userId] } : u));
    }
  }

  function handleReset(name: string) {
    setResetSuccess(name);
    setTimeout(() => setResetSuccess(null), 3000);
  }

  function handleEmailReset() {
    setResetError(null);
    const email = resetSearch.trim();
    if (!email) {
      setResetError("Please enter an email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setResetError("Invalid email address. Make sure it includes \"@\" and a domain (e.g. name@gmail.com).");
      return;
    }
    setResetSending(true);
    setTimeout(() => {
      setResetSending(false);
      setResetSuccess(email);
      setResetSearch("");
      setTimeout(() => setResetSuccess(null), 4000);
    }, 1500);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Access Control</h1>
        <p className="text-gray-500 text-sm mt-1">Manage roles, permissions and user access</p>
      </div>

      {/* Role Cards */}
      <div className="grid grid-cols-3 gap-4">
        {roleCards.map((r) => (
          <div key={r.role} className={`${r.bg} border-l-4 ${r.border} rounded-2xl p-5`}>
            <p className={`font-bold text-lg ${r.text}`}>{r.role}</p>
            <p className="text-xs text-gray-500 mt-1 mb-3">{r.desc}</p>
            <p className="text-xs text-gray-400">{r.count} user{r.count !== 1 ? "s" : ""} with this role</p>
            <button onClick={() => setShowPerms(r.role)} className="mt-3 px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 w-full">
              Manage Permissions
            </button>
          </div>
        ))}
      </div>

      {/* User Role Management Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-base font-semibold text-gray-900">User Role Management</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Employee</th>
                <th className="px-4 py-3 text-left">Emp ID</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Current Role</th>
                <th className="px-4 py-3 text-left">Last Login</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Change Role</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{u.empId}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      u.role === "Super Admin" ? "bg-purple-100 text-purple-700" :
                      u.role === "HR Admin" ? "bg-blue-100 text-blue-700" :
                      u.role === "Manager" ? "bg-green-100 text-green-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>{u.role}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{u.lastLogin}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">{u.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={roleEdits[u.id] || u.role}
                      onChange={(e) => setRoleEdits({ ...roleEdits, [u.id]: e.target.value as Role })}
                      className="px-2 py-1 rounded-lg border border-gray-200 text-xs focus:outline-none"
                    >
                      {(["Super Admin","HR Admin","Manager","Employee"] as Role[]).map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => saveRole(u.id)} className="px-3 py-1 bg-[#4F3CC9] text-white rounded-lg text-xs font-medium hover:bg-[#3d2fa8]">Save</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Password Reset Section */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-1">Password Reset</h2>
        <p className="text-xs text-gray-400 mb-4">Enter the employee&apos;s email address to send a password reset link.</p>
        {resetSuccess && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-green-50 border border-green-100 text-green-700 text-sm flex items-center gap-2">
            <span className="font-semibold">✓</span> Password reset email sent to <span className="font-medium">{resetSuccess}</span>
          </div>
        )}
        <div className="flex gap-3 max-w-lg">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Enter email address…"
              value={resetSearch}
              onChange={(e) => { setResetSearch(e.target.value); setResetError(null); }}
              onKeyDown={(e) => e.key === "Enter" && handleEmailReset()}
              className={`pl-8 pr-4 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 w-full transition ${resetError ? "border-red-400 focus:ring-red-300" : "border-gray-200 focus:ring-[#4F3CC9]"}`}
            />
          </div>
          <button
            onClick={handleEmailReset}
            disabled={resetSending}
            className="bg-[#4F3CC9] text-white rounded-xl px-5 py-2 text-sm font-medium disabled:opacity-60 whitespace-nowrap"
          >
            {resetSending ? "Sending…" : "Send Reset Email"}
          </button>
        </div>
        {resetError && (
          <p className="mt-2 text-xs text-red-500 flex items-center gap-1">
            <span>⚠</span> {resetError}
          </p>
        )}
      </div>

      {/* Manage Permissions Modal */}
      {showPerms && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Permissions — {showPerms}</h2>
              <button onClick={() => setShowPerms(null)}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {permissionModules.map(({ module, perms }) => (
                <div key={module} className="bg-gray-50 rounded-xl px-4 py-3">
                  <p className="text-sm font-medium text-gray-800 mb-2">{module}</p>
                  <div className="flex gap-3 flex-wrap">
                    {perms.map((p) => {
                      const key = `${module}-${p}`;
                      return (
                        <label key={p} className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={permissions[key] !== undefined ? permissions[key] : true}
                            onChange={() => togglePerm(key)}
                            className="rounded accent-[#4F3CC9]"
                          />
                          <span className="text-xs text-gray-600">{p}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <button onClick={() => setShowPerms(null)} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Save Permissions</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
