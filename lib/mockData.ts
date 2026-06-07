import { Employee, AttendanceRecord, LeaveRequest, Candidate, Goal, PayrollRecord, OnboardingRecord, JobPosting } from "./types";

export const mockEmployees: Employee[] = [
  { id: "1", employeeId: "EMP001", name: "Jane Doe", email: "jane.doe@company.com", phone: "+91 9876543210", designation: "HR Manager", department: "Human Resources", reportingManager: "CEO", workMode: "Hybrid", employmentType: "Full-Time", doj: "2022-01-15", status: "Active", salary: 85000 },
  { id: "2", employeeId: "EMP002", name: "John Smith", email: "john.smith@company.com", phone: "+91 9876543211", designation: "Product Designer", department: "Engineering", reportingManager: "Jane Doe", workMode: "Remote", employmentType: "Full-Time", doj: "2022-03-10", status: "Active", salary: 92000 },
  { id: "3", employeeId: "EMP003", name: "Alice Johnson", email: "alice.j@company.com", phone: "+91 9876543212", designation: "Product Designer", department: "Design", reportingManager: "John Smith", workMode: "On-site", employmentType: "Full-Time", doj: "2021-06-01", status: "On Leave", salary: 78000 },
  { id: "4", employeeId: "EMP004", name: "Bob Williams", email: "bob.w@company.com", phone: "+91 9876543213", designation: "Marketing Lead", department: "Marketing", reportingManager: "Jane Doe", workMode: "Hybrid", employmentType: "Full-Time", doj: "2023-02-20", status: "Active", salary: 70000 },
  { id: "5", employeeId: "EMP005", name: "Emma Brown", email: "emma.b@company.com", phone: "+91 9876543214", designation: "Sales Rep", department: "Sales", reportingManager: "Bob Williams", workMode: "On-site", employmentType: "Full-Time", doj: "2023-08-15", status: "Inactive", salary: 55000 },
  { id: "6", employeeId: "EMP006", name: "Michael Davis", email: "michael.d@company.com", phone: "+91 9876543215", designation: "Frontend Engineer", department: "Engineering", reportingManager: "John Smith", workMode: "Remote", employmentType: "Full-Time", doj: "2022-11-01", status: "Active", salary: 88000 },
  { id: "7", employeeId: "EMP007", name: "Sarah Wilson", email: "sarah.w@company.com", phone: "+91 9876543216", designation: "Backend Engineer", department: "Engineering", reportingManager: "John Smith", workMode: "Remote", employmentType: "Full-Time", doj: "2021-09-15", status: "Probation", salary: 82000 },
  { id: "8", employeeId: "EMP008", name: "David Lee", email: "david.l@company.com", phone: "+91 9876543217", designation: "Finance Analyst", department: "Finance", reportingManager: "Jane Doe", workMode: "On-site", employmentType: "Full-Time", doj: "2020-04-10", status: "Active", salary: 75000 },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: "1", employeeId: "EMP001", employeeName: "Jane Doe", date: "2026-05-23", checkIn: "09:41 AM", checkOut: "05:41 PM", workingHours: "8h 00m", status: "Present" },
  { id: "2", employeeId: "EMP002", employeeName: "John Smith", date: "2026-05-23", checkIn: "08:48 AM", checkOut: "04:48 PM", workingHours: "8h 00m", status: "Present" },
  { id: "3", employeeId: "EMP003", employeeName: "Alice Johnson", date: "2026-05-23", checkIn: "", checkOut: "", workingHours: "-", status: "Leave" },
  { id: "4", employeeId: "EMP004", employeeName: "Bob Williams", date: "2026-05-23", checkIn: "10:15 AM", checkOut: "05:00 PM", workingHours: "6h 45m", status: "Half Day" },
  { id: "5", employeeId: "EMP005", employeeName: "Emma Brown", date: "2026-05-23", checkIn: "", checkOut: "", workingHours: "-", status: "Absent" },
  { id: "6", employeeId: "EMP006", employeeName: "Michael Davis", date: "2026-05-23", checkIn: "09:02 AM", checkOut: "06:00 PM", workingHours: "8h 58m", status: "Present" },
];

export const mockLeaveRequests: LeaveRequest[] = [
  { id: "1", employeeId: "EMP003", employeeName: "Alice Johnson", leaveType: "Annual Leave", startDate: "2026-05-20", endDate: "2026-05-25", days: 5, reason: "Family vacation", status: "Approved", approvedBy: "Jane Doe", requestDate: "2026-05-15" },
  { id: "2", employeeId: "EMP004", employeeName: "Bob Williams", leaveType: "Sick Leave", startDate: "2026-05-28", endDate: "2026-05-29", days: 2, reason: "Medical appointment", status: "Pending", requestDate: "2026-05-22" },
  { id: "3", employeeId: "EMP007", employeeName: "Sarah Wilson", leaveType: "Casual Leave", startDate: "2026-06-02", endDate: "2026-06-02", days: 1, reason: "Personal work", status: "Pending", requestDate: "2026-05-21" },
  { id: "4", employeeId: "EMP005", employeeName: "Emma Brown", leaveType: "Emergency Leave", startDate: "2026-05-10", endDate: "2026-05-11", days: 2, reason: "Family emergency", status: "Rejected", requestDate: "2026-05-09" },
];

export const mockCandidates: Candidate[] = [
  { id: "1", candidateId: "CAN001", name: "Sarah Jenkins", email: "sarah.j@example.com", phone: "+91 9988776655", role: "Frontend Developer", department: "Engineering", experience: "4 Years", source: "LinkedIn", status: "Interview Scheduled" },
  { id: "2", candidateId: "CAN002", name: "Michael Chang", email: "m.chang@example.com", phone: "+91 9988776644", role: "Product Manager", department: "Product", experience: "6 Years", source: "Career Page", status: "Applied" },
  { id: "3", candidateId: "CAN003", name: "Emily Rodriguez", email: "emily.r@example.com", phone: "+91 9988776633", role: "UI/UX Designer", department: "Design", experience: "3 Years", source: "Referral", status: "Offer Released" },
  { id: "4", candidateId: "CAN004", name: "James Miller", email: "james.m@example.com", phone: "+91 9988776622", role: "Backend Engineer", department: "Engineering", experience: "5 Years", source: "LinkedIn", status: "Screening" },
  { id: "5", candidateId: "CAN005", name: "Lisa Chen", email: "lisa.c@example.com", phone: "+91 9988776611", role: "Data Analyst", department: "Analytics", experience: "2 Years", source: "Indeed", status: "Joined" },
];

export const mockGoals: Goal[] = [
  { id: "1", employeeId: "EMP001", employeeName: "Jane Doe", department: "Human Resources", goalName: "Q3 Human Resources Targets", description: "Achieve key results and deliverables for Q3", kpi: "Employee satisfaction > 85%", deadline: "2026-09-30", progress: 0, status: "Not Started" },
  { id: "2", employeeId: "EMP002", employeeName: "John Smith", department: "Engineering", goalName: "Q3 Engineering Targets", description: "Achieve key results and deliverables for Q3", kpi: "Ship 3 major features", deadline: "2026-09-30", progress: 45, status: "In Progress" },
  { id: "3", employeeId: "EMP003", employeeName: "Alice Johnson", department: "Design", goalName: "Q3 Design Targets", description: "Achieve key results and deliverables for Q3", kpi: "Complete design system v2", deadline: "2026-09-30", progress: 100, status: "Completed" },
  { id: "4", employeeId: "EMP004", employeeName: "Bob Williams", department: "Marketing", goalName: "Q3 Marketing Targets", description: "Achieve key results and deliverables for Q3", kpi: "Increase leads by 30%", deadline: "2026-09-30", progress: 0, status: "Not Started" },
  { id: "5", employeeId: "EMP005", employeeName: "Emma Brown", department: "Sales", goalName: "Q3 Sales Targets", description: "Achieve key results and deliverables for Q3", kpi: "Close 20 deals", deadline: "2026-09-30", progress: 60, status: "In Progress" },
];

export const mockPayroll: PayrollRecord[] = [
  { id: "1", employeeId: "EMP001", employeeName: "Jane Doe", department: "Human Resources", month: "2026-05", basic: 4500, allowances: 2300, deductions: 1220, netSalary: 5580, paymentStatus: "Paid" },
  { id: "2", employeeId: "EMP002", employeeName: "John Smith", department: "Engineering", month: "2026-05", basic: 6600, allowances: 2640, deductions: 1936, netSalary: 7304, paymentStatus: "Paid" },
  { id: "3", employeeId: "EMP003", employeeName: "Alice Johnson", department: "Design", month: "2026-05", basic: 5200, allowances: 2080, deductions: 1452, netSalary: 5828, paymentStatus: "Pending" },
  { id: "4", employeeId: "EMP004", employeeName: "Bob Williams", department: "Marketing", month: "2026-05", basic: 4800, allowances: 1920, deductions: 1344, netSalary: 5376, paymentStatus: "Paid" },
  { id: "5", employeeId: "EMP005", employeeName: "Emma Brown", department: "Sales", month: "2026-05", basic: 3800, allowances: 1520, deductions: 1064, netSalary: 4256, paymentStatus: "Pending" },
];

export const mockOnboarding: OnboardingRecord[] = [
  {
    id: "1", employeeId: "EMP009", employeeName: "Emily Chen", role: "Frontend Engineer", department: "Engineering", startDate: "2026-05-01", progress: 71,
    tasks: [
      { id: "t1", title: "Complete paperwork", completed: true },
      { id: "t2", title: "Setup workstation", completed: true },
      { id: "t3", title: "Meet team members", completed: true },
      { id: "t4", title: "Complete HR orientation", completed: true },
      { id: "t5", title: "Submit documents", completed: false },
      { id: "t6", title: "Complete training modules", completed: false },
      { id: "t7", title: "First project assignment", completed: false },
    ]
  },
  {
    id: "2", employeeId: "EMP010", employeeName: "Marcus Johnson", role: "Product Marketing Manager", department: "Marketing", startDate: "2026-05-15", progress: 14,
    tasks: [
      { id: "t1", title: "Complete paperwork", completed: true },
      { id: "t2", title: "Setup workstation", completed: false },
      { id: "t3", title: "Meet team members", completed: false },
      { id: "t4", title: "Complete HR orientation", completed: false },
      { id: "t5", title: "Submit documents", completed: false },
      { id: "t6", title: "Complete training modules", completed: false },
      { id: "t7", title: "First project assignment", completed: false },
    ]
  }
];

export const mockJobPostings: JobPosting[] = [
  { id: "1", title: "Senior Frontend Engineer", department: "Engineering", datePosted: "2026-04-10", status: "Published", applicants: 24 },
  { id: "2", title: "UX/UI Designer", department: "Design", datePosted: "2026-04-12", status: "Published", applicants: 18 },
  { id: "3", title: "Marketing Lead", department: "Marketing", datePosted: "2026-04-15", status: "Draft", applicants: 0 },
  { id: "4", title: "Backend Engineer", department: "Engineering", datePosted: "2026-04-20", status: "Published", applicants: 31 },
];

export const attendanceTrend = [
  { month: "Jan", present: 92, absent: 5, leave: 3 },
  { month: "Feb", present: 88, absent: 7, leave: 5 },
  { month: "Mar", present: 94, absent: 4, leave: 2 },
  { month: "Apr", present: 90, absent: 6, leave: 4 },
  { month: "May", present: 87, absent: 8, leave: 5 },
];

export const hiringFunnel = [
  { stage: "Applied", count: 120 },
  { stage: "Screening", count: 80 },
  { stage: "Interview", count: 45 },
  { stage: "Offer", count: 18 },
  { stage: "Hired", count: 12 },
];

export const departmentHeadcount = [
  { dept: "Engineering", count: 12 },
  { dept: "Design", count: 5 },
  { dept: "Marketing", count: 6 },
  { dept: "Sales", count: 8 },
  { dept: "HR", count: 3 },
  { dept: "Finance", count: 4 },
];

export const monthlyHiringTrend = [
  { month: "Jan", hired: 3 },
  { month: "Feb", hired: 5 },
  { month: "Mar", hired: 2 },
  { month: "Apr", hired: 7 },
  { month: "May", hired: 4 },
];

export const attritionTrend = [
  { month: "Jan", rate: 2.1 },
  { month: "Feb", rate: 1.8 },
  { month: "Mar", rate: 3.2 },
  { month: "Apr", rate: 2.5 },
  { month: "May", rate: 1.9 },
];
