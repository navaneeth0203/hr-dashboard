"use client";
import { useState } from "react";
import {
  DollarSign, TrendingUp, Clock, CheckCircle, Download,
  Eye, EyeOff, CreditCard, X, Info,
} from "lucide-react";

interface PaySlip {
  id: string;
  period: string;
  type: "Regular" | "Off-Cycle";
  workDays: number;
  gross: number;
  deduction: number;
  tds: number;
  net: number;
  offCycleNonTaxable: number;
  totalPay: number;
  earnings: { label: string; amount: number }[];
  deductions: { label: string; amount: number }[];
}

const PAY_SLIPS: Record<string, PaySlip[]> = {
  "FY 2025-26": [
    {
      id: "ps1", period: "Mar 2026", type: "Off-Cycle", workDays: 26,
      gross: 31000, deduction: 3250, tds: 1250, net: 26500, offCycleNonTaxable: 2000, totalPay: 28500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Special Allowance", amount: 8000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps2", period: "Mar 2026", type: "Regular", workDays: 26,
      gross: 31000, deduction: 3250, tds: 1250, net: 26500, offCycleNonTaxable: 0, totalPay: 26500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Performance Bonus", amount: 8000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps3", period: "Feb 2026", type: "Regular", workDays: 24,
      gross: 29000, deduction: 3250, tds: 1250, net: 24500, offCycleNonTaxable: 0, totalPay: 24500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Performance Bonus", amount: 6000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps4", period: "Jan 2026", type: "Regular", workDays: 26,
      gross: 28000, deduction: 3250, tds: 1250, net: 23500, offCycleNonTaxable: 0, totalPay: 23500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Performance Bonus", amount: 5000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps5", period: "Dec 2025", type: "Regular", workDays: 27,
      gross: 35000, deduction: 3250, tds: 1250, net: 30500, offCycleNonTaxable: 0, totalPay: 30500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Year-End Bonus", amount: 12000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps6", period: "Nov 2025", type: "Regular", workDays: 25,
      gross: 27000, deduction: 3250, tds: 1250, net: 22500, offCycleNonTaxable: 0, totalPay: 22500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Incentive", amount: 4000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps7", period: "Oct 2025", type: "Off-Cycle", workDays: 27,
      gross: 26500, deduction: 3250, tds: 1250, net: 21000, offCycleNonTaxable: 1500, totalPay: 22500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Spot Award", amount: 3500 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps8", period: "Oct 2025", type: "Regular", workDays: 27,
      gross: 25000, deduction: 3250, tds: 1250, net: 20500, offCycleNonTaxable: 0, totalPay: 20500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Attendance Allowance", amount: 2000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
    {
      id: "ps9", period: "Sep 2025", type: "Regular", workDays: 26,
      gross: 25000, deduction: 3250, tds: 1250, net: 20500, offCycleNonTaxable: 0, totalPay: 20500,
      earnings: [{ label: "Basic Salary", amount: 15000 }, { label: "HRA", amount: 6000 }, { label: "Transport Allowance", amount: 2000 }, { label: "Attendance Allowance", amount: 2000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1800 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1250 }],
    },
  ],
  "FY 2024-25": [
    {
      id: "ps10", period: "Mar 2025", type: "Regular", workDays: 26,
      gross: 23000, deduction: 3000, tds: 1100, net: 18900, offCycleNonTaxable: 0, totalPay: 18900,
      earnings: [{ label: "Basic Salary", amount: 13000 }, { label: "HRA", amount: 5200 }, { label: "Transport Allowance", amount: 1800 }, { label: "Incentive", amount: 3000 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1560 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1240 }],
    },
    {
      id: "ps11", period: "Feb 2025", type: "Regular", workDays: 24,
      gross: 21500, deduction: 3000, tds: 1100, net: 17400, offCycleNonTaxable: 0, totalPay: 17400,
      earnings: [{ label: "Basic Salary", amount: 13000 }, { label: "HRA", amount: 5200 }, { label: "Transport Allowance", amount: 1800 }, { label: "Incentive", amount: 1500 }],
      deductions: [{ label: "Provident Fund (PF)", amount: 1560 }, { label: "Professional Tax", amount: 200 }, { label: "Income Tax (TDS)", amount: 1240 }],
    },
  ],
};

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function numberToWords(n: number): string {
  const ones = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const tens = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
  if (n === 0) return "Zero Rupees Only";
  function helper(num: number): string {
    if (num === 0) return "";
    if (num < 20) return ones[num] + " ";
    if (num < 100) return tens[Math.floor(num/10)] + " " + (num%10 ? ones[num%10] + " " : "");
    if (num < 1000) return ones[Math.floor(num/100)] + " Hundred " + helper(num%100);
    if (num < 100000) return helper(Math.floor(num/1000)) + "Thousand " + helper(num%1000);
    if (num < 10000000) return helper(Math.floor(num/100000)) + "Lakh " + helper(num%100000);
    return helper(Math.floor(num/10000000)) + "Crore " + helper(n%10000000);
  }
  return helper(n).trim() + " Rupees Only";
}

export default function CompensationPage() {
  const [fy, setFy] = useState("FY 2025-26");
  const [masked, setMasked] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [viewSlip, setViewSlip] = useState<PaySlip | null>(null);

  const slips = PAY_SLIPS[fy] ?? [];
  const allSelected = slips.length > 0 && selected.length === slips.length;
  const val = (n: number) => masked ? "••••••" : fmt(n);

  function toggleAll() {
    setSelected(allSelected ? [] : slips.map((s) => s.id));
  }
  function toggleOne(id: string) {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }

  function buildSlipHtml(slip: PaySlip): string {
    const year = slip.period.includes("2026") ? "2026" : "2025";
    const maxRows = Math.max(slip.earnings.length, slip.deductions.length);
    const rows = Array.from({ length: maxRows }).map((_, i) => `
      <tr>
        <td style="border:1px solid #bbb;padding:6px 10px;font-size:11px;">${slip.earnings[i]?.label ?? ""}</td>
        <td style="border:1px solid #bbb;padding:6px 10px;text-align:right;font-size:11px;">${slip.earnings[i] ? slip.earnings[i].amount.toLocaleString("en-IN") : ""}</td>
        <td style="border:1px solid #bbb;padding:6px 10px;font-size:11px;">${slip.deductions[i]?.label ?? ""}</td>
        <td style="border:1px solid #bbb;padding:6px 10px;text-align:right;font-size:11px;">${slip.deductions[i] ? slip.deductions[i].amount.toLocaleString("en-IN") : ""}</td>
      </tr>`).join("");

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Salary Slip - ${slip.period} ${year}</title>
  <style>
    @page { size: A4; margin: 15mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; font-size: 11px; color: #111; background: #fff; }
    table { width: 100%; border-collapse: collapse; }
    td { vertical-align: middle; }
    .logo-box { background: #4F3CC9; color: #fff; font-weight: 800; font-size: 18px; padding: 10px 14px; border-radius: 6px; display: inline-block; line-height: 1.2; }
    .section-title { font-size: 13px; font-weight: bold; text-align: center; padding: 7px; background: #f0f0f0; }
    .th { font-weight: bold; background: #efefef; padding: 6px 10px; border: 1px solid #bbb; font-size: 11px; }
    .total-row { font-weight: bold; background: #efefef; }
    .footer { margin-top: 18px; font-size: 9px; color: #888; text-align: center; border-top: 1px solid #ddd; padding-top: 8px; }
    @media print {
      body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <!-- Auto-print on load -->
  <script>
    window.addEventListener('load', function() {
      setTimeout(function() { window.print(); }, 400);
    });
  </script>

  <table style="border:1px solid #bbb; border-collapse:collapse; margin-bottom:0;">
    <tr>
      <td style="border:1px solid #bbb; padding:12px; width:130px; text-align:center;">
        <div class="logo-box">HR<br>Pulse</div>
      </td>
      <td style="border:1px solid #bbb; padding:10px; text-align:center;">
        <div style="font-weight:bold; font-size:12px;">Office Address : Plot No 5, East Wing, Ground Floor, Financial District,</div>
        <div style="font-size:11px; margin-top:2px;">Nanakramguda, Serilingampalle (M), Hyderabad – 500032, Telangana, India</div>
        <div style="font-weight:bold; font-size:11px; margin-top:4px;">Business Unit : HR Pulse Technologies Pvt. Ltd.</div>
      </td>
    </tr>
    <tr>
      <td colspan="2" class="section-title" style="border:1px solid #bbb;">Salary Slip for ${slip.period} – ${year}</td>
    </tr>
  </table>

  <table style="border-collapse:collapse; border-top:none;">
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px; width:33%;"><span style="color:#666;">Employee Name : </span><strong>Arjun Sharma</strong></td>
      <td style="border:1px solid #bbb; padding:5px 10px; width:33%;"><span style="color:#666;">Employee Type : </span><strong>Full Time</strong></td>
      <td style="border:1px solid #bbb; padding:5px 10px; width:34%;"><span style="color:#666;">Employee Code : </span><strong>EMP001</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Designation: </span><strong>Senior Engineer</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Duration: </span><strong>1st ${slip.period} ${year} to ${slip.workDays}th ${slip.period} ${year}</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Department: </span><strong>Engineering</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">No of Days in the Month: </span><strong>${slip.workDays}</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Date of Joining: </span><strong>10-03-2022</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Working Days: </span><strong>${slip.workDays}</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Provident Fund: </span><strong>PYHYD0012345</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">ESIC Number: </span><strong>N.A.</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Current Office Location: </span><strong>HR Pulse – Bengaluru, Karnataka</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Increment Arrear Days: </span><strong>0</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">Total Arrear Days: </span><strong>0</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">LOP: </span><strong>0</strong></td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">UAN No: </span><strong>100123456789</strong></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"><span style="color:#666;">PAN No: </span><strong>ABCDE1234F</strong></td>
    </tr>
  </table>

  <table style="border-collapse:collapse; border-top:none; margin-top:0;">
    <tr>
      <td colspan="2" class="th" style="text-align:center; width:50%;">Earnings</td>
      <td colspan="2" class="th" style="text-align:center; width:50%;">Deductions</td>
    </tr>
    <tr>
      <td class="th">Components</td>
      <td class="th" style="text-align:right;">Amount (Rs.)</td>
      <td class="th">Common Deductions</td>
      <td class="th" style="text-align:right;">Amount (Rs.)</td>
    </tr>
    ${rows}
    <tr class="total-row">
      <td style="border:1px solid #bbb; padding:6px 10px; font-size:11px;">Gross Earning (A)</td>
      <td style="border:1px solid #bbb; padding:6px 10px; text-align:right; font-size:11px;">${slip.gross.toLocaleString("en-IN")}</td>
      <td style="border:1px solid #bbb; padding:6px 10px; font-size:11px;">Total Deductions (B)</td>
      <td style="border:1px solid #bbb; padding:6px 10px; text-align:right; font-size:11px;">${slip.deduction.toLocaleString("en-IN")}</td>
    </tr>
    <tr>
      <td style="border:1px solid #bbb; padding:6px 10px; font-weight:bold; font-size:11px;">Net Pay (A – B)</td>
      <td style="border:1px solid #bbb; padding:6px 10px; text-align:right; font-weight:bold; font-size:11px;">${slip.net.toLocaleString("en-IN")}</td>
      <td rowspan="2" style="border:1px solid #bbb; padding:6px 10px;"></td>
      <td rowspan="2" style="border:1px solid #bbb; padding:6px 10px;"></td>
    </tr>
    <tr class="total-row">
      <td style="border:1px solid #bbb; padding:6px 10px; font-size:11px;">Total Pay</td>
      <td style="border:1px solid #bbb; padding:6px 10px; text-align:right; font-size:11px;">${slip.totalPay.toLocaleString("en-IN")}</td>
    </tr>
    <tr>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px;"></td>
      <td colspan="2" style="border:1px solid #bbb; padding:5px 10px; font-style:italic; color:#555; font-size:10px;">${numberToWords(slip.totalPay)}</td>
    </tr>
  </table>

  <div class="footer">This is a system-generated salary slip and does not require a physical signature. &nbsp;|&nbsp; HR Pulse Technologies Pvt. Ltd. &nbsp;|&nbsp; ${slip.period} ${year}</div>
</body>
</html>`;
  }

  function downloadSlip(slip: PaySlip) {
    const html = buildSlipHtml(slip);
    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) { alert("Please allow pop-ups for this site to download payslips."); return; }
    win.document.open();
    win.document.write(html);
    win.document.close();
  }

  const latestSlip = slips.find((s) => s.type === "Regular") ?? slips[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Compensation</h1>
        <p className="text-gray-500 text-sm mt-1">View your salary, payslips and payment details.</p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Current Salary",    val: "₹25,000",   sub: "Per month",      icon: <DollarSign size={15} className="text-[#4F3CC9]" />,   bg: "bg-purple-50" },
          { label: "Last Net Pay",      val: "₹26,500",   sub: "Mar 2026",       icon: <CheckCircle size={15} className="text-green-600" />,   bg: "bg-green-50"  },
          { label: "Total TDS (YTD)",   val: "₹10,500",   sub: "FY 2025-26",     icon: <TrendingUp size={15} className="text-orange-500" />,   bg: "bg-orange-50" },
          { label: "Pending Payments",  val: "₹0",        sub: "No pending",     icon: <Clock size={15} className="text-yellow-500" />,        bg: "bg-yellow-50" },
          { label: "Total Pay (YTD)",   val: "₹2,09,000", sub: "Sep 25–Mar 26",  icon: <CreditCard size={15} className="text-blue-500" />,     bg: "bg-blue-50"   },
        ].map(({ label, val, sub, icon, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gray-500">{label}</span>
              <div className={`w-8 h-8 rounded-xl ${bg} flex items-center justify-center`}>{icon}</div>
            </div>
            <p className="text-xl font-bold text-gray-900">{val}</p>
            <p className="text-xs text-gray-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Pay Slips Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Table Header Row */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <h2 className="font-semibold text-gray-900 text-base">Pay Slips for {fy}</h2>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">Currency: INR</span>
          </div>
          <div className="flex items-center gap-2">
            {/* FY Selector */}
            <select
              value={fy}
              onChange={(e) => { setFy(e.target.value); setSelected([]); }}
              className="border border-gray-200 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-[#4F3CC9]"
            >
              {Object.keys(PAY_SLIPS).map((f) => <option key={f}>{f}</option>)}
            </select>
            {/* Toggle mask */}
            <button onClick={() => setMasked((m) => !m)} className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">
              {masked ? <Eye size={14} /> : <EyeOff size={14} />}
              {masked ? "Show" : "Hide"}
            </button>
            {/* Yearly Pay Slips download */}
            <button
              onClick={() => slips.forEach(downloadSlip)}
              className="flex items-center gap-1.5 bg-[#4F3CC9] text-white rounded-xl px-4 py-1.5 text-sm font-medium hover:bg-[#3d2fa3]"
            >
              <Download size={14} /> Yearly Pay Slips
            </button>
          </div>
        </div>

        <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">For Period</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">Type</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">Days</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide">Gross</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide">Deduction</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide">TDS</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide">Net</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide" style={{maxWidth:"90px"}}>
                  <span className="flex items-center gap-1 leading-tight">Off-Cycle<br/>Non-Taxable <Info size={11} className="text-gray-400 shrink-0" /></span>
                </th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">Total Pay</th>
                <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {slips.map((slip) => (
                <tr key={slip.id} className={`hover:bg-[#F5F3FF] transition-colors ${viewSlip?.id === slip.id ? "bg-[#EDE9FF]/40" : ""}`}>
                  <td className="px-3 py-2.5 font-medium text-gray-900 whitespace-nowrap text-sm">{slip.period}</td>
                  <td className="px-3 py-2.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${slip.type === "Regular" ? "bg-blue-50 text-blue-700" : "bg-orange-50 text-orange-700"}`}>
                      {slip.type}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-gray-700">{slip.workDays}</td>
                  <td className="px-3 py-2.5 text-gray-800 font-medium whitespace-nowrap">{val(slip.gross)}</td>
                  <td className="px-3 py-2.5 text-red-600 whitespace-nowrap">{val(slip.deduction)}</td>
                  <td className="px-3 py-2.5 text-orange-600 whitespace-nowrap">{val(slip.tds)}</td>
                  <td className="px-3 py-2.5 text-gray-800 font-medium whitespace-nowrap">{val(slip.net)}</td>
                  <td className="px-3 py-2.5 text-gray-600" style={{maxWidth:"90px"}}>{slip.offCycleNonTaxable > 0 ? val(slip.offCycleNonTaxable) : <span className="text-gray-300">—</span>}</td>
                  <td className="px-3 py-2.5 font-bold text-[#4F3CC9] whitespace-nowrap">{val(slip.totalPay)}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-1.5 whitespace-nowrap">
                      <button onClick={() => downloadSlip(slip)} className="flex items-center gap-1 bg-gray-900 text-white text-xs px-2.5 py-1 rounded-lg font-medium hover:bg-gray-700">
                        <Download size={11} /> Download
                      </button>
                      <button onClick={() => setViewSlip(viewSlip?.id === slip.id ? null : slip)} className="text-xs text-[#4F3CC9] font-semibold hover:underline px-1">
                        {viewSlip?.id === slip.id ? "Close" : "View"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>

      {/* Formal Salary Slip Modal */}
      {viewSlip && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setViewSlip(null)}>
          <div className="bg-white w-full max-w-3xl shadow-2xl rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>

            {/* Action bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 border-b border-gray-200">
              <p className="text-xs text-gray-500 font-medium">Salary Slip — {viewSlip.period} ({viewSlip.type})</p>
              <div className="flex items-center gap-2">
                <button onClick={() => { downloadSlip(viewSlip); }} className="flex items-center gap-1.5 bg-[#4F3CC9] text-white text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-[#3d2fa3]">
                  <Download size={12} /> Download
                </button>
                <button onClick={() => setViewSlip(null)} className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500"><X size={16} /></button>
              </div>
            </div>

            {/* Salary Slip Document */}
            <div className="p-4 text-xs font-sans" style={{ fontFamily: "Arial, sans-serif" }}>

              {/* Company Header */}
              <table className="w-full border border-gray-400 border-collapse mb-0">
                <tbody>
                  <tr>
                    <td className="border border-gray-400 p-3 w-32 align-middle">
                      <div className="w-20 h-10 bg-[#4F3CC9] rounded flex items-center justify-center text-white font-bold text-sm">HR<br/>Pulse</div>
                    </td>
                    <td className="border border-gray-400 p-3 text-center">
                      <p className="font-semibold text-gray-800 text-xs">Office Address : Plot No 5, East Wing, Ground Floor, Financial District,</p>
                      <p className="text-gray-700 text-xs">Nanakramguda, Serilingampalle (M), Hyderabad - 500032, Telangana, India</p>
                      <p className="font-semibold text-gray-800 text-xs mt-0.5">Business Unit : HR Pulse Technologies</p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={2} className="border border-gray-400 py-2 text-center font-bold text-sm text-gray-900">
                      Salary Slip for {viewSlip.period} - {viewSlip.period.includes("2026") ? "2026" : "2025"}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Employee Info Grid */}
              <table className="w-full border border-gray-400 border-collapse border-t-0">
                <tbody>
                  {[
                    [
                      { label: "Employee Name", value: "Arjun Sharma", bold: true },
                      { label: "Employee Type", value: "Full Time", bold: true },
                      { label: "Employee Code", value: "EMP001", bold: true },
                    ],
                    [
                      { label: "Designation", value: "Senior Engineer", bold: true, span: 1 },
                      { label: "Duration", value: `1st ${viewSlip.period}, ${new Date().getFullYear()} to ${viewSlip.workDays}th ${viewSlip.period}, ${new Date().getFullYear()}`, bold: true, span: 2 },
                    ],
                    [
                      { label: "Department", value: "Engineering", bold: true },
                      { label: "No of Days in the Month", value: String(viewSlip.workDays), bold: false, span: 2 },
                    ],
                    [
                      { label: "Date of Joining", value: "10-03-2022", bold: true },
                      { label: "Working Days", value: String(viewSlip.workDays), bold: false, span: 2 },
                    ],
                    [
                      { label: "Provident Fund", value: "PYHYD00" + "12345", bold: true },
                      { label: "ESIC Number", value: "N.A.", bold: false, span: 2 },
                    ],
                    [
                      { label: "Current Office Location", value: "HR Pulse - Bengaluru, Karnataka", bold: true },
                      { label: "Increment Arrear Days", value: "0", bold: false, span: 2 },
                    ],
                    [
                      { label: "Total Arrear Days", value: "0", bold: false },
                      { label: "LOP", value: "0", bold: false, span: 2 },
                    ],
                    [
                      { label: "UAN No", value: "1001" + "23456789", bold: true },
                      { label: "PAN No", value: "ABCDE1234F", bold: true, span: 2 },
                    ],
                  ].map((row, ri) => (
                    <tr key={ri}>
                      {row.length === 3 ? (
                        <>
                          <td className="border border-gray-400 px-2 py-1 w-1/3"><span className="text-gray-500">{row[0].label} : </span><span className={row[0].bold ? "font-bold text-gray-900" : "text-gray-800"}>{row[0].value}</span></td>
                          <td className="border border-gray-400 px-2 py-1 w-1/3"><span className="text-gray-500">{row[1].label} : </span><span className={row[1].bold ? "font-bold text-gray-900" : "text-gray-800"}>{row[1].value}</span></td>
                          <td className="border border-gray-400 px-2 py-1 w-1/3"><span className="text-gray-500">{row[2].label} : </span><span className={row[2].bold ? "font-bold text-gray-900" : "text-gray-800"}>{row[2].value}</span></td>
                        </>
                      ) : (
                        <>
                          <td className="border border-gray-400 px-2 py-1 w-1/3"><span className="text-gray-500">{row[0].label} : </span><span className={row[0].bold ? "font-bold text-gray-900" : "text-gray-800"}>{row[0].value}</span></td>
                          <td className="border border-gray-400 px-2 py-1" colSpan={2}><span className="text-gray-500">{row[1].label} : </span><span className={row[1].bold ? "font-bold text-gray-900" : "text-gray-800"}>{row[1].value}</span></td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Earnings & Deductions */}
              <table className="w-full border border-gray-400 border-collapse border-t-0">
                <thead>
                  <tr>
                    <td colSpan={2} className="border border-gray-400 py-1 text-center font-bold text-gray-900 bg-gray-50 w-1/2">Earnings</td>
                    <td colSpan={2} className="border border-gray-400 py-1 text-center font-bold text-gray-900 bg-gray-50 w-1/2">Deductions</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-2 py-1 font-bold text-gray-800">Components</td>
                    <td className="border border-gray-400 px-2 py-1 font-bold text-gray-800 text-right">Amount (Rs.)</td>
                    <td className="border border-gray-400 px-2 py-1 font-bold text-gray-800">Common Deductions</td>
                    <td className="border border-gray-400 px-2 py-1 font-bold text-gray-800 text-right">Amount (Rs.)</td>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: Math.max(viewSlip.earnings.length, viewSlip.deductions.length) }).map((_, i) => (
                    <tr key={i}>
                      <td className="border border-gray-400 px-2 py-1 text-gray-800">{viewSlip.earnings[i]?.label ?? ""}</td>
                      <td className="border border-gray-400 px-2 py-1 text-right text-gray-900">{viewSlip.earnings[i] ? viewSlip.earnings[i].amount.toLocaleString("en-IN") : ""}</td>
                      <td className="border border-gray-400 px-2 py-1 text-gray-800">{viewSlip.deductions[i]?.label ?? ""}</td>
                      <td className="border border-gray-400 px-2 py-1 text-right text-gray-900">{viewSlip.deductions[i] ? viewSlip.deductions[i].amount.toLocaleString("en-IN") : ""}</td>
                    </tr>
                  ))}
                  {/* Totals */}
                  <tr className="font-bold bg-gray-50">
                    <td className="border border-gray-400 px-2 py-1">Gross Earning (A)</td>
                    <td className="border border-gray-400 px-2 py-1 text-right">{viewSlip.gross.toLocaleString("en-IN")}</td>
                    <td className="border border-gray-400 px-2 py-1">Total Deductions (B)</td>
                    <td className="border border-gray-400 px-2 py-1 text-right">{viewSlip.deduction.toLocaleString("en-IN")}</td>
                  </tr>
                  <tr className="font-bold">
                    <td className="border border-gray-400 px-2 py-1">Net Pay (A - B)</td>
                    <td className="border border-gray-400 px-2 py-1 text-right">{viewSlip.net.toLocaleString("en-IN")}</td>
                    <td className="border border-gray-400 px-2 py-1" rowSpan={2}></td>
                    <td className="border border-gray-400 px-2 py-1 text-right" rowSpan={2}></td>
                  </tr>
                  <tr className="font-bold bg-gray-50">
                    <td className="border border-gray-400 px-2 py-1">Total Pay</td>
                    <td className="border border-gray-400 px-2 py-1 text-right">{viewSlip.totalPay.toLocaleString("en-IN")}</td>
                  </tr>
                  {/* Amount in words */}
                  <tr>
                    <td colSpan={2} className="border border-gray-400 px-2 py-1 text-gray-500 text-xs italic"></td>
                    <td colSpan={2} className="border border-gray-400 px-2 py-1 text-gray-700 italic text-xs">
                      {numberToWords(viewSlip.totalPay)}
                    </td>
                  </tr>
                </tbody>
              </table>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
