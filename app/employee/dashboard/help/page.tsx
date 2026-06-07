"use client";
import { useState } from "react";
import {
  MessageSquare,
  Phone,
  AlertTriangle,
  X,
  CheckCircle,
  Clock,
  ChevronRight,
} from "lucide-react";

type QueryStatus = "Open" | "Resolved" | "In Progress";

const initialQueries = [
  {
    id: "QRY-001",
    subject: "Salary slip not reflecting incentive",
    category: "Payroll",
    status: "Resolved" as QueryStatus,
    raisedOn: "May 10, 2026",
    response:
      "Incentive has been updated. Please check your May payslip.",
  },
  {
    id: "QRY-002",
    subject: "Leave balance discrepancy",
    category: "Leave",
    status: "In Progress" as QueryStatus,
    raisedOn: "May 18, 2026",
    response: "Under review by HR team.",
  },
  {
    id: "QRY-003",
    subject: "WFH policy clarification",
    category: "General",
    status: "Open" as QueryStatus,
    raisedOn: "May 22, 2026",
    response: "",
  },
];

const statusBadge = (status: QueryStatus) => {
  switch (status) {
    case "Resolved":
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
          <CheckCircle size={11} /> Resolved
        </span>
      );
    case "In Progress":
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
          <Clock size={11} /> In Progress
        </span>
      );
    case "Open":
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
          <ChevronRight size={11} /> Open
        </span>
      );
  }
};

type ModalType = "query" | "contact" | "report" | null;

export default function HelpPage() {
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const [queries, setQueries] = useState(initialQueries);
  const [queryForm, setQueryForm] = useState({
    subject: "",
    category: "General",
    description: "",
  });
  const [reportForm, setReportForm] = useState({
    subject: "",
    description: "",
  });

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `QRY-${String(queries.length + 1).padStart(3, "0")}`;
    setQueries([
      ...queries,
      {
        id: newId,
        subject: queryForm.subject,
        category: queryForm.category,
        status: "Open",
        raisedOn: new Date().toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        response: "",
      },
    ]);
    setOpenModal(null);
    setQueryForm({ subject: "", category: "General", description: "" });
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenModal(null);
    setReportForm({ subject: "", description: "" });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
        <p className="text-gray-500 text-sm mt-1">
          Raise queries, contact HR, or report issues.
        </p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-3 gap-4">
        {/* Raise HR Query */}
        <button
          onClick={() => setOpenModal("query")}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-left hover:shadow-md transition-all hover:border-[#4F3CC9] group"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center mb-4 group-hover:bg-[#EDE9FF] transition-colors">
            <MessageSquare size={22} className="text-[#4F3CC9]" />
          </div>
          <h3 className="font-bold text-gray-900">Raise HR Query</h3>
          <p className="text-sm text-gray-500 mt-1">
            Submit a question or concern to the HR team.
          </p>
        </button>

        {/* Contact HR */}
        <button
          onClick={() => setOpenModal("contact")}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-left hover:shadow-md transition-all hover:border-blue-400 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
            <Phone size={22} className="text-blue-600" />
          </div>
          <h3 className="font-bold text-gray-900">Contact HR</h3>
          <p className="text-sm text-gray-500 mt-1">
            Get direct contact details for the HR department.
          </p>
        </button>

        {/* Report Issue */}
        <button
          onClick={() => setOpenModal("report")}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-left hover:shadow-md transition-all hover:border-orange-400 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center mb-4 group-hover:bg-orange-50 transition-colors">
            <AlertTriangle size={22} className="text-orange-500" />
          </div>
          <h3 className="font-bold text-gray-900">Report Issue</h3>
          <p className="text-sm text-gray-500 mt-1">
            Report a technical or workplace issue.
          </p>
        </button>
      </div>

      {/* My Queries Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">My Queries</h2>
          <button
            onClick={() => setOpenModal("query")}
            className="text-sm text-[#4F3CC9] font-medium hover:underline"
          >
            + New Query
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F3FF]">
                {[
                  "Query ID",
                  "Subject",
                  "Category",
                  "Status",
                  "Raised On",
                  "Response",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs font-semibold text-gray-500 px-6 py-3 uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {queries.map((q) => (
                <tr key={q.id} className="hover:bg-[#F5F3FF] transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium text-[#4F3CC9]">
                    {q.id}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 max-w-[200px] truncate">
                    {q.subject}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EDE9FF] text-[#4F3CC9] text-xs font-medium">
                      {q.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">{statusBadge(q.status)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {q.raisedOn}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-[200px] truncate">
                    {q.response || (
                      <span className="text-gray-300 italic">
                        Awaiting response
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Raise HR Query Modal */}
      {openModal === "query" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                Raise HR Query
              </h2>
              <button
                onClick={() => setOpenModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={handleQuerySubmit}
              className="px-6 py-5 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter subject..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9]"
                  value={queryForm.subject}
                  onChange={(e) =>
                    setQueryForm({ ...queryForm, subject: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Category
                </label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9]"
                  value={queryForm.category}
                  onChange={(e) =>
                    setQueryForm({ ...queryForm, category: e.target.value })
                  }
                >
                  <option>Leave</option>
                  <option>Payroll</option>
                  <option>Attendance</option>
                  <option>General</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your query in detail..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9] resize-none"
                  value={queryForm.description}
                  onChange={(e) =>
                    setQueryForm({ ...queryForm, description: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenModal(null)}
                  className="flex-1 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#4F3CC9] text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#3d2fa3]"
                >
                  Submit Query
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contact HR Modal */}
      {openModal === "contact" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Contact HR</h2>
              <button
                onClick={() => setOpenModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <div className="px-6 py-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                  SJ
                </div>
                <div>
                  <p className="text-base font-bold text-gray-900">
                    Sarah Johnson
                  </p>
                  <p className="text-sm text-gray-500">HR Manager</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Email", value: "hr@company.com" },
                  { label: "Phone", value: "+91 98765 43210" },
                  {
                    label: "Office Hours",
                    value: "Mon–Fri, 9:00 AM – 6:00 PM",
                  },
                  {
                    label: "Location",
                    value: "HR Cabin, 3rd Floor, HR Pulse HQ",
                  },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 p-3 bg-[#F5F3FF] rounded-xl"
                  >
                    <div className="w-24 flex-shrink-0">
                      <p className="text-xs text-gray-400">{label}</p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setOpenModal(null)}
                className="mt-5 w-full border border-gray-200 text-gray-700 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Issue Modal */}
      {openModal === "report" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Report Issue</h2>
              <button
                onClick={() => setOpenModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <form
              onSubmit={handleReportSubmit}
              className="px-6 py-5 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Issue Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="Briefly describe the issue..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9]"
                  value={reportForm.subject}
                  onChange={(e) =>
                    setReportForm({ ...reportForm, subject: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Provide detailed information about the issue..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9] resize-none"
                  value={reportForm.description}
                  onChange={(e) =>
                    setReportForm({
                      ...reportForm,
                      description: e.target.value,
                    })
                  }
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenModal(null)}
                  className="flex-1 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-orange-500 text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-orange-600"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
