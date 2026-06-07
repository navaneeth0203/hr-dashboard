"use client";
import { useState } from "react";
import { Eye, Pencil, Trash2, X, Plus, Search, User, Briefcase, FileText, Upload, Download, Rows3 } from "lucide-react";

type EmployeeStatus = "Active" | "On Leave" | "Probation" | "Exited";
type WorkMode = "Remote" | "On-site" | "Hybrid";
type EmpType = "Full-Time" | "Intern" | "Contract";

interface Employee {
  id: string;
  name: string;
  designation: string;
  department: string;
  workMode: WorkMode;
  employmentType: EmpType;
  doj: string;
  status: EmployeeStatus;
  email: string;
  phone: string;
  emergencyContact: string;
  emergencyName: string;
  reportingManager: string;
  gender: string;
  dob: string;
  bloodGroup: string;
  personalEmail: string;
  currentAddress: string;
  permanentAddress: string;
  documents: { name: string; status: "Uploaded" | "Pending" }[];
  // Extended fields
  nationality: string;
  maritalStatus: string;
  fatherSpouseName: string;
  alternatePhone: string;
  city: string;
  state: string;
  pinCode: string;
  branch: string;
  shift: string;
  ctc: string;
  noticePeriod: string;
  probationEndDate: string;
  panNumber: string;
  aadharNumber: string;
  pfNumber: string;
  uanNumber: string;
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  highestQualification: string;
  institution: string;
  yearOfPassing: string;
  specialization: string;
  skills: string;
}

const empDefaults = {
  nationality: "Indian", maritalStatus: "Single", fatherSpouseName: "",
  alternatePhone: "", city: "", state: "", pinCode: "",
  branch: "Bengaluru HQ", shift: "9AM–6PM", ctc: "", noticePeriod: "30 Days", probationEndDate: "",
  panNumber: "", aadharNumber: "", pfNumber: "", uanNumber: "",
  bankName: "", accountHolderName: "", accountNumber: "", ifscCode: "",
  highestQualification: "Bachelor's", institution: "", yearOfPassing: "", specialization: "", skills: "",
};

const initialEmployees: Employee[] = [
  {
    ...empDefaults,
    id: "EMP001", name: "Arjun Sharma", designation: "Senior Engineer", department: "Engineering",
    workMode: "Remote", employmentType: "Full-Time", doj: "2022-03-15", status: "Active",
    email: "arjun.sharma@hrpulse.in", phone: "+91 9876543210",
    emergencyContact: "+91 9876543200", emergencyName: "Sunita Sharma",
    reportingManager: "Priya Patel", gender: "Male", dob: "1995-06-12", bloodGroup: "B+",
    personalEmail: "arjun95@gmail.com", currentAddress: "12, MG Road, Bengaluru 560001",
    permanentAddress: "45, Civil Lines, Jaipur 302006",
    city: "Bengaluru", state: "Karnataka", pinCode: "560001",
    branch: "Bengaluru HQ", shift: "9AM–6PM", ctc: "₹14,00,000", noticePeriod: "60 Days",
    highestQualification: "Bachelor's", institution: "IIT Delhi", yearOfPassing: "2017", specialization: "Computer Science", skills: "React, Node.js, TypeScript",
    bankName: "HDFC Bank", accountHolderName: "Arjun Sharma", accountNumber: "50100012345678", ifscCode: "HDFC0001234",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Pending" }],
  },
  {
    ...empDefaults,
    id: "EMP002", name: "Priya Patel", designation: "Engineering Manager", department: "Engineering",
    workMode: "Hybrid", employmentType: "Full-Time", doj: "2020-07-01", status: "Active",
    email: "priya.patel@hrpulse.in", phone: "+91 9876543211",
    emergencyContact: "+91 9876543201", emergencyName: "Ramesh Patel",
    reportingManager: "Ravi Kumar", gender: "Female", dob: "1991-03-22", bloodGroup: "A+",
    personalEmail: "priya.patel91@gmail.com", currentAddress: "78, Koramangala, Bengaluru 560034",
    permanentAddress: "78, Koramangala, Bengaluru 560034",
    city: "Bengaluru", state: "Karnataka", pinCode: "560034",
    ctc: "₹28,00,000", noticePeriod: "90 Days", highestQualification: "Master's", institution: "NIT Surat", yearOfPassing: "2014", specialization: "Software Engineering", skills: "Java, Spring Boot, AWS",
    bankName: "ICICI Bank", accountHolderName: "Priya Patel", accountNumber: "012345678901", ifscCode: "ICIC0000123",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Uploaded" }],
  },
  {
    ...empDefaults,
    id: "EMP003", name: "Ravi Kumar", designation: "VP Engineering", department: "Engineering",
    workMode: "On-site", employmentType: "Full-Time", doj: "2019-01-10", status: "Active",
    email: "ravi.kumar@hrpulse.in", phone: "+91 9876543212",
    emergencyContact: "+91 9876543202", emergencyName: "Lata Kumar",
    reportingManager: "CEO", gender: "Male", dob: "1985-11-05", bloodGroup: "O+",
    personalEmail: "ravikumar85@gmail.com", currentAddress: "3, Indiranagar, Bengaluru 560038",
    permanentAddress: "3, Indiranagar, Bengaluru 560038",
    city: "Bengaluru", state: "Karnataka", pinCode: "560038",
    ctc: "₹55,00,000", noticePeriod: "90 Days", highestQualification: "MBA", institution: "IIM Ahmedabad", yearOfPassing: "2009", specialization: "Operations & Strategy", skills: "Leadership, Agile, Product Management",
    bankName: "SBI", accountHolderName: "Ravi Kumar", accountNumber: "31234567890", ifscCode: "SBIN0001234",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Uploaded" }],
  },
  {
    ...empDefaults,
    id: "EMP004", name: "Ananya Singh", designation: "HR Manager", department: "HR",
    workMode: "On-site", employmentType: "Full-Time", doj: "2021-05-20", status: "Active",
    email: "ananya.singh@hrpulse.in", phone: "+91 9876543213",
    emergencyContact: "+91 9876543203", emergencyName: "Rajiv Singh",
    reportingManager: "Ravi Kumar", gender: "Female", dob: "1993-07-18", bloodGroup: "AB+",
    personalEmail: "ananya.singh93@gmail.com", currentAddress: "22, HSR Layout, Bengaluru 560102",
    permanentAddress: "10, Model Town, Delhi 110009",
    city: "Bengaluru", state: "Karnataka", pinCode: "560102",
    ctc: "₹18,00,000", noticePeriod: "30 Days", highestQualification: "MBA", institution: "Symbiosis Pune", yearOfPassing: "2015", specialization: "Human Resources", skills: "Recruitment, Payroll, HRMS",
    bankName: "Axis Bank", accountHolderName: "Ananya Singh", accountNumber: "9155123456789", ifscCode: "UTIB0000100",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Pending" }, { name: "Bank Details", status: "Uploaded" }],
  },
  {
    ...empDefaults,
    id: "EMP005", name: "Vikram Mehta", designation: "Sales Lead", department: "Sales",
    workMode: "Hybrid", employmentType: "Full-Time", doj: "2022-09-01", status: "On Leave",
    email: "vikram.mehta@hrpulse.in", phone: "+91 9876543214",
    emergencyContact: "+91 9876543204", emergencyName: "Sunita Mehta",
    reportingManager: "Ananya Singh", gender: "Male", dob: "1990-04-30", bloodGroup: "B-",
    personalEmail: "vikrammehta90@gmail.com", currentAddress: "55, Bandra West, Mumbai 400050",
    permanentAddress: "55, Bandra West, Mumbai 400050",
    city: "Mumbai", state: "Maharashtra", pinCode: "400050", branch: "Mumbai",
    ctc: "₹20,00,000", noticePeriod: "45 Days", highestQualification: "Bachelor's", institution: "Mumbai University", yearOfPassing: "2012", specialization: "Business Administration", skills: "CRM, Negotiation, B2B Sales",
    bankName: "Kotak Mahindra", accountHolderName: "Vikram Mehta", accountNumber: "7812345678", ifscCode: "KKBK0001234",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Pending" }],
  },
  {
    ...empDefaults,
    id: "EMP006", name: "Kavya Reddy", designation: "UI/UX Designer", department: "Engineering",
    workMode: "Remote", employmentType: "Full-Time", doj: "2023-01-15", status: "Probation",
    email: "kavya.reddy@hrpulse.in", phone: "+91 9876543215",
    emergencyContact: "+91 9876543205", emergencyName: "Krishna Reddy",
    reportingManager: "Priya Patel", gender: "Female", dob: "1997-09-14", bloodGroup: "O-",
    personalEmail: "kavyareddy97@gmail.com", currentAddress: "88, Jubilee Hills, Hyderabad 500033",
    permanentAddress: "88, Jubilee Hills, Hyderabad 500033",
    city: "Hyderabad", state: "Telangana", pinCode: "500033", branch: "Hyderabad",
    ctc: "₹10,00,000", noticePeriod: "30 Days", probationEndDate: "2023-07-15",
    highestQualification: "Bachelor's", institution: "JNTU Hyderabad", yearOfPassing: "2019", specialization: "Visual Communication", skills: "Figma, Adobe XD, Prototyping",
    bankName: "HDFC Bank", accountHolderName: "Kavya Reddy", accountNumber: "50200098765432", ifscCode: "HDFC0002345",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Pending" }, { name: "Bank Details", status: "Pending" }],
  },
  {
    ...empDefaults,
    id: "EMP007", name: "Suresh Nair", designation: "Finance Analyst", department: "Finance",
    workMode: "On-site", employmentType: "Full-Time", doj: "2020-11-30", status: "Active",
    email: "suresh.nair@hrpulse.in", phone: "+91 9876543216",
    emergencyContact: "+91 9876543206", emergencyName: "Maya Nair",
    reportingManager: "Ananya Singh", gender: "Male", dob: "1988-02-25", bloodGroup: "A-",
    personalEmail: "sureshnair88@gmail.com", currentAddress: "14, Kakkanad, Kochi 682030",
    permanentAddress: "14, Kakkanad, Kochi 682030",
    city: "Kochi", state: "Kerala", pinCode: "682030",
    ctc: "₹16,00,000", noticePeriod: "60 Days", highestQualification: "Master's", institution: "Cochin University", yearOfPassing: "2011", specialization: "Finance & Accounting", skills: "Tally, Excel, GST, Financial Modelling",
    bankName: "SBI", accountHolderName: "Suresh Nair", accountNumber: "20987654321", ifscCode: "SBIN0005678",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Uploaded" }],
  },
  {
    ...empDefaults,
    id: "EMP008", name: "Deepa Krishnan", designation: "Marketing Executive", department: "Marketing",
    workMode: "Hybrid", employmentType: "Full-Time", doj: "2023-03-10", status: "Active",
    email: "deepa.krishnan@hrpulse.in", phone: "+91 9876543217",
    emergencyContact: "+91 9876543207", emergencyName: "Siva Krishnan",
    reportingManager: "Vikram Mehta", gender: "Female", dob: "1996-12-01", bloodGroup: "B+",
    personalEmail: "deepakrishnan96@gmail.com", currentAddress: "67, T Nagar, Chennai 600017",
    permanentAddress: "67, T Nagar, Chennai 600017",
    city: "Chennai", state: "Tamil Nadu", pinCode: "600017", branch: "Chennai",
    ctc: "₹9,00,000", noticePeriod: "30 Days", highestQualification: "Bachelor's", institution: "Anna University", yearOfPassing: "2018", specialization: "Mass Communication", skills: "SEO, Google Analytics, Content Marketing",
    bankName: "ICICI Bank", accountHolderName: "Deepa Krishnan", accountNumber: "088012345678", ifscCode: "ICIC0000456",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Pending" }],
  },
  {
    ...empDefaults,
    id: "EMP009", name: "Mohit Agarwal", designation: "Backend Intern", department: "Engineering",
    workMode: "Remote", employmentType: "Intern", doj: "2026-01-05", status: "Active",
    email: "mohit.agarwal@hrpulse.in", phone: "+91 9876543218",
    emergencyContact: "+91 9876543208", emergencyName: "Vijay Agarwal",
    reportingManager: "Priya Patel", gender: "Male", dob: "2002-08-17", bloodGroup: "O+",
    personalEmail: "mohitagarwal02@gmail.com", currentAddress: "23, Sector 18, Noida 201301",
    permanentAddress: "23, Sector 18, Noida 201301",
    city: "Noida", state: "Uttar Pradesh", pinCode: "201301",
    ctc: "₹2,40,000", noticePeriod: "15 Days", probationEndDate: "2026-07-05",
    highestQualification: "Bachelor's", institution: "Amity University", yearOfPassing: "2026", specialization: "Computer Science", skills: "Python, Django, PostgreSQL",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Pending" }, { name: "Bank Details", status: "Pending" }],
  },
  {
    ...empDefaults,
    id: "EMP010", name: "Pooja Verma", designation: "Operations Manager", department: "Operations",
    workMode: "On-site", employmentType: "Full-Time", doj: "2021-08-22", status: "Exited",
    email: "pooja.verma@hrpulse.in", phone: "+91 9876543219",
    emergencyContact: "+91 9876543209", emergencyName: "Amit Verma",
    reportingManager: "Ravi Kumar", gender: "Female", dob: "1989-05-09", bloodGroup: "AB-",
    personalEmail: "poojaverma89@gmail.com", currentAddress: "5, Vaishali Nagar, Jaipur 302021",
    permanentAddress: "5, Vaishali Nagar, Jaipur 302021",
    city: "Jaipur", state: "Rajasthan", pinCode: "302021",
    ctc: "₹22,00,000", noticePeriod: "60 Days", highestQualification: "MBA", institution: "BITS Pilani", yearOfPassing: "2013", specialization: "Operations Management", skills: "Six Sigma, Supply Chain, ERP",
    bankName: "Bank of Baroda", accountHolderName: "Pooja Verma", accountNumber: "19870123456789", ifscCode: "BARB0JAIPUR",
    documents: [{ name: "Resume", status: "Uploaded" }, { name: "Offer Letter", status: "Uploaded" }, { name: "Aadhaar/PAN", status: "Uploaded" }, { name: "Bank Details", status: "Uploaded" }],
  },
];

const depts = ["All", "Engineering", "Marketing", "Sales", "HR", "Finance", "Operations"];
const managers = ["Priya Patel", "Ravi Kumar", "Ananya Singh", "Vikram Mehta", "CEO"];

const blankForm: Omit<Employee, "id"> = {
  name: "", designation: "", department: "Engineering", reportingManager: "Priya Patel",
  workMode: "Remote", employmentType: "Full-Time", doj: "", status: "Active",
  email: "", phone: "", emergencyContact: "", emergencyName: "",
  nationality: "Indian", maritalStatus: "Single", fatherSpouseName: "",
  alternatePhone: "", city: "", state: "", pinCode: "",
  branch: "Bengaluru HQ", shift: "9AM–6PM", ctc: "", noticePeriod: "30 Days", probationEndDate: "",
  panNumber: "", aadharNumber: "", pfNumber: "", uanNumber: "",
  bankName: "", accountHolderName: "", accountNumber: "", ifscCode: "",
  highestQualification: "Bachelor's", institution: "", yearOfPassing: "", specialization: "", skills: "",
  gender: "Male", dob: "", bloodGroup: "B+", personalEmail: "",
  currentAddress: "", permanentAddress: "",
  documents: [
    { name: "Resume", status: "Pending" },
    { name: "Offer Letter", status: "Pending" },
    { name: "Aadhaar/PAN", status: "Pending" },
    { name: "Bank Details", status: "Pending" },
  ],
};

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

const statusColor: Record<EmployeeStatus, string> = {
  Active: "bg-green-100 text-green-700",
  "On Leave": "bg-yellow-100 text-yellow-700",
  Probation: "bg-orange-100 text-orange-700",
  Exited: "bg-red-100 text-red-700",
};
const workModeColor: Record<WorkMode, string> = {
  Remote: "bg-blue-100 text-blue-700",
  "On-site": "bg-purple-100 text-purple-700",
  Hybrid: "bg-teal-100 text-teal-700",
};

type FormState = Omit<Employee, "id">;

const FORM_TABS = ["basic", "contact", "employment", "education", "identity"] as const;
type FormTab = typeof FORM_TABS[number];
const FORM_TAB_LABELS: Record<FormTab, string> = {
  basic: "Basic Info",
  contact: "Contact & Address",
  employment: "Employment",
  education: "Education & Skills",
  identity: "Identity & Bank",
};

function FormModal({
  title, subtitle, empId, form, setForm, onSave, onClose, saveLabel,
}: {
  title: string; subtitle?: string; empId: string;
  form: FormState; setForm: (f: FormState) => void;
  onSave: () => void; onClose: () => void; saveLabel: string;
}) {
  const [tab, setTab] = useState<FormTab>("basic");

  const f = (field: keyof FormState, val: string) => setForm({ ...form, [field]: val });

  const inputCls = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]";
  const selectCls = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] bg-white";
  const labelCls = "text-xs font-medium text-gray-600 block mb-1";
  const textAreaCls = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] resize-none";
  const sectionHead = "col-span-2 text-xs font-semibold text-[#4F3CC9] uppercase tracking-wide pt-2 border-t border-gray-100 mt-1";

  const tabIdx = FORM_TABS.indexOf(tab);
  const isLast = tabIdx === FORM_TABS.length - 1;
  const goNext = () => setTab(FORM_TABS[tabIdx + 1]);
  const goBack = () => setTab(FORM_TABS[tabIdx - 1]);

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{title}</h2>
            {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-0 px-6 pt-4 shrink-0 overflow-x-auto">
          {FORM_TABS.map((t, i) => (
            <div key={t} className="flex items-center gap-0 shrink-0">
              <button
                onClick={() => setTab(t)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
                  tab === t ? "bg-[#EDE9FF] text-[#4F3CC9]" : i < tabIdx ? "text-green-600" : "text-gray-400 hover:bg-gray-100"
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                  tab === t ? "bg-[#4F3CC9] text-white" : i < tabIdx ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"
                }`}>{i < tabIdx ? "✓" : i + 1}</span>
                {FORM_TAB_LABELS[t]}
              </button>
              {i < FORM_TABS.length - 1 && <span className="w-5 h-px bg-gray-200 shrink-0" />}
            </div>
          ))}
        </div>

        {/* Form body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">

          {/* ── Basic Info ── */}
          {tab === "basic" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Employee ID</label>
                <input value={empId} readOnly className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-gray-50" />
              </div>
              <div>
                <label className={labelCls}>Full Name *</label>
                <input value={form.name} onChange={(e) => f("name", e.target.value)} placeholder="e.g. Arjun Sharma" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Gender</label>
                <select value={form.gender} onChange={(e) => f("gender", e.target.value)} className={selectCls}>
                  {["Male","Female","Other"].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Date of Birth</label>
                <input type="date" value={form.dob} onChange={(e) => f("dob", e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Marital Status</label>
                <select value={form.maritalStatus} onChange={(e) => f("maritalStatus", e.target.value)} className={selectCls}>
                  {["Single","Married","Divorced","Widowed"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Nationality</label>
                <input value={form.nationality} onChange={(e) => f("nationality", e.target.value)} placeholder="e.g. Indian" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Father's / Spouse's Name</label>
                <input value={form.fatherSpouseName} onChange={(e) => f("fatherSpouseName", e.target.value)} placeholder="Name" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Blood Group</label>
                <select value={form.bloodGroup} onChange={(e) => f("bloodGroup", e.target.value)} className={selectCls}>
                  {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(bg => <option key={bg}>{bg}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Work Email *</label>
                <input type="email" value={form.email} onChange={(e) => f("email", e.target.value)} placeholder="name@hrpulse.in" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Personal Email</label>
                <input type="email" value={form.personalEmail} onChange={(e) => f("personalEmail", e.target.value)} placeholder="personal@gmail.com" className={inputCls} />
              </div>
            </div>
          )}

          {/* ── Contact & Address ── */}
          {tab === "contact" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Phone Number *</label>
                <input value={form.phone} onChange={(e) => f("phone", e.target.value)} placeholder="+91 9876543210" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Alternate Phone</label>
                <input value={form.alternatePhone} onChange={(e) => f("alternatePhone", e.target.value)} placeholder="+91 9800000000" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Emergency Contact Name</label>
                <input value={form.emergencyName} onChange={(e) => f("emergencyName", e.target.value)} placeholder="Parent / Spouse name" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Emergency Contact Number *</label>
                <input value={form.emergencyContact} onChange={(e) => f("emergencyContact", e.target.value)} placeholder="+91 9876543200" className={inputCls} />
              </div>
              <p className={sectionHead}>Current Address</p>
              <div className="col-span-2">
                <label className={labelCls}>Street / Flat</label>
                <textarea value={form.currentAddress} onChange={(e) => f("currentAddress", e.target.value)} rows={2} placeholder="Flat No, Street, Locality" className={textAreaCls} />
              </div>
              <div>
                <label className={labelCls}>City</label>
                <input value={form.city} onChange={(e) => f("city", e.target.value)} placeholder="Bengaluru" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>State</label>
                <input value={form.state} onChange={(e) => f("state", e.target.value)} placeholder="Karnataka" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>PIN Code</label>
                <input value={form.pinCode} onChange={(e) => f("pinCode", e.target.value)} placeholder="560001" className={inputCls} />
              </div>
              <p className={sectionHead}>Permanent Address</p>
              <div className="col-span-2">
                <label className={labelCls}>Permanent Address</label>
                <textarea value={form.permanentAddress} onChange={(e) => f("permanentAddress", e.target.value)} rows={2} placeholder="Flat No, Street, City, PIN" className={textAreaCls} />
              </div>
            </div>
          )}

          {/* ── Employment ── */}
          {tab === "employment" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Designation *</label>
                <input value={form.designation} onChange={(e) => f("designation", e.target.value)} placeholder="e.g. Software Engineer" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Department</label>
                <select value={form.department} onChange={(e) => f("department", e.target.value)} className={selectCls}>
                  {["Engineering","Marketing","Sales","HR","Finance","Operations"].map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Reporting Manager</label>
                <select value={form.reportingManager} onChange={(e) => f("reportingManager", e.target.value)} className={selectCls}>
                  {managers.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Branch / Location</label>
                <select value={form.branch} onChange={(e) => f("branch", e.target.value)} className={selectCls}>
                  {["Bengaluru HQ","Mumbai","Delhi","Hyderabad","Chennai","Remote"].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Work Mode</label>
                <select value={form.workMode} onChange={(e) => f("workMode", e.target.value as WorkMode)} className={selectCls}>
                  {["Remote","On-site","Hybrid"].map(w => <option key={w}>{w}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Shift</label>
                <select value={form.shift} onChange={(e) => f("shift", e.target.value)} className={selectCls}>
                  {["9AM–6PM","10AM–7PM","8AM–5PM","Night Shift","Flexible"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Employment Type</label>
                <select value={form.employmentType} onChange={(e) => f("employmentType", e.target.value as EmpType)} className={selectCls}>
                  {["Full-Time","Intern","Contract"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Status</label>
                <select value={form.status} onChange={(e) => f("status", e.target.value as EmployeeStatus)} className={selectCls}>
                  {["Active","On Leave","Probation","Exited"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Date of Joining</label>
                <input type="date" value={form.doj} onChange={(e) => f("doj", e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Probation End Date</label>
                <input type="date" value={form.probationEndDate} onChange={(e) => f("probationEndDate", e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>CTC (Annual)</label>
                <input value={form.ctc} onChange={(e) => f("ctc", e.target.value)} placeholder="e.g. ₹12,00,000" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Notice Period</label>
                <select value={form.noticePeriod} onChange={(e) => f("noticePeriod", e.target.value)} className={selectCls}>
                  {["15 Days","30 Days","45 Days","60 Days","90 Days","Immediate"].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* ── Education & Skills ── */}
          {tab === "education" && (
            <div className="grid grid-cols-2 gap-4">
              <p className={sectionHead}>Highest Education</p>
              <div>
                <label className={labelCls}>Qualification</label>
                <select value={form.highestQualification} onChange={(e) => f("highestQualification", e.target.value)} className={selectCls}>
                  {["High School","Diploma","Bachelor's","Master's","MBA","PhD","Other"].map(q => <option key={q}>{q}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Specialization / Stream</label>
                <input value={form.specialization} onChange={(e) => f("specialization", e.target.value)} placeholder="e.g. Computer Science" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Institution / University</label>
                <input value={form.institution} onChange={(e) => f("institution", e.target.value)} placeholder="e.g. IIT Bombay" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Year of Passing</label>
                <input value={form.yearOfPassing} onChange={(e) => f("yearOfPassing", e.target.value)} placeholder="e.g. 2018" className={inputCls} />
              </div>
              <p className={sectionHead}>Skills</p>
              <div className="col-span-2">
                <label className={labelCls}>Key Skills (comma separated)</label>
                <textarea value={form.skills} onChange={(e) => f("skills", e.target.value)} rows={3} placeholder="e.g. React, Node.js, SQL, Leadership" className={textAreaCls} />
              </div>
            </div>
          )}

          {/* ── Identity & Bank ── */}
          {tab === "identity" && (
            <div className="grid grid-cols-2 gap-4">
              <p className={sectionHead}>Government IDs</p>
              <div>
                <label className={labelCls}>PAN Number</label>
                <input value={form.panNumber} onChange={(e) => f("panNumber", e.target.value)} placeholder="ABCDE1234F" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Aadhar Number</label>
                <input value={form.aadharNumber} onChange={(e) => f("aadharNumber", e.target.value)} placeholder="XXXX XXXX XXXX" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>PF Number</label>
                <input value={form.pfNumber} onChange={(e) => f("pfNumber", e.target.value)} placeholder="KN/BNG/123456" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>UAN Number</label>
                <input value={form.uanNumber} onChange={(e) => f("uanNumber", e.target.value)} placeholder="100XXXXXXXXX" className={inputCls} />
              </div>
              <p className={sectionHead}>Bank Details</p>
              <div>
                <label className={labelCls}>Bank Name</label>
                <select value={form.bankName} onChange={(e) => f("bankName", e.target.value)} className={selectCls}>
                  {["","SBI","HDFC Bank","ICICI Bank","Axis Bank","Kotak Mahindra","Yes Bank","Bank of Baroda","Punjab National Bank","Other"].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Account Holder Name</label>
                <input value={form.accountHolderName} onChange={(e) => f("accountHolderName", e.target.value)} placeholder="Full name as per bank" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Account Number</label>
                <input value={form.accountNumber} onChange={(e) => f("accountNumber", e.target.value)} placeholder="XXXXXXXXXXXXXXXX" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>IFSC Code</label>
                <input value={form.ifscCode} onChange={(e) => f("ifscCode", e.target.value)} placeholder="e.g. SBIN0001234" className={inputCls} />
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 pb-5 pt-4 border-t shrink-0 flex items-center gap-3">
          <span className="text-xs text-gray-400 mr-auto">{tabIdx + 1} / {FORM_TABS.length}</span>
          {tabIdx > 0 && (
            <button onClick={goBack} className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition">
              ← Back
            </button>
          )}
          {!isLast ? (
            <button onClick={goNext} className="px-6 py-2.5 bg-[#4F3CC9] text-white rounded-xl text-sm font-semibold hover:bg-[#3d2fa8] transition">
              Next →
            </button>
          ) : (
            <button onClick={onSave} className="px-6 py-2.5 bg-[#4F3CC9] text-white rounded-xl text-sm font-semibold hover:bg-[#3d2fa8] transition">
              {saveLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── CSV columns (subset for bulk import) ──────────────────────────────────────
const CSV_HEADERS = [
  "name","email","phone","designation","department","workMode","employmentType",
  "doj","gender","dob","reportingManager","branch","shift","ctc","noticePeriod",
  "status","city","state","pinCode","skills",
] as const;
type CsvCol = typeof CSV_HEADERS[number];

type BulkRow = Record<CsvCol, string> & { _err?: string };

const BLANK_BULK_ROW = (): BulkRow =>
  Object.fromEntries(CSV_HEADERS.map((h) => [h, ""])) as BulkRow;

function parseCsv(text: string): BulkRow[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  return lines.slice(1).map((line) => {
    const vals = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
    const row = BLANK_BULK_ROW();
    headers.forEach((h, i) => { if (h in row) (row as Record<string, string>)[h] = vals[i] ?? ""; });
    if (!row.name) row._err = "Name is required";
    else if (!row.email) row._err = "Email is required";
    return row;
  });
}

function rowToEmployee(row: BulkRow, id: string): Employee {
  return {
    ...empDefaults,
    id,
    name: row.name, email: row.email, phone: row.phone,
    designation: row.designation, department: row.department || "Engineering",
    workMode: (row.workMode as WorkMode) || "Remote",
    employmentType: (row.employmentType as EmpType) || "Full-Time",
    doj: row.doj, gender: row.gender || "Male", dob: row.dob,
    reportingManager: row.reportingManager || "Priya Patel",
    branch: row.branch || "Bengaluru HQ", shift: row.shift || "9AM–6PM",
    ctc: row.ctc, noticePeriod: row.noticePeriod || "30 Days",
    status: (row.status as EmployeeStatus) || "Active",
    city: row.city, state: row.state, pinCode: row.pinCode,
    skills: row.skills,
    bloodGroup: "B+", personalEmail: "", currentAddress: "", permanentAddress: "",
    emergencyContact: "", emergencyName: "",
    documents: [
      { name: "Resume", status: "Pending" }, { name: "Offer Letter", status: "Pending" },
      { name: "Aadhaar/PAN", status: "Pending" }, { name: "Bank Details", status: "Pending" },
    ],
  };
}

function BulkImportModal({ onImport, onClose, nextIdStart }: {
  onImport: (emps: Employee[]) => void;
  onClose: () => void;
  nextIdStart: number;
}) {
  const [mode, setMode] = useState<"multi" | "csv">("multi");
  const [rows, setRows] = useState<BulkRow[]>([BLANK_BULK_ROW(), BLANK_BULK_ROW(), BLANK_BULK_ROW()]);
  const [csvRows, setCsvRows] = useState<BulkRow[]>([]);
  const [csvName, setCsvName] = useState("");
  const [toast, setToast] = useState("");

  const inputCls = "w-full px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#4F3CC9]";
  const selectCls = "w-full px-2 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#4F3CC9] bg-white";

  function setCell(idx: number, col: CsvCol, val: string) {
    setRows((prev) => prev.map((r, i) => i === idx ? { ...r, [col]: val, _err: undefined } : r));
  }

  function addRow() { setRows((p) => [...p, BLANK_BULK_ROW()]); }
  function removeRow(i: number) { setRows((p) => p.filter((_, idx) => idx !== i)); }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      setCsvRows(parseCsv(text));
    };
    reader.readAsText(file);
  }

  function downloadTemplate() {
    const header = CSV_HEADERS.join(",");
    const example = [
      "Rahul Gupta","rahul@hrpulse.in","+91 9800001111","Software Engineer","Engineering",
      "Hybrid","Full-Time","2026-06-10","Male","1998-05-12","Priya Patel",
      "Bengaluru HQ","9AM–6PM","₹8,00,000","30 Days","Active","Bengaluru","Karnataka","560001","React,Node.js",
    ].join(",");
    const blob = new Blob([header + "\n" + example], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "employee_template.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport() {
    const source = mode === "multi" ? rows : csvRows;
    const valid = source.filter((r) => r.name.trim() && r.email.trim() && !r._err);
    if (valid.length === 0) { setToast("No valid rows to import."); setTimeout(() => setToast(""), 3000); return; }
    const emps = valid.map((r, i) =>
      rowToEmployee(r, `EMP${String(nextIdStart + i).padStart(3, "0")}`)
    );
    onImport(emps);
  }

  const previewRows = mode === "multi" ? rows : csvRows;
  const validCount = previewRows.filter((r) => r.name.trim() && r.email.trim() && !r._err).length;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Bulk Import Employees</h2>
            <p className="text-xs text-gray-400 mt-0.5">Add multiple employees at once — fill rows manually or upload a CSV</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        {/* Mode toggle */}
        <div className="flex gap-2 px-6 pt-4 shrink-0">
          <button
            onClick={() => setMode("multi")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${mode === "multi" ? "bg-[#EDE9FF] text-[#4F3CC9]" : "text-gray-500 hover:bg-gray-100"}`}
          >
            <Rows3 size={14} /> Fill Multiple Rows
          </button>
          <button
            onClick={() => setMode("csv")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${mode === "csv" ? "bg-[#EDE9FF] text-[#4F3CC9]" : "text-gray-500 hover:bg-gray-100"}`}
          >
            <Upload size={14} /> Upload CSV
          </button>
        </div>

        {/* Body */}
        <div className="overflow-auto flex-1 px-6 py-4">

          {mode === "multi" && (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse min-w-[900px]">
                  <thead>
                    <tr className="bg-[#F5F3FF] text-gray-500 uppercase tracking-wide">
                      <th className="px-2 py-2 text-left w-8">#</th>
                      <th className="px-2 py-2 text-left min-w-[130px]">Full Name *</th>
                      <th className="px-2 py-2 text-left min-w-[160px]">Work Email *</th>
                      <th className="px-2 py-2 text-left min-w-[110px]">Phone</th>
                      <th className="px-2 py-2 text-left min-w-[130px]">Designation</th>
                      <th className="px-2 py-2 text-left min-w-[110px]">Department</th>
                      <th className="px-2 py-2 text-left min-w-[90px]">Work Mode</th>
                      <th className="px-2 py-2 text-left min-w-[90px]">Type</th>
                      <th className="px-2 py-2 text-left min-w-[100px]">Date of Join</th>
                      <th className="px-2 py-2 text-left min-w-[80px]">Gender</th>
                      <th className="px-2 py-2 text-left min-w-[80px]">Status</th>
                      <th className="px-2 py-2 w-7"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {rows.map((row, i) => (
                      <tr key={i} className={row._err ? "bg-red-50" : "hover:bg-gray-50"}>
                        <td className="px-2 py-2 text-gray-400 font-mono">{i + 1}</td>
                        <td className="px-2 py-2">
                          <input value={row.name} onChange={(e) => setCell(i, "name", e.target.value)} placeholder="e.g. Rahul Gupta" className={`${inputCls} ${row._err ? "border-red-300" : ""}`} />
                          {row._err && <p className="text-red-500 text-[10px] mt-0.5">{row._err}</p>}
                        </td>
                        <td className="px-2 py-2"><input value={row.email} onChange={(e) => setCell(i, "email", e.target.value)} placeholder="name@hrpulse.in" className={inputCls} /></td>
                        <td className="px-2 py-2"><input value={row.phone} onChange={(e) => setCell(i, "phone", e.target.value)} placeholder="+91 98..." className={inputCls} /></td>
                        <td className="px-2 py-2"><input value={row.designation} onChange={(e) => setCell(i, "designation", e.target.value)} placeholder="Software Eng." className={inputCls} /></td>
                        <td className="px-2 py-2">
                          <select value={row.department || "Engineering"} onChange={(e) => setCell(i, "department", e.target.value)} className={selectCls}>
                            {["Engineering","Marketing","Sales","HR","Finance","Operations"].map(d => <option key={d}>{d}</option>)}
                          </select>
                        </td>
                        <td className="px-2 py-2">
                          <select value={row.workMode || "Remote"} onChange={(e) => setCell(i, "workMode", e.target.value)} className={selectCls}>
                            {["Remote","On-site","Hybrid"].map(w => <option key={w}>{w}</option>)}
                          </select>
                        </td>
                        <td className="px-2 py-2">
                          <select value={row.employmentType || "Full-Time"} onChange={(e) => setCell(i, "employmentType", e.target.value)} className={selectCls}>
                            {["Full-Time","Intern","Contract"].map(t => <option key={t}>{t}</option>)}
                          </select>
                        </td>
                        <td className="px-2 py-2"><input type="date" value={row.doj} onChange={(e) => setCell(i, "doj", e.target.value)} className={inputCls} /></td>
                        <td className="px-2 py-2">
                          <select value={row.gender || "Male"} onChange={(e) => setCell(i, "gender", e.target.value)} className={selectCls}>
                            {["Male","Female","Other"].map(g => <option key={g}>{g}</option>)}
                          </select>
                        </td>
                        <td className="px-2 py-2">
                          <select value={row.status || "Active"} onChange={(e) => setCell(i, "status", e.target.value)} className={selectCls}>
                            {["Active","Probation","Intern","On Leave"].map(s => <option key={s}>{s}</option>)}
                          </select>
                        </td>
                        <td className="px-2 py-2">
                          <button onClick={() => removeRow(i)} className="text-gray-300 hover:text-red-400 transition"><X size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button onClick={addRow} className="mt-3 flex items-center gap-1.5 text-xs text-[#4F3CC9] hover:text-[#3d2fa8] font-medium transition">
                <Plus size={14} /> Add Row
              </button>
            </div>
          )}

          {mode === "csv" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <button onClick={downloadTemplate} className="flex items-center gap-2 px-4 py-2 border border-[#4F3CC9] text-[#4F3CC9] rounded-xl text-sm font-medium hover:bg-[#EDE9FF] transition">
                  <Download size={14} /> Download Template
                </button>
                <span className="text-xs text-gray-400">Fill in the template and upload below</span>
              </div>
              <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-300 rounded-2xl py-10 cursor-pointer hover:border-[#4F3CC9] hover:bg-[#F5F3FF] transition">
                <Upload size={28} className="text-gray-300 mb-2" />
                <span className="text-sm font-medium text-gray-600">Click to upload CSV file</span>
                <span className="text-xs text-gray-400 mt-1">{csvName || "employee_template.csv"}</span>
                <input type="file" accept=".csv" className="hidden" onChange={handleFile} />
              </label>
              {csvRows.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-2">{csvRows.length} rows detected — preview:</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#F5F3FF] text-gray-500 uppercase">
                          <th className="px-3 py-2 text-left">#</th>
                          <th className="px-3 py-2 text-left">Name</th>
                          <th className="px-3 py-2 text-left">Email</th>
                          <th className="px-3 py-2 text-left">Designation</th>
                          <th className="px-3 py-2 text-left">Department</th>
                          <th className="px-3 py-2 text-left">DOJ</th>
                          <th className="px-3 py-2 text-left">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {csvRows.map((r, i) => (
                          <tr key={i} className={r._err ? "bg-red-50" : ""}>
                            <td className="px-3 py-2 text-gray-400">{i + 1}</td>
                            <td className="px-3 py-2 font-medium">{r.name || <span className="text-red-400">—</span>}</td>
                            <td className="px-3 py-2 text-gray-600">{r.email || <span className="text-red-400">—</span>}</td>
                            <td className="px-3 py-2 text-gray-600">{r.designation || "—"}</td>
                            <td className="px-3 py-2 text-gray-600">{r.department || "—"}</td>
                            <td className="px-3 py-2 text-gray-600">{r.doj || "—"}</td>
                            <td className="px-3 py-2">
                              {r._err
                                ? <span className="text-red-500">{r._err}</span>
                                : <span className="text-green-600">✓ Valid</span>
                              }
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-5 pt-4 border-t shrink-0 flex items-center gap-3">
          {toast && <span className="text-xs text-red-500 mr-auto">{toast}</span>}
          {!toast && <span className="text-xs text-gray-400 mr-auto">{validCount} valid employee{validCount !== 1 ? "s" : ""} ready to import</span>}
          <button onClick={onClose} className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition">Cancel</button>
          <button
            onClick={handleImport}
            disabled={validCount === 0}
            className="px-6 py-2.5 bg-[#4F3CC9] text-white rounded-xl text-sm font-semibold hover:bg-[#3d2fa8] transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Import {validCount > 0 ? `${validCount} Employee${validCount !== 1 ? "s" : ""}` : ""}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [showBulk, setShowBulk] = useState(false);
  const [viewEmp, setViewEmp] = useState<Employee | null>(null);
  const [viewTab, setViewTab] = useState<"info" | "employment" | "documents">("info");
  const [editEmp, setEditEmp] = useState<Employee | null>(null);
  const [deleteEmp, setDeleteEmp] = useState<Employee | null>(null);
  const [form, setForm] = useState<FormState>({ ...blankForm });
  const [editForm, setEditForm] = useState<FormState | null>(null);

  const filtered = employees.filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === "All" || e.department === deptFilter;
    return matchSearch && matchDept;
  });

  function handleAdd() {
    const newId = `EMP0${String(employees.length + 1).padStart(2, "0")}`;
    setEmployees([...employees, { id: newId, ...form }]);
    setForm({ ...blankForm });
    setShowAdd(false);
  }

  function handleBulkImport(emps: Employee[]) {
    setEmployees((prev) => [...prev, ...emps]);
    setShowBulk(false);
  }

  function handleDelete() {
    if (!deleteEmp) return;
    setEmployees(employees.filter((e) => e.id !== deleteEmp.id));
    setDeleteEmp(null);
  }

  function openEdit(emp: Employee) {
    const { id, ...rest } = emp;
    setEditEmp(emp);
    setEditForm({ ...rest });
  }

  function handleEditSave() {
    if (!editForm || !editEmp) return;
    setEmployees(employees.map((e) => e.id === editEmp.id ? { id: editEmp.id, ...editForm } : e));
    setEditEmp(null);
    setEditForm(null);
  }

  function openView(emp: Employee) {
    setViewEmp(emp);
    setViewTab("info");
  }

  const nextAddId = `EMP0${String(employees.length + 1).padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
          <p className="text-gray-500 text-sm mt-1">Manage all employee records</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowBulk(true)} className="flex items-center gap-2 border border-[#4F3CC9] text-[#4F3CC9] rounded-xl px-4 py-2 text-sm font-medium hover:bg-[#EDE9FF] transition">
            <Upload size={16} /> Bulk Import
          </button>
          <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-[#3d2fa8] transition">
            <Plus size={16} /> Add Employee
          </button>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] w-56"
          />
        </div>
        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none">
          {depts.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Emp ID</th>
                <th className="px-4 py-3 text-left">Profile</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Designation</th>
                <th className="px-4 py-3 text-left">Department</th>
                <th className="px-4 py-3 text-left">Work Mode</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">DOJ</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{emp.id}</td>
                  <td className="px-4 py-3">
                    <div className="w-8 h-8 rounded-full bg-[#EDE9FF] text-[#4F3CC9] flex items-center justify-center font-semibold text-xs">
                      {initials(emp.name)}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{emp.name}</td>
                  <td className="px-4 py-3 text-gray-600">{emp.designation}</td>
                  <td className="px-4 py-3 text-gray-600">{emp.department}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${workModeColor[emp.workMode]}`}>{emp.workMode}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{emp.employmentType}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{emp.doj}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[emp.status]}`}>{emp.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openView(emp)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Eye size={14} /></button>
                      <button onClick={() => openEdit(emp)} className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500"><Pencil size={14} /></button>
                      <button onClick={() => setDeleteEmp(emp)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Import Modal */}
      {showBulk && (
        <BulkImportModal
          onImport={handleBulkImport}
          onClose={() => setShowBulk(false)}
          nextIdStart={employees.length + 1}
        />
      )}

      {/* Add Employee Modal */}
      {showAdd && (
        <FormModal
          title="Add New Employee"
          empId={nextAddId}
          form={form}
          setForm={setForm}
          onSave={handleAdd}
          onClose={() => { setShowAdd(false); setForm({ ...blankForm }); }}
          saveLabel="Add Employee"
        />
      )}

      {/* Edit Employee Modal */}
      {editEmp && editForm && (
        <FormModal
          title="Edit Employee"
          subtitle={`${editEmp.id} · ${editEmp.name}`}
          empId={editEmp.id}
          form={editForm}
          setForm={setEditForm as (f: FormState) => void}
          onSave={handleEditSave}
          onClose={() => { setEditEmp(null); setEditForm(null); }}
          saveLabel="Save Changes"
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteEmp && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setDeleteEmp(null)}>
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <Trash2 size={18} className="text-red-500" />
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900">Delete Employee</h2>
                <p className="text-xs text-gray-400">This action cannot be undone</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete <span className="font-semibold text-gray-900">{deleteEmp.name}</span> ({deleteEmp.id})? All their data will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteEmp(null)} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50 transition">
                Cancel
              </button>
              <button onClick={handleDelete} className="flex-1 bg-red-500 text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-red-600 transition">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Profile Modal */}
      {viewEmp && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setViewEmp(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b shrink-0">
              <h2 className="text-lg font-bold text-gray-900">Employee Profile</h2>
              <button onClick={() => setViewEmp(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>

            {/* Profile header */}
            <div className="px-6 py-4 flex items-center gap-4 border-b shrink-0">
              <div className="w-16 h-16 rounded-full bg-[#EDE9FF] text-[#4F3CC9] flex items-center justify-center font-bold text-xl shrink-0">
                {initials(viewEmp.name)}
              </div>
              <div className="min-w-0">
                <p className="text-lg font-bold text-gray-900">{viewEmp.name}</p>
                <p className="text-sm text-gray-500">{viewEmp.designation} · {viewEmp.id}</p>
                <div className="flex gap-2 mt-1 flex-wrap">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[viewEmp.status]}`}>{viewEmp.status}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${workModeColor[viewEmp.workMode]}`}>{viewEmp.workMode}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">{viewEmp.employmentType}</span>
                </div>
              </div>
            </div>

            {/* Inner tabs */}
            <div className="flex gap-1 px-6 pt-3 shrink-0">
              {(["info", "employment", "documents"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setViewTab(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition capitalize ${viewTab === t ? "bg-[#EDE9FF] text-[#4F3CC9]" : "text-gray-500 hover:bg-gray-100"}`}
                >
                  {t === "info" ? "Personal Info" : t === "employment" ? "Employment" : "Documents"}
                </button>
              ))}
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-4">
              {viewTab === "info" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><p className="text-xs text-gray-400">Full Name</p><p className="font-medium">{viewEmp.name || "—"}</p></div>
                    <div><p className="text-xs text-gray-400">Gender</p><p className="font-medium">{viewEmp.gender || "—"}</p></div>
                    <div><p className="text-xs text-gray-400">Date of Birth</p><p className="font-medium">{viewEmp.dob || "—"}</p></div>
                    <div><p className="text-xs text-gray-400">Blood Group</p><p className="font-medium">{viewEmp.bloodGroup || "—"}</p></div>
                    <div><p className="text-xs text-gray-400">Work Email</p><p className="font-medium text-xs break-all">{viewEmp.email || "—"}</p></div>
                    <div><p className="text-xs text-gray-400">Personal Email</p><p className="font-medium text-xs break-all">{viewEmp.personalEmail || "—"}</p></div>
                    <div><p className="text-xs text-gray-400">Phone Number</p><p className="font-medium">{viewEmp.phone || "—"}</p></div>
                    <div>
                      <p className="text-xs text-gray-400">Emergency Contact</p>
                      <p className="font-medium">{viewEmp.emergencyName || "—"}</p>
                      <p className="text-xs text-gray-500">{viewEmp.emergencyContact || ""}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Current Address</p>
                    <p className="text-sm font-medium bg-gray-50 rounded-xl px-3 py-2">{viewEmp.currentAddress || "—"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Permanent Address</p>
                    <p className="text-sm font-medium bg-gray-50 rounded-xl px-3 py-2">{viewEmp.permanentAddress || "—"}</p>
                  </div>
                </div>
              )}

              {viewTab === "employment" && (
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-xs text-gray-400">Employee ID</p><p className="font-mono font-medium">{viewEmp.id}</p></div>
                  <div><p className="text-xs text-gray-400">Designation</p><p className="font-medium">{viewEmp.designation || "—"}</p></div>
                  <div><p className="text-xs text-gray-400">Department</p><p className="font-medium">{viewEmp.department}</p></div>
                  <div><p className="text-xs text-gray-400">Employment Type</p><p className="font-medium">{viewEmp.employmentType}</p></div>
                  <div><p className="text-xs text-gray-400">Work Mode</p><p className="font-medium">{viewEmp.workMode}</p></div>
                  <div><p className="text-xs text-gray-400">Date of Joining</p><p className="font-medium">{viewEmp.doj || "—"}</p></div>
                  <div><p className="text-xs text-gray-400">Reporting Manager</p><p className="font-medium">{viewEmp.reportingManager || "—"}</p></div>
                  <div><p className="text-xs text-gray-400">Status</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[viewEmp.status]}`}>{viewEmp.status}</span>
                  </div>
                  <div className="col-span-2 mt-2">
                    <p className="text-xs text-gray-500">• Joined as {viewEmp.designation || "employee"} on {viewEmp.doj || "N/A"}</p>
                    <p className="text-xs text-gray-500 mt-1">• Performance review completed — Q1 2025</p>
                    <p className="text-xs text-gray-500 mt-1">• Increment approved — April 2025</p>
                  </div>
                </div>
              )}

              {viewTab === "documents" && (
                <div className="space-y-2">
                  {viewEmp.documents.map((doc) => (
                    <div key={doc.name} className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-50">
                      <span className="text-sm text-gray-700 font-medium">{doc.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${doc.status === "Uploaded" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
