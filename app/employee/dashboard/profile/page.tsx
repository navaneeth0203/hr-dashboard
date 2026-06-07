"use client";
import { useState, useRef } from "react";
import {
  User,
  Building2,
  Briefcase,
  MapPin,
  FileText,
  CheckCircle,
  Clock,
  Edit2,
  Save,
  Upload,
  Download,
  Eye,
  EyeOff,
  Lock,
  X,
  AlertCircle,
  Trash2,
  GraduationCap,
  Plus,
} from "lucide-react";

type ProfileTab = "Overview" | "Personal Details" | "Employment Details" | "Documents";

interface EduEntry {
  id: string;
  degree: string;
  specialisation: string;
  isCurrentlyStudent: boolean;
  startDate: string;
  completionDate: string;
  institute: string;
  university: string;
  grade: string;
  state: string;
  country: string;
  certificateFile?: string;
  certificateName?: string;
}

const DEGREES = [
  "Secondary School (SSC / 10th)",
  "Higher Secondary (HSC / 12th)",
  "Diploma",
  "Bachelor of Technology - BTech",
  "Bachelor of Engineering - BE",
  "Bachelor of Science - BSc",
  "Bachelor of Commerce - BCom",
  "Bachelor of Arts - BA",
  "Bachelor of Business Administration - BBA",
  "Master of Technology - MTech",
  "Master of Engineering - ME",
  "Master of Science - MSc",
  "Master of Business Administration - MBA",
  "Master of Arts - MA",
  "Doctor of Philosophy - PhD",
  "Other",
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const YEARS = Array.from({ length: 30 }, (_, i) => String(2025 - i));

// ── Work Experience ──────────────────────────────────────────
interface WorkExp {
  id: string; company: string; role: string; empType: string;
  startMonth: string; startYear: string; endMonth: string; endYear: string;
  currentlyWorking: boolean; location: string; description: string;
}
const EMP_TYPES = ["Full-Time","Part-Time","Internship","Freelance","Contract"];

function WorkExperienceSection() {
  const blank = (): WorkExp => ({ id: Date.now().toString(), company: "", role: "", empType: "Full-Time", startMonth: "", startYear: "", endMonth: "", endYear: "", currentlyWorking: false, location: "", description: "" });
  const [list, setList] = useState<WorkExp[]>([
    { id: "w1", company: "Infosys Ltd", role: "Software Engineer", empType: "Full-Time", startMonth: "Jul", startYear: "2019", endMonth: "Feb", endYear: "2022", currentlyWorking: false, location: "Pune, Maharashtra", description: "Worked on enterprise Java applications and REST APIs." },
  ]);
  const [editId, setEditId] = useState<string | null>(null);
  const [draft, setDraft] = useState<WorkExp | null>(null);

  const inp = (f: keyof WorkExp) => <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={(draft![f] as string) ?? ""} onChange={(e) => setDraft({ ...draft!, [f]: e.target.value })} />;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2"><Briefcase size={16} className="text-[#4F3CC9]" /> Work Experience</h3>
        <button onClick={() => { const e = blank(); setList((p) => [...p, e]); setEditId(e.id); setDraft(e); }} className="flex items-center gap-1.5 text-sm text-[#4F3CC9] font-medium border border-[#4F3CC9] px-3 py-1.5 rounded-full hover:bg-[#EDE9FF]"><Plus size={13} /> Add Experience</button>
      </div>
      <div className="space-y-4">
        {list.map((w) => {
          const isEd = editId === w.id && draft;
          const d = isEd ? draft! : w;
          return (
            <div key={w.id} className="border border-gray-100 rounded-2xl p-5 relative">
              <div className="absolute top-4 right-4 flex gap-2">
                {!isEd ? (
                  <><button onClick={() => { setEditId(w.id); setDraft({ ...w }); }} className="p-1.5 rounded-lg hover:bg-[#EDE9FF] text-[#4F3CC9]"><Edit2 size={13} /></button><button onClick={() => setList((p) => p.filter((x) => x.id !== w.id))} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={13} /></button></>
                ) : (
                  <><button onClick={() => { setList((p) => p.map((x) => x.id === d.id ? d : x)); setEditId(null); setDraft(null); }} className="flex items-center gap-1 text-xs bg-[#4F3CC9] text-white px-3 py-1.5 rounded-full"><Save size={12} /> Save</button><button onClick={() => { setEditId(null); setDraft(null); if (!w.company) setList((p) => p.filter((x) => x.id !== w.id)); }} className="text-xs text-gray-500 border border-gray-200 px-3 py-1.5 rounded-full">Cancel</button></>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4 pr-24">
                <div className="col-span-2"><p className="text-xs text-gray-400 mb-1">Company / Organisation</p>{isEd ? inp("company") : <p className="text-sm font-semibold text-gray-900">{d.company || "—"}</p>}</div>
                <div><p className="text-xs text-gray-400 mb-1">Job Title / Role</p>{isEd ? inp("role") : <p className="text-sm font-medium text-gray-900">{d.role || "—"}</p>}</div>
                <div><p className="text-xs text-gray-400 mb-1">Employment Type</p>{isEd ? <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={d.empType} onChange={(e) => setDraft({ ...d, empType: e.target.value })}>{EMP_TYPES.map((t) => <option key={t}>{t}</option>)}</select> : <p className="text-sm font-medium text-gray-900">{d.empType}</p>}</div>
                <div><p className="text-xs text-gray-400 mb-1">Location</p>{isEd ? inp("location") : <p className="text-sm font-medium text-gray-900">{d.location || "—"}</p>}</div>
                <div><p className="text-xs text-gray-400 mb-1">I Currently Work Here</p>{isEd ? <div className="flex gap-2">{["Yes","No"].map((v) => <button key={v} onClick={() => setDraft({ ...d, currentlyWorking: v === "Yes" })} className={`px-4 py-1.5 rounded-xl text-sm font-semibold border ${(d.currentlyWorking ? "Yes" : "No") === v ? "bg-[#4F3CC9] text-white border-[#4F3CC9]" : "bg-white text-gray-500 border-gray-200"}`}>{v}</button>)}</div> : <p className="text-sm font-medium text-gray-900">{d.currentlyWorking ? "Yes" : "No"}</p>}</div>
                <div><p className="text-xs text-gray-400 mb-1">Start</p>{isEd ? <div className="flex gap-2"><select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={d.startMonth} onChange={(e) => setDraft({ ...d, startMonth: e.target.value })}><option value="">Month</option>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m) => <option key={m}>{m}</option>)}</select><select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={d.startYear} onChange={(e) => setDraft({ ...d, startYear: e.target.value })}><option value="">Year</option>{Array.from({length:30},(_,i)=>String(2025-i)).map((y) => <option key={y}>{y}</option>)}</select></div> : <p className="text-sm font-medium text-gray-900">{d.startMonth} {d.startYear}</p>}</div>
                {!d.currentlyWorking && <div><p className="text-xs text-gray-400 mb-1">End</p>{isEd ? <div className="flex gap-2"><select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={d.endMonth} onChange={(e) => setDraft({ ...d, endMonth: e.target.value })}><option value="">Month</option>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m) => <option key={m}>{m}</option>)}</select><select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={d.endYear} onChange={(e) => setDraft({ ...d, endYear: e.target.value })}><option value="">Year</option>{Array.from({length:30},(_,i)=>String(2025-i)).map((y) => <option key={y}>{y}</option>)}</select></div> : <p className="text-sm font-medium text-gray-900">{d.endMonth} {d.endYear}</p>}</div>}
                <div className="col-span-2"><p className="text-xs text-gray-400 mb-1">Description / Key Responsibilities</p>{isEd ? <textarea rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9] resize-none" value={d.description} onChange={(e) => setDraft({ ...d, description: e.target.value })} /> : <p className="text-sm text-gray-700">{d.description || "—"}</p>}</div>
              </div>
            </div>
          );
        })}
        {list.length === 0 && <p className="text-sm text-gray-400 text-center py-6">No work experience added. Click &quot;Add Experience&quot; to get started.</p>}
      </div>
    </div>
  );
}

// ── Skills & Languages ────────────────────────────────────────
function SkillsSection() {
  const [skills, setSkills] = useState(["React","TypeScript","Node.js","Figma","REST APIs"]);
  const [langs, setLangs] = useState([{lang:"Telugu",level:"Native"},{lang:"English",level:"Fluent"},{lang:"Hindi",level:"Intermediate"}]);
  const [newSkill, setNewSkill] = useState("");
  const [newLang, setNewLang] = useState({lang:"",level:"Beginner"});
  const LEVELS = ["Beginner","Intermediate","Fluent","Native"];
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
      <div>
        <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4"><User size={16} className="text-[#4F3CC9]" /> Skills</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {skills.map((s) => <span key={s} className="flex items-center gap-1.5 px-3 py-1 bg-[#EDE9FF] text-[#4F3CC9] rounded-full text-sm font-medium">{s}<button onClick={() => setSkills((p) => p.filter((x) => x !== s))} className="text-[#4F3CC9]/50 hover:text-[#4F3CC9]"><X size={12} /></button></span>)}
        </div>
        <div className="flex gap-2">
          <input className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" placeholder="Add a skill..." value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && newSkill.trim()) { setSkills((p) => [...p, newSkill.trim()]); setNewSkill(""); }}} />
          <button onClick={() => { if (newSkill.trim()) { setSkills((p) => [...p, newSkill.trim()]); setNewSkill(""); }}} className="px-4 py-2 bg-[#4F3CC9] text-white rounded-xl text-sm font-medium hover:bg-[#3d2fa3]"><Plus size={14} /></button>
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Languages Known</h3>
        <div className="space-y-2 mb-3">
          {langs.map((l, i) => <div key={i} className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-xl"><div><p className="text-sm font-medium text-gray-900">{l.lang}</p><p className="text-xs text-gray-400">{l.level}</p></div><button onClick={() => setLangs((p) => p.filter((_, idx) => idx !== i))} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button></div>)}
        </div>
        <div className="flex gap-2">
          <input className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" placeholder="Language" value={newLang.lang} onChange={(e) => setNewLang({ ...newLang, lang: e.target.value })} />
          <select className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={newLang.level} onChange={(e) => setNewLang({ ...newLang, level: e.target.value })}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
          <button onClick={() => { if (newLang.lang.trim()) { setLangs((p) => [...p, newLang]); setNewLang({ lang: "", level: "Beginner" }); }}} className="px-4 py-2 bg-[#4F3CC9] text-white rounded-xl text-sm font-medium hover:bg-[#3d2fa3]"><Plus size={14} /></button>
        </div>
      </div>
    </div>
  );
}

// ── Government IDs ────────────────────────────────────────────
function GovtIdSection() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ aadhar: "XXXX XXXX 4567", pan: "ABCDE1234F", passport: "N/A", drivingLicense: "N/A", dob: "1996-09-15", bloodGroup: "O+", gender: "Male", maritalStatus: "Single", nationality: "Indian" });
  const [draft, setDraft] = useState({ ...form });
  const inp = (f: keyof typeof draft, label: string) => (
    <div key={f}>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      {editing ? <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]" value={draft[f]} onChange={(e) => setDraft({ ...draft, [f]: e.target.value })} /> : <p className="text-sm font-medium text-gray-900">{form[f] || "—"}</p>}
    </div>
  );
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2"><Lock size={16} className="text-[#4F3CC9]" /> Personal & Government IDs</h3>
        {!editing ? <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 text-sm text-[#4F3CC9] font-medium hover:underline"><Edit2 size={14} /> Edit</button> : <div className="flex gap-2"><button onClick={() => setEditing(false)} className="text-sm text-gray-500 font-medium">Cancel</button><button onClick={() => { setForm({ ...draft }); setEditing(false); }} className="flex items-center gap-1 text-xs bg-[#4F3CC9] text-white px-4 py-1.5 rounded-full"><Save size={12} /> Save</button></div>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {inp("dob","Date of Birth")}
        {inp("gender","Gender")}
        {inp("bloodGroup","Blood Group")}
        {inp("maritalStatus","Marital Status")}
        {inp("nationality","Nationality")}
        {inp("aadhar","Aadhar Number")}
        {inp("pan","PAN Number")}
        {inp("passport","Passport Number")}
        {inp("drivingLicense","Driving License")}
      </div>
    </div>
  );
}

const INIT_EDUCATION: EduEntry[] = [
  {
    id: "edu1",
    degree: "Bachelor of Technology - BTech",
    specialisation: "Mechanical Engineering",
    isCurrentlyStudent: false,
    startDate: "May-2015",
    completionDate: "May-2019",
    institute: "Kakinada Institute of Engineering and Technology",
    university: "JNTU Kakinada",
    grade: "7.8 CGPA",
    state: "Andhra Pradesh",
    country: "India",
    certificateFile: undefined,
    certificateName: undefined,
  },
];

interface DocItem {
  id: string;
  name: string;
  type: string;
  status: "Uploaded" | "Pending";
  fileUrl?: string;
  fileName?: string;
  isUserUploaded?: boolean;
}

const INIT_DOCS: DocItem[] = [
  { id: "1", name: "Offer Letter",           type: "PDF",  status: "Uploaded" },
  { id: "2", name: "Internship Letter",      type: "PDF",  status: "Uploaded" },
  { id: "3", name: "Experience Certificate", type: "PDF",  status: "Pending"  },
  { id: "4", name: "Aadhar Card",            type: "PDF",  status: "Pending"  },
  { id: "5", name: "PAN Card",               type: "PDF",  status: "Pending"  },
  { id: "6", name: "Bank Details / Passbook",type: "PDF",  status: "Pending"  },
  { id: "7", name: "Passport Size Photo",    type: "IMAGE",status: "Pending"  },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: "Arjun Sharma",
    email: "john.smith@company.com",
    phone: "+91 9876543211",
    emergencyContact: "+91 9876543200",
    currentAddress: "42, MG Road, Bengaluru, Karnataka - 560001",
    permanentAddress: "12, Sector 15, Noida, Uttar Pradesh - 201301",
  });
  const [draft, setDraft] = useState({ ...form });
  const [passwordForm, setPasswordForm] = useState({ current: "", newPw: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState<{ current?: string; newPw?: string; confirm?: string }>({});
  const [pwSuccess, setPwSuccess] = useState(false);
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false });
  const CURRENT_PASSWORD = "john@123"; // simulated stored password

  function getStrength(pw: string) {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  }

  function handlePasswordUpdate() {
    const errs: typeof pwErrors = {};
    if (!passwordForm.current) errs.current = "Please enter your current password.";
    else if (passwordForm.current !== CURRENT_PASSWORD) errs.current = "Current password is incorrect.";
    if (!passwordForm.newPw) errs.newPw = "New password is required.";
    else if (passwordForm.newPw.length < 8) errs.newPw = "Password must be at least 8 characters.";
    else if (passwordForm.newPw === passwordForm.current) errs.newPw = "New password must differ from current password.";
    if (!passwordForm.confirm) errs.confirm = "Please confirm your new password.";
    else if (passwordForm.confirm !== passwordForm.newPw) errs.confirm = "Passwords do not match.";
    setPwErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setPwSuccess(true);
    setPasswordForm({ current: "", newPw: "", confirm: "" });
    setPwErrors({});
    setTimeout(() => setPwSuccess(false), 4000);
  }
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [photoToast, setPhotoToast] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const certInputRef = useRef<{ [id: string]: HTMLInputElement | null }>({});

  // Education state
  const [education, setEducation] = useState<EduEntry[]>(INIT_EDUCATION);
  const [editEduId, setEditEduId] = useState<string | null>(null);
  const [eduDraft, setEduDraft] = useState<EduEntry | null>(null);
  const [eduToast, setEduToast] = useState<string | null>(null);

  const blankEdu = (): EduEntry => ({
    id: Date.now().toString(),
    degree: "",
    specialisation: "",
    isCurrentlyStudent: false,
    startDate: "",
    completionDate: "",
    institute: "",
    university: "",
    grade: "",
    state: "",
    country: "India",
    certificateFile: undefined,
    certificateName: undefined,
  });

  function startEditEdu(entry: EduEntry) {
    setEditEduId(entry.id);
    setEduDraft({ ...entry });
  }

  function saveEdu() {
    if (!eduDraft) return;
    setEducation((prev) => {
      const exists = prev.find((e) => e.id === eduDraft.id);
      return exists ? prev.map((e) => e.id === eduDraft.id ? eduDraft : e) : [...prev, eduDraft];
    });
    setEditEduId(null);
    setEduDraft(null);
    setEduToast("Education details saved.");
    setTimeout(() => setEduToast(null), 3000);
  }

  function deleteEdu(id: string) {
    setEducation((prev) => prev.filter((e) => e.id !== id));
  }

  function handleCertUpload(e: React.ChangeEvent<HTMLInputElement>, id: string) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (editEduId === id && eduDraft) {
      setEduDraft({ ...eduDraft, certificateFile: url, certificateName: file.name });
    }
    e.target.value = "";
  }

  // Documents state
  const [docs, setDocs] = useState<DocItem[]>(INIT_DOCS);
  const [viewDoc, setViewDoc] = useState<DocItem | null>(null);
  const [docToast, setDocToast] = useState<string | null>(null);

  function showDocToast(msg: string) {
    setDocToast(msg);
    setTimeout(() => setDocToast(null), 3000);
  }

  function handleDocUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const ext = file.name.split(".").pop()?.toUpperCase() ?? "FILE";
    const newDoc: DocItem = {
      id: Date.now().toString(),
      name: file.name.replace(/\.[^.]+$/, ""),
      type: ext,
      status: "Uploaded",
      fileUrl: url,
      fileName: file.name,
      isUserUploaded: true,
    };
    setDocs((prev) => [...prev, newDoc]);
    showDocToast(`"${newDoc.name}" uploaded successfully!`);
    e.target.value = "";
  }

  function handleDownload(doc: DocItem) {
    if (doc.fileUrl && doc.isUserUploaded) {
      const a = document.createElement("a");
      a.href = doc.fileUrl;
      a.download = doc.fileName ?? doc.name;
      a.click();
    } else {
      // Generate a simple mock PDF text blob for system docs
      const content = `HR Pulse Technologies\n\nDocument: ${doc.name}\nEmployee: Arjun Sharma (EMP001)\nDate: ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}\n\nThis is an official document issued by HR Pulse Technologies.\nPlease contact HR for queries.`;
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${doc.name}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      showDocToast(`"${doc.name}" downloaded.`);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreviewPhoto(ev.target?.result as string);
      setShowPhotoModal(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function confirmPhoto() {
    if (previewPhoto) {
      setProfilePhoto(previewPhoto);
      setPhotoToast(true);
      setTimeout(() => setPhotoToast(false), 3000);
    }
    setShowPhotoModal(false);
    setPreviewPhoto(null);
  }

  function removePhoto() {
    setProfilePhoto(null);
    setShowPhotoModal(false);
    setPreviewPhoto(null);
  }

  const tabs: ProfileTab[] = [
    "Overview",
    "Personal Details",
    "Employment Details",
    "Documents",
  ];

  const handleSave = () => {
    setForm({ ...draft });
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft({ ...form });
    setEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {photoToast && (
        <div className="fixed top-5 right-5 z-50 bg-green-600 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-2">
          <CheckCircle size={16} /> Profile photo updated successfully!
        </div>
      )}

      {/* Doc toast */}
      {docToast && (
        <div className="fixed top-5 right-5 z-50 bg-[#4F3CC9] text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-2">
          <CheckCircle size={16} /> {docToast}
        </div>
      )}

      {/* Document View Modal */}
      {viewDoc && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setViewDoc(null)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                  <FileText size={16} className="text-red-500" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{viewDoc.name}</p>
                  <p className="text-xs text-gray-400">{viewDoc.type} · {viewDoc.isUserUploaded ? viewDoc.fileName : "System Document"}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => handleDownload(viewDoc)} className="flex items-center gap-1.5 text-xs bg-[#4F3CC9] text-white px-3 py-1.5 rounded-full font-medium hover:bg-[#3d2fa3]">
                  <Download size={12} /> Download
                </button>
                <button onClick={() => setViewDoc(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><X size={18} /></button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6">
              {viewDoc.fileUrl && viewDoc.isUserUploaded ? (
                viewDoc.type === "PDF" || viewDoc.fileName?.endsWith(".pdf") ? (
                  <iframe src={viewDoc.fileUrl} className="w-full h-96 rounded-xl border border-gray-100" title={viewDoc.name} />
                ) : viewDoc.type.match(/^(PNG|JPG|JPEG|GIF|WEBP|SVG)$/) || viewDoc.fileName?.match(/\.(png|jpg|jpeg|gif|webp|svg)$/i) ? (
                  <img src={viewDoc.fileUrl} alt={viewDoc.name} className="max-w-full mx-auto rounded-xl border border-gray-100" />
                ) : (
                  <div className="text-center py-12 text-gray-400 text-sm">Preview not available for this file type.<br />Please download to view.</div>
                )
              ) : (
                <div className="bg-[#F5F3FF] rounded-xl p-8 space-y-4 font-mono text-sm text-gray-700">
                  <p className="text-center font-bold text-base text-gray-900">HR Pulse Technologies</p>
                  <hr className="border-[#4F3CC9]/20" />
                  <p><span className="text-gray-400">Document:</span> {viewDoc.name}</p>
                  <p><span className="text-gray-400">Employee:</span> Arjun Sharma (EMP001)</p>
                  <p><span className="text-gray-400">Department:</span> Engineering</p>
                  <p><span className="text-gray-400">Date Issued:</span> {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
                  <hr className="border-[#4F3CC9]/20" />
                  <p className="text-gray-500 text-xs leading-relaxed">This is an official document issued by HR Pulse Technologies to the above-named employee. This document is confidential and intended solely for the use of the individual named. For queries, please contact the HR department.</p>
                  <p className="text-center text-xs text-[#4F3CC9] font-semibold mt-4">✦ Verified & Sealed by HR Pulse ✦</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hidden file input for profile photo */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Hidden file input for documents */}
      <input
        ref={docInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.txt"
        className="hidden"
        onChange={handleDocUpload}
      />

      {/* Photo preview modal */}
      {showPhotoModal && previewPhoto && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowPhotoModal(false)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Preview Profile Photo</h3>
              <button onClick={() => setShowPhotoModal(false)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="flex flex-col items-center gap-4">
              <img src={previewPhoto} alt="Preview" className="w-32 h-32 rounded-full object-cover border-4 border-[#EDE9FF]" />
              <p className="text-sm text-gray-500">Does this look good?</p>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => { setShowPhotoModal(false); setPreviewPhoto(null); }} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={confirmPhoto} className="flex-1 bg-[#4F3CC9] text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-[#3d2fa3]">Save Photo</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-500 text-sm mt-1">
          Your personal and professional information.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5 overflow-x-auto w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab
                ? "bg-[#EDE9FF] text-[#4F3CC9]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "Overview" && (
        <div className="flex flex-col items-center gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 w-full max-w-xl mx-auto flex flex-col items-center text-center">
            <div className="relative mb-4 group">
              {profilePhoto ? (
                <img src={profilePhoto} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-[#EDE9FF]" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-[#EDE9FF] flex items-center justify-center text-[#4F3CC9] text-3xl font-bold">
                  JS
                </div>
              )}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                title="Change photo"
              >
                <Upload size={20} className="text-white" />
              </button>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{form.fullName}</h2>
            <p className="text-sm text-gray-500 mt-1">Frontend Engineer</p>
            <p className="text-sm text-gray-400">Engineering Department</p>

            <div className="flex items-center gap-2 mt-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                <CheckCircle size={12} /> Active
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                <Briefcase size={12} /> Full-Time
              </span>
            </div>

            <div className="w-full border-t border-gray-100 mt-6 pt-5 grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-xs text-gray-400">Email</p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {form.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Phone</p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {form.phone}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Employee ID</p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  EMP001
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Work Mode</p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  Remote
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 border border-gray-200 text-gray-700 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                <Upload size={15} /> Edit Profile Photo
              </button>
              {profilePhoto && (
                <button
                  onClick={removePhoto}
                  className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 font-medium"
                >
                  <X size={14} /> Remove
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Personal Details Tab */}
      {activeTab === "Personal Details" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <User size={16} className="text-[#4F3CC9]" />
                Personal Information
              </h3>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 text-sm text-[#4F3CC9] font-medium hover:underline"
                >
                  <Edit2 size={14} /> Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleCancel}
                    className="text-sm text-gray-500 hover:text-gray-700 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-1.5 text-sm bg-[#4F3CC9] text-white px-4 py-1.5 rounded-full font-medium hover:bg-[#3d2fa3]"
                  >
                    <Save size={13} /> Save Changes
                  </button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: "Full Name", key: "fullName" },
                { label: "Email ID", key: "email" },
                { label: "Phone Number", key: "phone" },
                { label: "Emergency Contact", key: "emergencyContact" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  {editing ? (
                    <input
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9]"
                      value={draft[key as keyof typeof draft]}
                      onChange={(e) =>
                        setDraft({ ...draft, [key]: e.target.value })
                      }
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-900">
                      {form[key as keyof typeof form]}
                    </p>
                  )}
                </div>
              ))}
              <div className="col-span-2">
                <p className="text-xs text-gray-400 mb-1">Current Address</p>
                {editing ? (
                  <textarea
                    rows={2}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9] resize-none"
                    value={draft.currentAddress}
                    onChange={(e) =>
                      setDraft({ ...draft, currentAddress: e.target.value })
                    }
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-900">
                    {form.currentAddress}
                  </p>
                )}
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-400 mb-1">Permanent Address</p>
                {editing ? (
                  <textarea
                    rows={2}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9] resize-none"
                    value={draft.permanentAddress}
                    onChange={(e) =>
                      setDraft({ ...draft, permanentAddress: e.target.value })
                    }
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-900">
                    {form.permanentAddress}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Education Details */}
          {eduToast && (
            <div className="fixed top-5 right-5 z-50 bg-green-600 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-2">
              <CheckCircle size={16} /> {eduToast}
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <GraduationCap size={16} className="text-[#4F3CC9]" />
                Education Details
              </h3>
              <button
                onClick={() => { const e = blankEdu(); setEducation((prev) => [...prev, e]); setEditEduId(e.id); setEduDraft(e); }}
                className="flex items-center gap-1.5 text-sm text-[#4F3CC9] font-medium border border-[#4F3CC9] px-3 py-1.5 rounded-full hover:bg-[#EDE9FF] transition-colors"
              >
                <Plus size={13} /> Add Education
              </button>
            </div>

            <div className="space-y-5">
              {education.map((edu) => {
                const isEditing = editEduId === edu.id && eduDraft;
                const d = isEditing ? eduDraft! : edu;

                const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
                  <div>
                    <p className="text-xs text-gray-400 mb-1">{label}</p>
                    {children}
                  </div>
                );

                const inp = (field: keyof EduEntry) => (
                  <input
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-[#4F3CC9]"
                    value={(d[field] as string) ?? ""}
                    onChange={(e) => setEduDraft({ ...d, [field]: e.target.value })}
                  />
                );

                return (
                  <div key={edu.id} className="border border-gray-100 rounded-2xl p-5 relative">
                    {/* Action buttons */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {!isEditing ? (
                        <>
                          <button onClick={() => startEditEdu(edu)} className="p-1.5 rounded-lg hover:bg-[#EDE9FF] text-[#4F3CC9]"><Edit2 size={13} /></button>
                          <button onClick={() => deleteEdu(edu.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={13} /></button>
                        </>
                      ) : (
                        <>
                          <button onClick={saveEdu} className="flex items-center gap-1 text-xs bg-[#4F3CC9] text-white px-3 py-1.5 rounded-full font-medium">
                            <Save size={12} /> Save
                          </button>
                          <button onClick={() => { setEditEduId(null); setEduDraft(null); if (!edu.degree) deleteEdu(edu.id); }} className="text-xs text-gray-500 hover:text-gray-700 font-medium border border-gray-200 px-3 py-1.5 rounded-full">
                            Cancel
                          </button>
                        </>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 pr-24">
                      {/* Degree */}
                      <div className="col-span-2">
                        <p className="text-xs text-gray-400 mb-1">Education Degree</p>
                        {isEditing ? (
                          <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]"
                            value={d.degree} onChange={(e) => setEduDraft({ ...d, degree: e.target.value })}>
                            <option value="">Select degree</option>
                            {DEGREES.map((deg) => <option key={deg}>{deg}</option>)}
                          </select>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">{d.degree || "—"}</p>
                        )}
                      </div>

                      {/* Specialisation */}
                      <Field label="Field of Specialisation">
                        {isEditing ? inp("specialisation") : <p className="text-sm font-medium text-gray-900">{d.specialisation || "—"}</p>}
                      </Field>

                      {/* Institute */}
                      <Field label="Institute / School Name">
                        {isEditing ? inp("institute") : <p className="text-sm font-medium text-gray-900">{d.institute || "—"}</p>}
                      </Field>

                      {/* University */}
                      <Field label="University / Board">
                        {isEditing ? inp("university") : <p className="text-sm font-medium text-gray-900">{d.university || "—"}</p>}
                      </Field>

                      {/* Grade */}
                      <Field label="Percentage / Grade / CGPA">
                        {isEditing ? inp("grade") : <p className="text-sm font-medium text-gray-900">{d.grade || "—"}</p>}
                      </Field>

                      {/* Currently a Student */}
                      <div className="col-span-2">
                        <p className="text-xs text-gray-400 mb-1">I Am Currently A Student</p>
                        {isEditing ? (
                          <div className="flex gap-3">
                            {["Yes", "No"].map((v) => (
                              <button key={v} type="button"
                                onClick={() => setEduDraft({ ...d, isCurrentlyStudent: v === "Yes" })}
                                className={`px-5 py-2 rounded-xl text-sm font-semibold border transition-all ${
                                  (d.isCurrentlyStudent ? "Yes" : "No") === v
                                    ? "bg-[#4F3CC9] text-white border-[#4F3CC9]"
                                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
                                }`}
                              >{v}</button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">{d.isCurrentlyStudent ? "Yes" : "No"}</p>
                        )}
                      </div>

                      {/* Start Date */}
                      <Field label="Start Date">
                        {isEditing ? (
                          <div className="flex gap-2">
                            <select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]"
                              value={d.startDate.split("-")[0] ?? ""}
                              onChange={(e) => setEduDraft({ ...d, startDate: `${e.target.value}-${d.startDate.split("-")[1] ?? ""}` })}>
                              <option value="">Month</option>
                              {MONTHS.map((m) => <option key={m}>{m}</option>)}
                            </select>
                            <select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]"
                              value={d.startDate.split("-")[1] ?? ""}
                              onChange={(e) => setEduDraft({ ...d, startDate: `${d.startDate.split("-")[0] ?? ""}-${e.target.value}` })}>
                              <option value="">Year</option>
                              {YEARS.map((y) => <option key={y}>{y}</option>)}
                            </select>
                          </div>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">{d.startDate || "—"}</p>
                        )}
                      </Field>

                      {/* Completion Date */}
                      {!d.isCurrentlyStudent && (
                        <Field label="Completion Date">
                          {isEditing ? (
                            <div className="flex gap-2">
                              <select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]"
                                value={d.completionDate.split("-")[0] ?? ""}
                                onChange={(e) => setEduDraft({ ...d, completionDate: `${e.target.value}-${d.completionDate.split("-")[1] ?? ""}` })}>
                                <option value="">Month</option>
                                {MONTHS.map((m) => <option key={m}>{m}</option>)}
                              </select>
                              <select className="flex-1 border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]"
                                value={d.completionDate.split("-")[1] ?? ""}
                                onChange={(e) => setEduDraft({ ...d, completionDate: `${d.completionDate.split("-")[0] ?? ""}-${e.target.value}` })}>
                                <option value="">Year</option>
                                {YEARS.map((y) => <option key={y}>{y}</option>)}
                              </select>
                            </div>
                          ) : (
                            <p className="text-sm font-medium text-gray-900">{d.completionDate || "—"}</p>
                          )}
                        </Field>
                      )}

                      {/* State */}
                      <Field label="State">
                        {isEditing ? inp("state") : <p className="text-sm font-medium text-gray-900">{d.state || "—"}</p>}
                      </Field>

                      {/* Country */}
                      <Field label="Country">
                        {isEditing ? (
                          <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4F3CC9]"
                            value={d.country} onChange={(e) => setEduDraft({ ...d, country: e.target.value })}>
                            {["India","USA","UK","Canada","Australia","Germany","Singapore","UAE","Other"].map((c) => <option key={c}>{c}</option>)}
                          </select>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">{d.country || "—"}</p>
                        )}
                      </Field>

                      {/* Certificate Upload */}
                      <div className="col-span-2">
                        <p className="text-xs text-gray-400 mb-1">Academic Certificate (Self Attested)</p>
                        {isEditing ? (
                          <div className="flex items-center gap-3">
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              className="hidden"
                              ref={(el) => { certInputRef.current[edu.id] = el; }}
                              onChange={(e) => handleCertUpload(e, edu.id)}
                            />
                            <button
                              onClick={() => certInputRef.current[edu.id]?.click()}
                              className="flex items-center gap-2 border border-dashed border-[#4F3CC9] text-[#4F3CC9] px-4 py-2 rounded-xl text-sm hover:bg-[#EDE9FF] transition-colors"
                            >
                              <Upload size={14} /> Upload Certificate
                            </button>
                            {d.certificateName && <span className="text-xs text-gray-500 truncate max-w-[180px]">{d.certificateName}</span>}
                          </div>
                        ) : (
                          <div className="flex items-center gap-3">
                            {d.certificateFile ? (
                              <>
                                <span className="text-sm font-medium text-gray-900 truncate max-w-[220px]">{d.certificateName}</span>
                                <a href={d.certificateFile} download={d.certificateName} className="text-xs text-[#4F3CC9] underline">Download</a>
                              </>
                            ) : (
                              <p className="text-sm font-medium text-gray-900">N/A</p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {education.length === 0 && (
                <div className="text-center py-10 text-gray-400 text-sm">
                  No education details added yet. Click &quot;Add Education&quot; to get started.
                </div>
              )}
            </div>
          </div>

          {/* Work Experience */}
          <WorkExperienceSection />

          {/* Skills & Languages */}
          <SkillsSection />

          {/* Government IDs */}
          <GovtIdSection />

          {/* Documents — View Only */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <FileText size={16} className="text-[#4F3CC9]" />
                My Documents
              </h3>
              <span className="text-xs text-gray-400 italic">Manage in Documents tab</span>
            </div>
            {docs.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No documents uploaded yet. Go to the Documents tab to upload.</p>
            ) : (
              <div className="space-y-3">
                {docs.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                        <FileText size={15} className="text-red-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                        <p className="text-xs text-gray-400">{doc.type}{doc.isUserUploaded ? " · Uploaded by you" : ""}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                        doc.status === "Uploaded" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {doc.status === "Uploaded" ? <><CheckCircle size={10} /> Uploaded</> : <><Clock size={10} /> Pending</>}
                      </span>
                      {doc.status === "Uploaded" && (
                        <button onClick={() => setViewDoc(doc)} className="flex items-center gap-1 text-xs text-[#4F3CC9] border border-[#4F3CC9]/30 px-3 py-1.5 rounded-full hover:bg-[#EDE9FF] transition-colors">
                          <Eye size={12} /> View
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* Employment Details Tab */}
      {activeTab === "Employment Details" && (
        <div className="space-y-5">

          {/* Basic Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-5">
              <Building2 size={16} className="text-[#4F3CC9]" />
              Employment Details
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Employee ID",      value: "EMP001" },
                { label: "Designation",      value: "Frontend Engineer" },
                { label: "Department",       value: "Engineering" },
                { label: "Employment Type",  value: "Full-Time" },
                { label: "Work Mode",        value: "Remote" },
                { label: "Date of Joining",  value: "10 Mar 2022" },
                { label: "Reporting Manager",value: "Jane Doe" },
                { label: "Location",         value: "Bengaluru, Karnataka" },
                { label: "Band",             value: "B3" },
                { label: "Grade",            value: "Senior" },
                { label: "Notice Period",    value: "60 Days" },
                { label: "Probation Status", value: "Confirmed" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <p className="text-sm font-semibold text-gray-900">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#F5F3FF] rounded-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#EDE9FF] flex items-center justify-center">
                <MapPin size={14} className="text-[#4F3CC9]" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Office Location</p>
                <p className="text-sm font-medium text-gray-900">HR Pulse Technologies, 5th Floor, Tower B, Prestige Tech Park, Bengaluru — 560103</p>
              </div>
            </div>
          </div>

          {/* Work Role History */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-5">
              <Briefcase size={16} className="text-[#4F3CC9]" />
              Work Role <span className="text-gray-400 font-normal text-sm">(4)</span>
            </h3>
            <div className="space-y-4">
              {[
                {
                  current: true,
                  company: "HR Pulse Technologies Pvt. Ltd.",
                  dept: "Engineering – Frontend",
                  designation: "Frontend Engineer",
                  band: "B3",
                  grade: "Senior",
                  from: "10 Mar 2022",
                  to: "Present",
                },
                {
                  current: false,
                  company: "HR Pulse Technologies Pvt. Ltd.",
                  dept: "Engineering – Frontend",
                  designation: "Junior Frontend Developer",
                  band: "B2",
                  grade: "Junior",
                  from: "10 Mar 2022",
                  to: "09 Mar 2023",
                },
                {
                  current: false,
                  company: "Infosys Ltd.",
                  dept: "Digital Experience",
                  designation: "Software Engineer",
                  band: "SE",
                  grade: "N/A",
                  from: "01 Jul 2019",
                  to: "28 Feb 2022",
                },
                {
                  current: false,
                  company: "Infosys Ltd.",
                  dept: "Digital Experience",
                  designation: "Trainee Engineer",
                  band: "SE",
                  grade: "N/A",
                  from: "01 Jul 2019",
                  to: "31 Dec 2019",
                },
              ].map((role, i) => (
                <div key={i} className="bg-gray-50 rounded-2xl p-5 relative">
                  {role.current && (
                    <span className="absolute top-4 right-4 text-xs font-semibold bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full">Current</span>
                  )}
                  <div className="grid grid-cols-2 gap-3 pr-20">
                    <div className="col-span-2">
                      <p className="text-xs text-gray-400">Group Company</p>
                      <p className="text-sm font-semibold text-gray-900 mt-0.5">{role.company}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Department</p>
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{role.dept}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Designation</p>
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{role.designation}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Band</p>
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{role.band}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Grade</p>
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{role.grade}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-gray-400">From – To</p>
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{role.from} – {role.to}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Manager History */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-5">
              <User size={16} className="text-[#4F3CC9]" />
              Manager <span className="text-gray-400 font-normal text-sm">(3)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: "Jane Doe",      initials: "JD", current: true,  from: "10 Mar 2022", to: "Present",     role: "Engineering Lead" },
                { name: "Rahul Sharma",  initials: "RS", current: false, from: "01 Jan 2021", to: "09 Mar 2022", role: "Tech Manager" },
                { name: "Priya Kapoor",  initials: "PK", current: false, from: "01 Jul 2019", to: "31 Dec 2020", role: "Senior Manager" },
              ].map((mgr, i) => (
                <div key={i} className="flex items-start gap-4 bg-gray-50 rounded-2xl p-4 relative">
                  {mgr.current && (
                    <span className="absolute top-3 right-3 text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Current</span>
                  )}
                  <div className="w-11 h-11 rounded-full bg-[#EDE9FF] flex items-center justify-center text-[#4F3CC9] font-bold text-sm shrink-0">
                    {mgr.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{mgr.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{mgr.role}</p>
                    <div className="mt-2">
                      <p className="text-xs text-gray-400">From – To</p>
                      <p className="text-xs font-medium text-gray-700 mt-0.5">{mgr.from} – {mgr.to}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Documents Tab */}
      {activeTab === "Documents" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FileText size={16} className="text-[#4F3CC9]" />
              Documents
              <span className="ml-1 text-xs bg-[#EDE9FF] text-[#4F3CC9] px-2 py-0.5 rounded-full font-semibold">{docs.length}</span>
            </h3>
            <button
              onClick={() => docInputRef.current?.click()}
              className="flex items-center gap-2 bg-[#4F3CC9] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#3d2fa3] transition-colors"
            >
              <Upload size={14} /> Upload Document
            </button>
          </div>
          <div className="space-y-3">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-[#F5F3FF] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <FileText size={16} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-400">{doc.type}{doc.isUserUploaded ? " · Uploaded by you" : ""}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {doc.status === "Uploaded" ? (
                    <>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <CheckCircle size={11} /> Uploaded
                      </span>
                      <button
                        onClick={() => setViewDoc(doc)}
                        className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#4F3CC9] font-medium border border-gray-200 px-3 py-1.5 rounded-full transition-colors hover:border-[#4F3CC9]"
                      >
                        <Eye size={13} /> View
                      </button>
                      <button
                        onClick={() => handleDownload(doc)}
                        className="flex items-center gap-1.5 text-xs text-white bg-[#4F3CC9] hover:bg-[#3d2fa3] font-medium px-3 py-1.5 rounded-full transition-colors"
                      >
                        <Download size={13} /> Download
                      </button>
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
                        <Clock size={11} /> Pending
                      </span>
                      <button
                        onClick={() => docInputRef.current?.click()}
                        className="flex items-center gap-1.5 text-xs text-[#4F3CC9] border border-[#4F3CC9] px-3 py-1.5 rounded-full font-medium hover:bg-[#EDE9FF] transition-colors"
                      >
                        <Upload size={12} /> Upload
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => { setDocs((prev) => prev.filter((d) => d.id !== doc.id)); showDocToast(`"${doc.name}" deleted.`); }}
                    className="p-2 rounded-full text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4">Accepted formats: PDF, DOC, DOCX, PNG, JPG, JPEG, TXT · Max size: 5 MB</p>
        </div>
      )}
    </div>
  );
}
