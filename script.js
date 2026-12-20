/* =====================================================================
   FitNation Gym — Nidaamka Dhammeystiran ee Maamulka Gym-ka
   Pure Vanilla JavaScript (ES6+) · Zero Frameworks · localStorage Demo
   ===================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "fitnation_gym_v1";
  const SESSION_KEY = "fitnation_gym_session_v1";
  const ACCESS_DENIED_MSG = "Ma lihid oggolaanshaha gelitaanka qaybtaan.";

  const IMG = {
    hero: "/src/assets/images/gym_hero_training_1797781614902.jpg",
    equipment: "/src/assets/images/gym_equipment_floor_1797781615585.jpg",
    trainers: "/src/assets/images/gym_trainers_coaching_1797781615743.jpg",
    meal: "/src/assets/images/healthy_meal_bowl_1797781616102.jpg",
    protein: "/src/assets/images/protein_shake_pack_1797781616206.jpg",
    juice: "/src/assets/images/fresh_fruits_smoothie_1797781617287.jpg",
  };

  const PLANS = {
    monthly: { id: "monthly", name: "Bille", days: 30, price: 35 },
    quarterly: { id: "quarterly", name: "Saddex-bille", days: 90, price: 90 },
    yearly: { id: "yearly", name: "Sannadle", days: 365, price: 320 },
  };

  const ROLES = [
    "Admin",
    "Manager",
    "Accountant",
    "Receptionist",
    "Trainer",
    "Other Users",
  ];

  const ROLE_LABELS_SO = {
    Admin: "Admin (Maamule Guud)",
    Manager: "Manager (Maareeye)",
    Accountant: "Accountant (Xisaabiye)",
    Receptionist: "Receptionist (Soo-dhoweeye)",
    Trainer: "Trainer (Tababare)",
    "Other Users": "Other Users (Isticmaale Kale)",
  };

  const MODULES = [
    { id: "dashboard", label: "Dashboard-ka Guud", group: "Guud", icon: "grid" },
    { id: "members", label: "Maamulka Xubnaha", group: "Hawlgalka", icon: "users" },
    { id: "workouts", label: "Maamulka Jimicsiyada", group: "Hawlgalka", icon: "activity" },
    { id: "qr", label: "QR Code Imaanshaha", group: "Hawlgalka", icon: "qr" },
    { id: "delivery", label: "Cuntooyinka & Delivery", group: "Adeegyada", icon: "bag" },
    { id: "accounting", label: "Accounting (Xisaabaadka)", group: "Maaliyadda", icon: "book" },
    { id: "finance", label: "Finance (Maaliyadda)", group: "Maaliyadda", icon: "chart" },
    { id: "cash", label: "Cash Management", group: "Maaliyadda", icon: "cash" },
    { id: "hrm", label: "HRM (Shaqaalaha)", group: "Maamulka", icon: "briefcase" },
    { id: "marketing", label: "Marketing (Suuqgeynta)", group: "Maamulka", icon: "megaphone" },
    { id: "supply", label: "Supply Chain (Sahayda)", group: "Maamulka", icon: "box" },
    { id: "chatbot", label: "Kaaliyaha (Demo)", group: "Caawimaad", icon: "chat" },
    { id: "users", label: "Maamulka Isticmaalayaasha", group: "Amniga", icon: "shield" },
  ];

  const ROLE_DEFAULT_PERMISSIONS = {
    Admin: MODULES.map((m) => m.id),
    Manager: [
      "dashboard", "members", "workouts", "qr", "hrm", "marketing",
      "supply", "delivery", "finance", "cash", "chatbot",
    ],
    Accountant: ["dashboard", "accounting", "finance", "cash", "hrm", "chatbot"],
    Receptionist: ["dashboard", "members", "qr", "delivery", "chatbot"],
    Trainer: ["dashboard", "workouts", "qr", "chatbot"],
    "Other Users": ["dashboard", "delivery", "chatbot"],
  };

  const ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="6" height="6"/><rect x="15" y="3" width="6" height="6"/><rect x="3" y="15" width="6" height="6"/><path d="M15 15h2v2h-2zM19 15h2v6h-6v-2h4z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  };

  /* ---------------- UTILITIES ---------------- */
  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtMoney(n) {
    const num = Number(n) || 0;
    return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDays(dateStr, days) {
    const d = new Date(dateStr + "T00:00:00");
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function daysBetween(a, b) {
    const d1 = new Date(a + "T00:00:00").getTime();
    const d2 = new Date(b + "T00:00:00").getTime();
    return Math.round((d2 - d1) / 86400000);
  }

  function nowTime() {
    return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 5);
  }

  function getMemberStatus(member) {
    const diff = daysBetween(todayStr(), member.expiryDate);
    if (diff < 0) return { key: "expired", label: "Dhacay", cls: "status-danger", daysLeft: diff };
    if (diff <= 7) return { key: "expiring", label: `Dhacaya (${diff} maalin)`, cls: "status-warning", daysLeft: diff };
    return { key: "active", label: "Firfircoon", cls: "status-active", daysLeft: diff };
  }

  function downloadCSV(filename, headers, rows) {
    const csvLines = [headers.join(",")];
    rows.forEach((r) => {
      csvLines.push(
        r.map((cell) => `"${String(cell == null ? "" : cell).replace(/"/g, '""')}"`).join(",")
      );
    });
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Warbixinta CSV waa la soo dejiyay.", "success");
  }

  /* ---------------- DEFAULT DEMO SEED ---------------- */
  function createSeedData() {
    const today = todayStr();
    return {
      users: [
        {
          id: "u-admin", username: "admin", password: "4774",
          fullName: "Cabdiraxmaan Maxamed", role: "Admin", status: "active",
          permissions: ROLE_DEFAULT_PERMISSIONS.Admin.slice(), createdAt: addDays(today, -120),
        },
        {
          id: "u-manager", username: "manager", password: "4774",
          fullName: "Hodan Cali Yuusuf", role: "Manager", status: "active",
          permissions: ROLE_DEFAULT_PERMISSIONS.Manager.slice(), createdAt: addDays(today, -100),
        },
        {
          id: "u-accountant", username: "accountant", password: "4774",
          fullName: "Faysal Xasan Nuur", role: "Accountant", status: "active",
          permissions: ROLE_DEFAULT_PERMISSIONS.Accountant.slice(), createdAt: addDays(today, -95),
        },
        {
          id: "u-receptionist", username: "receptionist", password: "4774",
          fullName: "Aamina Jaamac Warsame", role: "Receptionist", status: "active",
          permissions: ROLE_DEFAULT_PERMISSIONS.Receptionist.slice(), createdAt: addDays(today, -80),
        },
        {
          id: "u-trainer", username: "trainer", password: "4774",
          fullName: "Sharmaarke Cilmi", role: "Trainer", status: "active",
          permissions: ROLE_DEFAULT_PERMISSIONS.Trainer.slice(), createdAt: addDays(today, -75),
        },
        {
          id: "u-other", username: "delivery", password: "123",
          fullName: "Yaxye Ibraahim", role: "Other Users", status: "active",
          permissions: ["dashboard", "delivery", "marketing", "chatbot"], createdAt: addDays(today, -40),
        },
      ],
      staff: [
        { id: "ST-01", name: "Sharmaarke Cilmi", role: "Tababare Sare", department: "Tababarka", phone: "0615001122", salary: 650, status: "active", hireDate: addDays(today, -360), specialty: "Awood & Muruqyo", rating: 4.9, isTrainer: true },
        { id: "ST-02", name: "Maryan Axmed Geedi", role: "Tababare Gaar ah", department: "Tababarka", phone: "0615002233", salary: 600, status: "active", hireDate: addDays(today, -280), specialty: "Miisaan Dhimis & Cardio", rating: 4.8, isTrainer: true },
        { id: "ST-03", name: "Liibaan Cumar Rooble", role: "Tababare CrossFit", department: "Tababarka", phone: "0615003344", salary: 580, status: "active", hireDate: addDays(today, -210), specialty: "CrossFit & Dabacsanaan", rating: 4.7, isTrainer: true },
        { id: "ST-04", name: "Faysal Xasan Nuur", role: "Xisaabiye", department: "Maaliyadda", phone: "0615004455", salary: 720, status: "active", hireDate: addDays(today, -300), specialty: "Xisaabaadka", rating: 4.9, isTrainer: false },
        { id: "ST-05", name: "Aamina Jaamac Warsame", role: "Soo-dhoweeye", department: "Xubnaha", phone: "0615005566", salary: 420, status: "active", hireDate: addDays(today, -190), specialty: "Adeegga Macaamiisha", rating: 4.6, isTrainer: false },
        { id: "ST-06", name: "Yaxye Ibraahim", role: "Delivery & Cunto", department: "Cuntooyinka", phone: "0615006677", salary: 380, status: "active", hireDate: addDays(today, -140), specialty: "Gaarsiinta & Nafaqada", rating: 4.5, isTrainer: false },
      ],
      members: [
        { id: "FN-1001", name: "Cabdullaahi Xasan Cali", phone: "0612345601", email: "abdullahi@fitnation.so", gender: "Lab", planId: "yearly", startDate: addDays(today, -60), expiryDate: addDays(today, 305), trainerId: "ST-01", qrCode: "FITNATION-FN-1001" },
        { id: "FN-1002", name: "Fartuun Maxamuud Warsame", phone: "0612345602", email: "fartuun@fitnation.so", gender: "Dheddig", planId: "quarterly", startDate: addDays(today, -25), expiryDate: addDays(today, 65), trainerId: "ST-02", qrCode: "FITNATION-FN-1002" },
        { id: "FN-1003", name: "Mustafe Cismaan Nuur", phone: "0612345603", email: "mustafe@fitnation.so", gender: "Lab", planId: "monthly", startDate: addDays(today, -26), expiryDate: addDays(today, 4), trainerId: "ST-01", qrCode: "FITNATION-FN-1003" },
        { id: "FN-1004", name: "Naciima Siciid Barre", phone: "0612345604", email: "naciima@fitnation.so", gender: "Dheddig", planId: "monthly", startDate: addDays(today, -40), expiryDate: addDays(today, -10), trainerId: "ST-02", qrCode: "FITNATION-FN-1004" },
        { id: "FN-1005", name: "Khaalid Axmed Daahir", phone: "0612345605", email: "khaalid@fitnation.so", gender: "Lab", planId: "quarterly", startDate: addDays(today, -15), expiryDate: addDays(today, 75), trainerId: "ST-03", qrCode: "FITNATION-FN-1005" },
        { id: "FN-1006", name: "Sahra Yuusuf Ciise", phone: "0612345606", email: "sahra@fitnation.so", gender: "Dheddig", planId: "yearly", startDate: addDays(today, -110), expiryDate: addDays(today, 255), trainerId: "ST-02", qrCode: "FITNATION-FN-1006" },
        { id: "FN-1007", name: "Bashiir Ibraahim Qasim", phone: "0612345607", email: "bashiir@fitnation.so", gender: "Lab", planId: "monthly", startDate: addDays(today, -36), expiryDate: addDays(today, -6), trainerId: "ST-01", qrCode: "FITNATION-FN-1007" },
        { id: "FN-1008", name: "Ikraan Cabdiqaadir", phone: "0612345608", email: "ikraan@fitnation.so", gender: "Dheddig", planId: "monthly", startDate: addDays(today, -24), expiryDate: addDays(today, 6), trainerId: "ST-03", qrCode: "FITNATION-FN-1008" },
      ],
      payments: [
        { id: "PAY-101", memberId: "FN-1001", memberName: "Cabdullaahi Xasan Cali", amount: 320, planName: "Sannadle", method: "EVC Plus", date: addDays(today, -12), note: "Cusboonaysiin sannadle" },
        { id: "PAY-102", memberId: "FN-1002", memberName: "Fartuun Maxamuud Warsame", amount: 90, planName: "Saddex-bille", method: "Cash", date: addDays(today, -8), note: "Diiwaangelin cusub" },
        { id: "PAY-103", memberId: "FN-1005", memberName: "Khaalid Axmed Daahir", amount: 90, planName: "Saddex-bille", method: "eDahab", date: addDays(today, -5), note: "Diiwaangelin cusub" },
        { id: "PAY-104", memberId: "FN-1008", memberName: "Ikraan Cabdiqaadir", amount: 35, planName: "Bille", method: "Cash", date: addDays(today, -2), note: "Lacag bixin bille ah" },
        { id: "PAY-105", memberId: "FN-1003", memberName: "Mustafe Cismaan Nuur", amount: 35, planName: "Bille", method: "Cash", date: today, note: "Lacag bixin degdeg ah" },
      ],
      attendance: [
        { id: "ATT-1", memberId: "FN-1001", memberName: "Cabdullaahi Xasan Cali", date: today, time: "07:15", method: "QR Scan", status: "Firfircoon" },
        { id: "ATT-2", memberId: "FN-1002", memberName: "Fartuun Maxamuud Warsame", date: today, time: "08:40", method: "QR Scan", status: "Firfircoon" },
        { id: "ATT-3", memberId: "FN-1005", memberName: "Khaalid Axmed Daahir", date: today, time: "09:10", method: "Gacanta", status: "Firfircoon" },
      ],
      staffAttendance: [
        { id: "SA-1", staffId: "ST-01", staffName: "Sharmaarke Cilmi", date: today, status: "Jooga", checkIn: "06:30" },
        { id: "SA-2", staffId: "ST-02", staffName: "Maryan Axmed Geedi", date: today, status: "Jooga", checkIn: "06:45" },
        { id: "SA-3", staffId: "ST-03", staffName: "Liibaan Cumar Rooble", date: today, status: "Daahay", checkIn: "07:20" },
        { id: "SA-4", staffId: "ST-04", staffName: "Faysal Xasan Nuur", date: today, status: "Jooga", checkIn: "08:00" },
        { id: "SA-5", staffId: "ST-05", staffName: "Aamina Jaamac Warsame", date: today, status: "Jooga", checkIn: "06:55" },
      ],
      payroll: [
        { id: "PR-1", staffId: "ST-01", staffName: "Sharmaarke Cilmi", month: today.slice(0, 7), baseSalary: 650, bonus: 50, deduction: 0, netPay: 700, status: "La Bixiyay", paidDate: addDays(today, -3) },
        { id: "PR-2", staffId: "ST-02", staffName: "Maryan Axmed Geedi", month: today.slice(0, 7), baseSalary: 600, bonus: 40, deduction: 0, netPay: 640, status: "La Sugayo", paidDate: "" },
        { id: "PR-3", staffId: "ST-03", staffName: "Liibaan Cumar Rooble", month: today.slice(0, 7), baseSalary: 580, bonus: 0, deduction: 20, netPay: 560, status: "La Sugayo", paidDate: "" },
        { id: "PR-4", staffId: "ST-04", staffName: "Faysal Xasan Nuur", month: today.slice(0, 7), baseSalary: 720, bonus: 0, deduction: 0, netPay: 720, status: "La Bixiyay", paidDate: addDays(today, -3) },
      ],
      leaves: [
        { id: "LV-1", staffId: "ST-05", staffName: "Aamina Jaamac Warsame", type: "Fasax Sannadeed", startDate: addDays(today, 5), days: 4, reason: "Arimo qoys", status: "La Sugayo" },
        { id: "LV-2", staffId: "ST-03", staffName: "Liibaan Cumar Rooble", type: "Fasax Caafimaad", startDate: addDays(today, -12), days: 2, reason: "Bukaan", status: "La Oggolaaday" },
      ],
      evaluations: [
        { id: "EV-1", staffId: "ST-01", staffName: "Sharmaarke Cilmi", date: addDays(today, -14), score: 5, notes: "Aad ayuu u xirfad badan yahay, xubnahana way jecel yihiin." },
        { id: "EV-2", staffId: "ST-02", staffName: "Maryan Axmed Geedi", date: addDays(today, -10), score: 5, notes: "Waxqabad sare oo dhanka barnaamijyada miisaan dhimista." },
      ],
      coa: [
        { code: "1001", name: "Lacagta Cash-ka (Sanduuqa)", category: "Assets", normalBalance: "Debit", opening: 4200 },
        { code: "1002", name: "Xisaabta Bangiga", category: "Assets", normalBalance: "Debit", opening: 12800 },
        { code: "1100", name: "Lacagta Xubnaha Lagu Leeyahay (AR)", category: "Assets", normalBalance: "Debit", opening: 650 },
        { code: "1200", name: "Alaabta Bakhaarka (Inventory)", category: "Assets", normalBalance: "Debit", opening: 2400 },
        { code: "1500", name: "Qalabka Gym-ka (Equipment)", category: "Assets", normalBalance: "Debit", opening: 28000 },
        { code: "2001", name: "Deymaha Alaab-qeybiyeyaasha (AP)", category: "Liabilities", normalBalance: "Credit", opening: 1850 },
        { code: "2100", name: "Mushaharka La Sugayo", category: "Liabilities", normalBalance: "Credit", opening: 1200 },
        { code: "3001", name: "Ra'sumaalka Milkiilaha (Equity)", category: "Equity", normalBalance: "Credit", opening: 39000 },
        { code: "3100", name: "Faa'iidada Kaydsan", category: "Equity", normalBalance: "Credit", opening: 6000 },
        { code: "4001", name: "Dakhliga Membership-ka", category: "Revenue", normalBalance: "Credit", opening: 0 },
        { code: "4002", name: "Dakhliga Cuntooyinka & Delivery", category: "Revenue", normalBalance: "Credit", opening: 0 },
        { code: "4003", name: "Dakhliga Tababarka Gaarka ah", category: "Revenue", normalBalance: "Credit", opening: 0 },
        { code: "5001", name: "Kharashka Mushaharka", category: "Expenses", normalBalance: "Debit", opening: 0 },
        { code: "5002", name: "Kharashka Kirada & Korontada", category: "Expenses", normalBalance: "Debit", opening: 0 },
        { code: "5003", name: "Kharashka Suuqgeynta", category: "Expenses", normalBalance: "Debit", opening: 0 },
        { code: "5004", name: "Kharashka Sahayda & Dayactirka", category: "Expenses", normalBalance: "Debit", opening: 0 },
      ],
      journalEntries: [
        {
          id: "JE-001", date: addDays(today, -10), ref: "REV-M01",
          description: "Dakhliga bisha ee Membership-yada",
          lines: [
            { code: "1001", debit: 3450, credit: 0 },
            { code: "4001", debit: 0, credit: 3450 },
          ],
        },
        {
          id: "JE-002", date: addDays(today, -7), ref: "REV-D02",
          description: "Iibka cuntooyinka caafimaadka leh iyo protein",
          lines: [
            { code: "1002", debit: 1180, credit: 0 },
            { code: "4002", debit: 0, credit: 1180 },
          ],
        },
        {
          id: "JE-003", date: addDays(today, -5), ref: "EXP-R01",
          description: "Bixinta kirada dhismaha iyo korontada",
          lines: [
            { code: "5002", debit: 1200, credit: 0 },
            { code: "1002", debit: 0, credit: 1200 },
          ],
        },
        {
          id: "JE-004", date: addDays(today, -3), ref: "EXP-P01",
          description: "Bixinta mushaharka qaybta koowaad ee shaqaalaha",
          lines: [
            { code: "5001", debit: 1420, credit: 0 },
            { code: "1001", debit: 0, credit: 1420 },
          ],
        },
        {
          id: "JE-005", date: addDays(today, -2), ref: "EXP-M01",
          description: "Xayeysiiska baraha bulshada",
          lines: [
            { code: "5003", debit: 340, credit: 0 },
            { code: "1001", debit: 0, credit: 340 },
          ],
        },
        {
          id: "JE-006", date: today, ref: "REV-PT01",
          description: "Tababar gaar ah oo xubnuhu bixiyeen",
          lines: [
            { code: "1001", debit: 620, credit: 0 },
            { code: "4003", debit: 0, credit: 620 },
          ],
        },
      ],
      cashTx: [
        { id: "CSH-101", date: addDays(today, -12), type: "in", category: "Membership", amount: 3450, description: "Lacagaha membership-yada bishii", user: "admin" },
        { id: "CSH-102", date: addDays(today, -6), type: "in", category: "Delivery & Cunto", amount: 640, description: "Iibka protein iyo cuntooyinka", user: "delivery" },
        { id: "CSH-103", date: addDays(today, -4), type: "out", category: "Mushahar", amount: 1420, description: "Bixinta mushaharka shaqaalaha", user: "accountant" },
        { id: "CSH-104", date: addDays(today, -2), type: "out", category: "Suuqgeyn", amount: 340, description: "Ololaha xayeysiiska bishaan", user: "manager" },
        { id: "CSH-105", date: today, type: "in", category: "Tababar Gaar ah", amount: 620, description: "Fadhiyada tababarka gaarka ah", user: "receptionist" },
        { id: "CSH-106", date: today, type: "out", category: "Dayactir", amount: 185, description: "Saliidaynta mashiinada orodka", user: "manager" },
      ],
      cashBoxOpen: true,
      openingFloat: 1500,
      budgets: [
        { id: "BG-1", category: "Mushaharka Shaqaalaha", planned: 3500, actual: 1420 },
        { id: "BG-2", category: "Kirada & Korontada", planned: 1300, actual: 1200 },
        { id: "BG-3", category: "Suuqgeynta & Xayeysiiska", planned: 600, actual: 340 },
        { id: "BG-4", category: "Sahayda & Dayactirka", planned: 800, actual: 185 },
      ],
      campaigns: [
        { id: "CMP-1", name: "Ololaha Sannadka Cusub", channel: "Instagram & TikTok", budget: 300, spent: 210, leads: 48, conversions: 16, status: "Socda" },
        { id: "CMP-2", name: "Qiimo-dhimista Ardayda", channel: "Facebook & Posters", budget: 180, spent: 130, leads: 32, conversions: 11, status: "Socda" },
        { id: "CMP-3", name: "Barnaamijka Haweenka", channel: "WhatsApp Broadcast", budget: 120, spent: 120, leads: 29, conversions: 13, status: "Dhammaaday" },
      ],
      promos: [
        { id: "PRM-1", code: "FIT2026", offer: "15% qiimo-dhimis Saddex-bille", discount: 15, expiry: addDays(today, 20), used: 14, status: "Firfircoon" },
        { id: "PRM-2", code: "ARDAY10", offer: "10% qiimo-dhimis Bille", discount: 10, expiry: addDays(today, 45), used: 22, status: "Firfircoon" },
        { id: "PRM-3", code: "SAAXIIB20", offer: "20% qofkii keena saaxiib", discount: 20, expiry: addDays(today, -3), used: 9, status: "Dhacay" },
      ],
      leads: [
        { id: "LD-1", name: "Cumar Cali Jaamac", phone: "0618112201", interest: "Saddex-bille", source: "Instagram", stage: "Cusub", date: today },
        { id: "LD-2", name: "Hani Maxamed Cabdi", phone: "0618112202", interest: "Bille", source: "TikTok", stage: "Xiiseynaya", date: addDays(today, -1) },
        { id: "LD-3", name: "Zakariye Daahir", phone: "0618112203", interest: "Sannadle", source: "Saaxiib", stage: "La Xiriiray", date: addDays(today, -2) },
      ],
      suppliers: [
        { id: "SUP-1", name: "Horseed Fitness Gear", phone: "0619001122", category: "Qalabka Gym-ka", balanceDue: 1200 },
        { id: "SUP-2", name: "Barwaaqo Fresh Foods", phone: "0619003344", category: "Cuntooyin & Miro", balanceDue: 450 },
        { id: "SUP-3", name: "SomNutrition Imports", phone: "0619005566", category: "Protein & Supplements", balanceDue: 200 },
      ],
      inventory: [
        { id: "INV-1", name: "Whey Protein Chocolate 2kg", category: "Supplements", qty: 4, minQty: 6, unitCost: 34, supplierId: "SUP-3" },
        { id: "INV-2", name: "Shaker Bottle FitNation", category: "Accessories", qty: 22, minQty: 8, unitCost: 4, supplierId: "SUP-1" },
        { id: "INV-3", name: "Towel Gym (Madow)", category: "Accessories", qty: 5, minQty: 10, unitCost: 5, supplierId: "SUP-1" },
        { id: "INV-4", name: "Electrolyte Mix Packs", category: "Cabitaan", qty: 18, minQty: 6, unitCost: 1.5, supplierId: "SUP-2" },
        { id: "INV-5", name: "Grip Gloves (Pairs)", category: "Qalab Yar", qty: 3, minQty: 6, unitCost: 7, supplierId: "SUP-1" },
      ],
      equipment: [
        { id: "EQ-1", name: "Treadmill Commercial Pro", category: "Cardio", qty: 6, condition: "Wanaagsan", lastService: addDays(today, -20) },
        { id: "EQ-2", name: "Squat Rack Heavy Duty", category: "Awood", qty: 4, condition: "Wanaagsan", lastService: addDays(today, -35) },
        { id: "EQ-3", name: "Dumbbell Set (2kg - 40kg)", category: "Awood", qty: 2, condition: "Wanaagsan", lastService: addDays(today, -15) },
        { id: "EQ-4", name: "Rowing Machine Concept", category: "Cardio", qty: 3, condition: "Dayactir U Baahan", lastService: addDays(today, -95) },
      ],
      purchaseOrders: [
        { id: "PO-101", supplierId: "SUP-3", supplierName: "SomNutrition Imports", item: "Whey Protein Chocolate 2kg", qty: 10, total: 340, date: addDays(today, -2), status: "La Sugayo" },
        { id: "PO-102", supplierId: "SUP-1", supplierName: "Horseed Fitness Gear", item: "Towel Gym (Madow)", qty: 20, total: 100, date: addDays(today, -10), status: "La Helay" },
      ],
      stockMovements: [
        { id: "SM-1", itemName: "Shaker Bottle FitNation", type: "in", qty: 25, date: addDays(today, -8), note: "Dalab PO-098" },
        { id: "SM-2", itemName: "Whey Protein Chocolate 2kg", type: "out", qty: 6, date: addDays(today, -3), note: "Iibka Delivery" },
      ],
      supplierPayments: [
        { id: "SP-1", supplierName: "Horseed Fitness Gear", amount: 800, date: addDays(today, -14), method: "Bank Transfer", note: "Qayb ka mid ah deynta qalabka" },
        { id: "SP-2", supplierName: "Barwaaqo Fresh Foods", amount: 300, date: addDays(today, -6), method: "Cash", note: "Alaabtii khudaarta & miraha" },
      ],
      workoutPlans: [
        { id: "WP-1", title: "Dhisidda Muruqyada (8 Toddobaad)", type: "Awood & Muruq", trainerId: "ST-01", level: "Dhexe", sessionsPerWeek: 5, description: "Barnaamij xooggan oo kor u qaadaya muruqyada jirka oo dhan." },
        { id: "WP-2", title: "Gubista Dufanka & Cardio", type: "Miisaan Dhimis", trainerId: "ST-02", level: "Bilow", sessionsPerWeek: 4, description: "HIIT, orod iyo jimicsi joogto ah oo degdeg miisaanka u dhima." },
        { id: "WP-3", title: "CrossFit & Adkaysi", type: "CrossFit", trainerId: "ST-03", level: "Sare", sessionsPerWeek: 5, description: "Tababar sare oo isku dara awood, xawaare iyo dabacsanaan." },
      ],
      schedule: [
        { id: "SCH-1", day: "Sabti", time: "07:00 - 08:30", className: "Strength Foundations", trainerId: "ST-01", room: "Hoolka Weyn" },
        { id: "SCH-2", day: "Axad", time: "17:00 - 18:00", className: "HIIT & Fat Burn", trainerId: "ST-02", room: "Studio A" },
        { id: "SCH-3", day: "Isniin", time: "18:30 - 20:00", className: "CrossFit Conditioning", trainerId: "ST-03", room: "Hoolka Weyn" },
        { id: "SCH-4", day: "Arbaco", time: "16:30 - 17:30", className: "Core & Mobility", trainerId: "ST-02", room: "Studio B" },
      ],
      ptSessions: [
        { id: "PT-1", memberId: "FN-1001", memberName: "Cabdullaahi Xasan Cali", trainerId: "ST-01", date: today, time: "10:00", focus: "Xabadka & Garbaha", status: "Qorsheysan" },
        { id: "PT-2", memberId: "FN-1002", memberName: "Fartuun Maxamuud Warsame", trainerId: "ST-02", date: today, time: "16:00", focus: "Cardio & Lugo", status: "La Qabtay" },
      ],
      products: [
        { id: "FD-1", name: "Bowl Digaag & Quinoa", category: "Cuntooyin Caafimaad leh", price: 8.5, meta: "540 kcal · 46g Protein", desc: "Digaag la dubay, quinoa, avocado, bataato macaan iyo khudaar cusub.", img: IMG.meal },
        { id: "FD-2", name: "Salad Protein & Avocado", category: "Cuntooyin Caafimaad leh", price: 7.0, meta: "420 kcal · 35g Protein", desc: "Caleemo cagaaran, yaanyo yar-yar, digaag iyo saliid saytuun.", img: IMG.meal },
        { id: "FD-3", name: "Whey Protein Isolate (2kg)", category: "Protein Products", price: 48.0, meta: "25g Protein / Scoop", desc: "Protein tayo sare leh oo loogu talagalay dib-u-dhiska muruqyada.", img: IMG.protein },
        { id: "FD-4", name: "Matcha & Chocolate Shake", category: "Protein Products", price: 5.5, meta: "310 kcal · 30g Protein", desc: "Smoothie qabow oo protein ku badan yahay kadib jimicsiga.", img: IMG.protein },
        { id: "FD-5", name: "Casiirka Cagaaran (Detox)", category: "Cabitaannada Caafimaadka", price: 4.5, meta: "140 kcal · Vitamin C", desc: "Isku-darka isbinaaj, tufaax cagaaran, sinjibiil iyo liin.", img: IMG.juice },
        { id: "FD-6", name: "Berry Recovery Smoothie", category: "Cabitaannada Caafimaadka", price: 5.0, meta: "190 kcal · Antioxidants", desc: "Berry cusub oo dabiici ah oo tamar kuu soo celiya.", img: IMG.juice },
        { id: "FD-7", name: "Sanduuqa Miraha Cusub", category: "Khudaar iyo Miro", price: 6.5, meta: "Cambe · Moos · Berry", desc: "Miro kala duwan oo subax kasta si cusub loo diyaariyo.", img: IMG.juice },
        { id: "FD-8", name: "Power Recovery Bowl", category: "Cuntooyin Caafimaad leh", price: 9.5, meta: "610 kcal · 52g Protein", desc: "Cunto dheeli tiran oo loogu talagalay cayaartooyda adag.", img: IMG.meal },
      ],
      orders: [
        {
          id: "ORD-201", date: today, customerName: "Cabdullaahi Xasan Cali", phone: "0612345601",
          address: "Degmada Hodan, Wadada Maka Al-Mukarama", method: "EVC Plus", paymentStatus: "La Bixiyay",
          status: "Waddada Ku Jira", deliveryFee: 2.0, total: 16.0,
          items: [{ id: "FD-1", name: "Bowl Digaag & Quinoa", price: 8.5, qty: 1 }, { id: "FD-4", name: "Matcha & Chocolate Shake", price: 5.5, qty: 1 }],
        },
      ],
      chatHistory: [
        {
          sender: "bot",
          time: nowTime(),
          text: "Ku soo dhawoow Kaaliyaha FitNation Gym! (Fiiro: Kani waa Chatbot Demo ah oo offline ah — kuma xirna AI API dhab ah). Waxaad i weydiin kartaa su'aalo ku saabsan Membership-yada, Jimicsiyada, Cuntooyinka Caafimaadka leh ama isticmaalka nidaamkan.",
        },
      ],
    };
  }

  /* ---------------- STATE ---------------- */
  let db = loadDB();
  let currentUser = loadSession();
  let currentRoute = "dashboard";
  let activeTab = {};
  let cart = [];
  let cameraStream = null;
  let cameraTimer = null;

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.users && parsed.members) return parsed;
      }
    } catch (err) {
      console.warn("DB load failed, resetting seed.", err);
    }
    const seed = createSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  function saveDB() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  function loadSession() {
    try {
      const uidVal = localStorage.getItem(SESSION_KEY);
      if (!uidVal) return null;
      return db.users.find((u) => u.id === uidVal && u.status === "active") || null;
    } catch (e) {
      return null;
    }
  }

  function hasAccess(moduleId) {
    if (!currentUser) return false;
    if (currentUser.role === "Admin") return true;
    const perms = Array.isArray(currentUser.permissions)
      ? currentUser.permissions
      : ROLE_DEFAULT_PERMISSIONS[currentUser.role] || [];
    return perms.includes(moduleId);
  }

  /* ---------------- ACCOUNTING CALCULATIONS ---------------- */
  function computeAccountBalances() {
    const map = {};
    db.coa.forEach((acc) => {
      map[acc.code] = {
        ...acc,
        debitTotal: 0,
        creditTotal: 0,
        balance: Number(acc.opening) || 0,
      };
    });
    db.journalEntries.forEach((je) => {
      (je.lines || []).forEach((ln) => {
        if (!map[ln.code]) return;
        const d = Number(ln.debit) || 0;
        const c = Number(ln.credit) || 0;
        map[ln.code].debitTotal += d;
        map[ln.code].creditTotal += c;
        if (map[ln.code].normalBalance === "Debit") {
          map[ln.code].balance += d - c;
        } else {
          map[ln.code].balance += c - d;
        }
      });
    });
    return map;
  }

  function computeFinancialSummary() {
    const balances = computeAccountBalances();
    const list = Object.values(balances);
    const sumCat = (cat) => list.filter((a) => a.category === cat).reduce((s, a) => s + a.balance, 0);
    const assets = sumCat("Assets");
    const liabilities = sumCat("Liabilities");
    const equityBase = sumCat("Equity");
    const revenue = sumCat("Revenue");
    const expenses = sumCat("Expenses");
    const netIncome = revenue - expenses;
    const cashIn = db.cashTx.filter((t) => t.type === "in").reduce((s, t) => s + Number(t.amount || 0), 0);
    const cashOut = db.cashTx.filter((t) => t.type === "out").reduce((s, t) => s + Number(t.amount || 0), 0);
    const cashBalance = Number(db.openingFloat || 0) + cashIn - cashOut;
    return { balances, list, assets, liabilities, equityBase, revenue, expenses, netIncome, cashIn, cashOut, cashBalance };
  }

  /* ---------------- UI FEEDBACK: TOAST & MODAL ---------------- */
  function showToast(msg, type = "success") {
    const wrap = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 220ms ease";
      setTimeout(() => el.remove(), 240);
    }, 3400);
  }

  function openModal(title, html, onMount) {
    document.getElementById("modal-title").textContent = title;
    const body = document.getElementById("modal-body");
    body.innerHTML = html;
    document.getElementById("modal-overlay").classList.remove("hidden");
    if (typeof onMount === "function") onMount(body);
  }

  function closeModal() {
    document.getElementById("modal-overlay").classList.add("hidden");
    document.getElementById("modal-body").innerHTML = "";
  }

  function renderAccessDenied() {
    return `
      <div class="access-denied">
        <div style="width:48px;height:48px;color:#f87171;">${ICONS.shield}</div>
        <h2>${ACCESS_DENIED_MSG}</h2>
        <p>Xilkaaga (${esc(ROLE_LABELS_SO[currentUser.role] || currentUser.role)}) ma laha fasax uu ku galo qaybtan. Fadlan la xiriir Maamulaha Guud (Admin).</p>
        <button type="button" class="btn btn-primary" data-goto="dashboard">Ku Laabo Dashboard-ka</button>
      </div>
    `;
  }

  /* ---------------- DETERMINISTIC QR CODE SVG GENERATOR ---------------- */
  function generateQRCodeSVG(text, size = 180) {
    const n = 25;
    const grid = Array.from({ length: n }, () => Array(n).fill(null));
    const placeFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r, cc = c0 + c;
          if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const isEdge = r === 0 || r === 6 || c === 0 || c === 6;
          const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = inOuter && (isEdge || isCore) ? 1 : 0;
        }
      }
    };
    placeFinder(0, 0);
    placeFinder(0, n - 7);
    placeFinder(n - 7, 0);
    // Alignment pattern
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const isEdge = Math.abs(r) === 2 || Math.abs(c) === 2;
        const isCenter = r === 0 && c === 0;
        grid[18 + r][18 + c] = isEdge || isCenter ? 1 : 0;
      }
    }
    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
      grid[6][i] = i % 2 === 0 ? 1 : 0;
      grid[i][6] = i % 2 === 0 ? 1 : 0;
    }
    // Deterministic hash stream from text
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    let idx = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c] !== null) continue;
        const ch = text.charCodeAt(idx % text.length);
        h = (Math.imul(h ^ (ch + r * 31 + c * 17), 1664525) + 1013904223) >>> 0;
        grid[r][c] = ((h >>> 28) & 1) === 1 ? 1 : 0;
        idx++;
      }
    }
    const cell = size / (n + 2);
    let rects = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c] === 1) {
          rects += `<rect x="${((c + 1) * cell).toFixed(2)}" y="${((r + 1) * cell).toFixed(2)}" width="${(cell + 0.08).toFixed(2)}" height="${(cell + 0.08).toFixed(2)}" fill="#090b0a"/>`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="QR Code ${esc(text)}"><rect width="${size}" height="${size}" fill="#ffffff"/>${rects}</svg>`;
  }

  /* ---------------- SVG DUAL BAR CHART ---------------- */
  function buildBarChartSVG(labels, seriesA, seriesB, labelA, labelB) {
    const W = 680, H = 240, padL = 52, padR = 16, padT = 18, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(100, ...seriesA, ...seriesB) * 1.15;
    let gridLines = "";
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH * i) / 4;
      const val = Math.round(maxVal * (1 - i / 4));
      gridLines += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
      gridLines += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#76847c" font-size="11" font-family="IBM Plex Mono, monospace">$${val}</text>`;
    }
    const groupW = plotW / labels.length;
    const barW = Math.min(26, groupW * 0.3);
    let bars = "";
    labels.forEach((lbl, i) => {
      const cx = padL + groupW * i + groupW / 2;
      const hA = (seriesA[i] / maxVal) * plotH;
      const hB = (seriesB[i] / maxVal) * plotH;
      bars += `<rect x="${cx - barW - 2}" y="${padT + plotH - hA}" width="${barW}" height="${Math.max(2, hA)}" rx="3" fill="#22c55e"><title>${esc(lbl)} · ${labelA}: ${fmtMoney(seriesA[i])}</title></rect>`;
      bars += `<rect x="${cx + 2}" y="${padT + plotH - hB}" width="${barW}" height="${Math.max(2, hB)}" rx="3" fill="#f87171"><title>${esc(lbl)} · ${labelB}: ${fmtMoney(seriesB[i])}</title></rect>`;
      bars += `<text x="${cx}" y="${H - 12}" text-anchor="middle" fill="#adb8b1" font-size="11.5">${esc(lbl)}</text>`;
    });
    return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${gridLines}${bars}</svg>`;
  }

  function stopCamera() {
    if (cameraTimer) {
      clearInterval(cameraTimer);
      cameraTimer = null;
    }
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      cameraStream = null;
    }
  }

  /* ---------------- LOGIN & NAVIGATION SHELL ---------------- */
  function renderDemoRoleButtons() {
    const grid = document.getElementById("demo-roles-grid");
    if (!grid) return;
    const samples = [
      { label: "Admin", user: "admin", pass: "4774" },
      { label: "Manager", user: "manager", pass: "4774" },
      { label: "Accountant", user: "accountant", pass: "4774" },
      { label: "Receptionist", user: "receptionist", pass: "4774" },
      { label: "Trainer", user: "trainer", pass: "4774" },
      { label: "Other Users", user: "delivery", pass: "123" },
    ];
    grid.innerHTML = samples
      .map(
        (s) => `
      <button type="button" class="demo-role-btn" data-fill-user="${s.user}" data-fill-pass="${s.pass}">
        <strong>${s.label}</strong>
        <span>${s.user} · ${s.pass}</span>
      </button>`
      )
      .join("");
    grid.querySelectorAll(".demo-role-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("login-username").value = btn.dataset.fillUser;
        document.getElementById("login-password").value = btn.dataset.fillPass;
        document.getElementById("login-error").classList.add("hidden");
      });
    });
  }

  function showLoginScreen() {
    stopCamera();
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("floating-chat-btn").classList.add("hidden");
    document.getElementById("floating-chat-panel").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
    renderDemoRoleButtons();
  }

  function showAppShell() {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    document.getElementById("floating-chat-btn").classList.remove("hidden");
    const roleText = ROLE_LABELS_SO[currentUser.role] || currentUser.role;
    document.getElementById("sidebar-user-name").textContent = currentUser.fullName;
    document.getElementById("sidebar-user-role").textContent = roleText;
    document.getElementById("sidebar-user-avatar").textContent = (currentUser.fullName || "U")[0].toUpperCase();
    document.getElementById("topbar-user-name").textContent = currentUser.fullName;
    document.getElementById("topbar-user-role").textContent = roleText;
    updateCartCountUI();
    renderSidebarNav();
    navigate(currentRoute || "dashboard");
  }

  function renderSidebarNav() {
    const nav = document.getElementById("sidebar-nav");
    const groups = [];
    MODULES.forEach((m) => {
      if (!groups.includes(m.group)) groups.push(m.group);
    });
    let html = "";
    groups.forEach((g) => {
      html += `<div class="nav-group-label">${esc(g)}</div>`;
      MODULES.filter((m) => m.group === g).forEach((m) => {
        const allowed = hasAccess(m.id);
        const isActive = currentRoute === m.id;
        html += `
          <button type="button" class="nav-item ${isActive ? "active" : ""} ${allowed ? "" : "locked"}" data-nav="${m.id}">
            <span class="nav-item-main">${ICONS[m.icon]}<span>${esc(m.label)}</span></span>
            ${allowed ? "" : '<span class="nav-lock-mark" title="Oggolaansho la\'aan">✕</span>'}
          </button>`;
      });
    });
    nav.innerHTML = html;
    nav.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate(btn.dataset.nav);
        closeMobileSidebar();
      });
    });
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  function navigate(routeId) {
    stopCamera();
    currentRoute = routeId;
    const mod = MODULES.find((m) => m.id === routeId) || MODULES[0];
    document.getElementById("topbar-title").textContent = mod.label;
    document.getElementById("topbar-cart-btn").classList.toggle("hidden", routeId !== "delivery");
    renderSidebarNav();

    const root = document.getElementById("content-root");
    if (!hasAccess(routeId)) {
      root.innerHTML = renderAccessDenied();
      showToast(ACCESS_DENIED_MSG, "error");
      bindGotoButtons(root);
      return;
    }

    const renderers = {
      dashboard: renderDashboard,
      members: renderMembers,
      workouts: renderWorkouts,
      qr: renderQR,
      delivery: renderDelivery,
      accounting: renderAccounting,
      finance: renderFinance,
      cash: renderCash,
      hrm: renderHRM,
      marketing: renderMarketing,
      supply: renderSupply,
      chatbot: renderChatbotPage,
      users: renderUsers,
    };
    const fn = renderers[routeId] || renderDashboard;
    fn(root);
    bindGotoButtons(root);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function bindGotoButtons(container) {
    container.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => navigate(el.dataset.goto));
    });
  }

  /* ---------------- MODULE: DASHBOARD ---------------- */
  function renderDashboard(root) {
    const today = todayStr();
    const fin = computeFinancialSummary();
    const totalMembers = db.members.length;
    const activeMembers = db.members.filter((m) => getMemberStatus(m).key !== "expired").length;
    const expiredMembers = db.members.filter((m) => getMemberStatus(m).key === "expired").length;
    const trainersCount = db.staff.filter((s) => s.isTrainer).length;
    const todayAttendance = db.attendance.filter((a) => a.date === today).length;
    const monthlyLabels = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const revSeries = [3800, 4120, 4490, 4300, 4880, Math.round(fin.revenue)];
    const expSeries = [2450, 2600, 2720, 2580, 2810, Math.round(fin.expenses)];
    const monthlyCount = db.members.filter((m) => m.planId === "monthly").length;
    const quarterlyCount = db.members.filter((m) => m.planId === "quarterly").length;
    const yearlyCount = db.members.filter((m) => m.planId === "yearly").length;
    const pct = (c) => (totalMembers ? Math.round((c / totalMembers) * 100) : 0);
    const lowStockCount = db.inventory.filter((i) => i.qty <= i.minQty).length;

    root.innerHTML = `
      <div class="hero-banner">
        <img src="${IMG.hero}" alt="FitNation Gym" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
        <div class="hero-banner-scrim"></div>
        <div class="hero-banner-body">
          <div class="hero-banner-kicker">${esc(ROLE_LABELS_SO[currentUser.role] || currentUser.role)} · ${today}</div>
          <h1>Ku soo dhawoow, ${esc(currentUser.fullName.split(" ")[0])}</h1>
          <p>Halkan ka la soco xubnaha firfircoon, imaanshaha QR Code-ka, dakhliga iyo kharashaadka FitNation Gym.</p>
          <div class="hero-banner-actions">
            ${hasAccess("members") ? '<button type="button" class="btn btn-primary" data-goto="members">Maamul Xubnaha</button>' : ""}
            ${hasAccess("qr") ? '<button type="button" class="btn btn-secondary" data-goto="qr">Scan QR Code</button>' : ""}
            <button type="button" class="btn btn-ghost" id="dash-print-btn">Daabac Warbixinta</button>
          </div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Tirada Guud ee Xubnaha</div>
          <div class="kpi-value">${totalMembers}</div>
          <div class="kpi-meta">${activeMembers} firfircoon · ${expiredMembers} dhacay</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Xubnaha Firfircoon</div>
          <div class="kpi-value text-success">${activeMembers}</div>
          <div class="kpi-meta">${pct(activeMembers)}% xubnaha guud</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Membership-koodu Dhacay</div>
          <div class="kpi-value ${expiredMembers > 0 ? "text-danger" : ""}">${expiredMembers}</div>
          <div class="kpi-meta">U baahan cusboonaysiin</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Tirada Tababarayaasha</div>
          <div class="kpi-value">${trainersCount}</div>
          <div class="kpi-meta">${db.staff.length} shaqaale guud</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Imaanshaha Maalinlaha ah</div>
          <div class="kpi-value">${todayAttendance}</div>
          <div class="kpi-meta">Maanta (${today})</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Dakhliga Bishii</div>
          <div class="kpi-value text-success">${fmtMoney(fin.revenue)}</div>
          <div class="kpi-meta">Xisaabaadka Revenue</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Kharashaadka Bishii</div>
          <div class="kpi-value text-danger">${fmtMoney(fin.expenses)}</div>
          <div class="kpi-meta">Faa'iido saafi: ${fmtMoney(fin.netIncome)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Lacagta Ku Jirta Cash-ka</div>
          <div class="kpi-value">${fmtMoney(fin.cashBalance)}</div>
          <div class="kpi-meta">${db.cashBoxOpen ? "Sanduuqu waa furan yahay" : "Sanduuqu waa xiran yahay"}</div>
        </div>
      </div>

      <div class="grid-asymmetric">
        <div class="surface">
          <div class="surface-header">
            <div>
              <h2>Jaantuska Dakhliga iyo Kharashaadka</h2>
              <p>Isbarbardhigga 6-dii bilood ee ugu dambeysay</p>
            </div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-swatch" style="background:#22c55e;"></span>Dakhliga</span>
              <span class="legend-item"><span class="legend-swatch" style="background:#f87171;"></span>Kharashaadka</span>
            </div>
          </div>
          <div class="chart-box">
            ${buildBarChartSVG(monthlyLabels, revSeries, expSeries, "Dakhli", "Kharash")}
          </div>
        </div>

        <div class="surface">
          <div class="surface-header">
            <div>
              <h2>Qaybinta Membership-yada</h2>
              <p>Noocyada qorshayaasha xubnaha</p>
            </div>
          </div>
          <div class="progress-list">
            <div>
              <div class="progress-item-top"><span>Bille ($35)</span><span class="mono">${monthlyCount} (${pct(monthlyCount)}%)</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct(monthlyCount)}%;"></div></div>
            </div>
            <div>
              <div class="progress-item-top"><span>Saddex-bille ($90)</span><span class="mono">${quarterlyCount} (${pct(quarterlyCount)}%)</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct(quarterlyCount)}%;background:#22c55e;"></div></div>
            </div>
            <div>
              <div class="progress-item-top"><span>Sannadle ($320)</span><span class="mono">${yearlyCount} (${pct(yearlyCount)}%)</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct(yearlyCount)}%;background:#38bdf8;"></div></div>
            </div>
          </div>
          <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:6px;font-size:12.5px;color:var(--text-secondary);">
            <div>Alaabta gabaabsiga ah: <strong class="${lowStockCount > 0 ? "text-warning" : "text-success"}">${lowStockCount} nooc</strong></div>
            <div>Dalabaadka cuntooyinka socda: <strong>${db.orders.filter((o) => o.status !== "La Gaarsiiyay").length} dalab</strong></div>
            <div>Fadhiyada tababarka maanta: <strong>${db.ptSessions.length} fadhi</strong></div>
          </div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-header">
          <div>
            <h2>Lacagihii Ugu Dambeeyay ee La Bixiyay</h2>
            <p>Diiwaanka lacag-bixinta xubnaha ee ugu dhowaa</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="dash-export-csv">Soo Deji CSV</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tixraac</th>
                <th>Xubin</th>
                <th>Qorshe</th>
                <th>Habka</th>
                <th>Taariikh</th>
                <th class="text-right">Qiime</th>
              </tr>
            </thead>
            <tbody>
              ${db.payments.slice(0, 6).map((p) => `
                <tr>
                  <td class="mono">${esc(p.id)}</td>
                  <td>${esc(p.memberName)}</td>
                  <td>${esc(p.planName)}</td>
                  <td>${esc(p.method)}</td>
                  <td class="mono">${esc(p.date)}</td>
                  <td class="text-right mono text-success">${fmtMoney(p.amount)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.querySelector("#dash-print-btn").addEventListener("click", () => window.print());
    root.querySelector("#dash-export-csv").addEventListener("click", () => {
      downloadCSV(
        "fitnation-warbixinta-lacagaha.csv",
        ["Tixraac", "Xubin", "Qorshe", "Habka", "Taariikh", "Qiime"],
        db.payments.map((p) => [p.id, p.memberName, p.planName, p.method, p.date, p.amount])
      );
    });
  }

  /* ---------------- MODULE: MEMBERSHIP MANAGEMENT ---------------- */
  function renderMembers(root) {
    const filter = activeTab.membersFilter || "all";
    const search = (activeTab.membersSearch || "").toLowerCase();
    const expiringCount = db.members.filter((m) => getMemberStatus(m).key === "expiring").length;
    const expiredCount = db.members.filter((m) => getMemberStatus(m).key === "expired").length;

    const filtered = db.members.filter((m) => {
      const st = getMemberStatus(m).key;
      if (filter !== "all" && st !== filter) return false;
      if (search && !`${m.id} ${m.name} ${m.phone} ${m.email}`.toLowerCase().includes(search)) return false;
      return true;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Maamulka Xubnaha</h1>
          <p>Diiwaangelinta xubnaha cusub, qorshayaasha, cusboonaysiinta iyo taariikhda lacag-bixinta.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" id="members-export-btn">Soo Deji CSV</button>
          <button type="button" class="btn btn-primary" id="member-add-btn">+ Diiwaangeli Xubin Cusub</button>
        </div>
      </div>

      ${expiringCount > 0 || expiredCount > 0 ? `
        <div class="form-alert warning">
          Digniin Membership: Waxaa jira <strong>${expiringCount}</strong> xubnood oo membership-koodu dhacayo 7 maalmood gudahood iyo <strong>${expiredCount}</strong> xubnood oo mar hore dhacay.
        </div>` : ""}

      <div class="kpi-grid-3">
        <div class="kpi-card">
          <div class="kpi-label">Qorshaha Bille</div>
          <div class="kpi-value">${fmtMoney(PLANS.monthly.price)}</div>
          <div class="kpi-meta">30 maalmood · Gelitaan buuxa</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Qorshaha Saddex-bille</div>
          <div class="kpi-value">${fmtMoney(PLANS.quarterly.price)}</div>
          <div class="kpi-meta">90 maalmood · Kayd $15</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Qorshaha Sannadle</div>
          <div class="kpi-value">${fmtMoney(PLANS.yearly.price)}</div>
          <div class="kpi-meta">365 maalmood · Qiimo ugu fiican</div>
        </div>
      </div>

      <div class="surface">
        <div class="toolbar">
          <div class="toolbar-filters">
            <input type="search" id="member-search-input" class="toolbar-input" placeholder="Raadi magac, ID, telefoon..." value="${esc(activeTab.membersSearch || "")}" />
            <select id="member-filter-select" class="toolbar-select">
              <option value="all" ${filter === "all" ? "selected" : ""}>Dhammaan Xubnaha</option>
              <option value="active" ${filter === "active" ? "selected" : ""}>Firfircoon</option>
              <option value="expiring" ${filter === "expiring" ? "selected" : ""}>Dhacaya (≤7 maalin)</option>
              <option value="expired" ${filter === "expired" ? "selected" : ""}>Dhacay</option>
            </select>
          </div>
          <span class="text-muted mono">${filtered.length} xubnood</span>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Magaca Xubinta</th>
                <th>Telefoon</th>
                <th>Qorshe</th>
                <th>Tababare</th>
                <th>Dhammaadka</th>
                <th>Xaaladda</th>
                <th class="text-right">Ficillo</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `<tr><td colspan="8"><div class="empty-state">Wax xubno ah laguma helin raadintaada.</div></td></tr>` :
                filtered.map((m) => {
                  const st = getMemberStatus(m);
                  const trainer = db.staff.find((s) => s.id === m.trainerId);
                  return `
                  <tr>
                    <td class="mono">${esc(m.id)}</td>
                    <td><strong>${esc(m.name)}</strong><div class="text-muted" style="font-size:11.5px;">${esc(m.gender)} · ${esc(m.email)}</div></td>
                    <td class="mono">${esc(m.phone)}</td>
                    <td>${esc(PLANS[m.planId]?.name || m.planId)}</td>
                    <td>${esc(trainer ? trainer.name : "Lama xilsaarin")}</td>
                    <td class="mono">${esc(m.expiryDate)}</td>
                    <td><span class="status-text ${st.cls}">${esc(st.label)}</span></td>
                    <td class="text-right">
                      <div class="row-actions">
                        <button type="button" class="btn btn-primary btn-sm" data-renew="${m.id}">Cusboonaysii</button>
                        <button type="button" class="btn btn-secondary btn-sm" data-qr="${m.id}">QR</button>
                        <button type="button" class="btn btn-ghost btn-sm" data-history="${m.id}">Taariikh</button>
                        <button type="button" class="btn btn-ghost btn-sm" data-edit="${m.id}">Wax ka beddel</button>
                        <button type="button" class="btn btn-danger btn-sm" data-del="${m.id}">Tirtir</button>
                      </div>
                    </td>
                  </tr>`;
                }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.querySelector("#member-search-input").addEventListener("input", (e) => {
      activeTab.membersSearch = e.target.value;
      renderMembers(root);
      const inp = root.querySelector("#member-search-input");
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });
    root.querySelector("#member-filter-select").addEventListener("change", (e) => {
      activeTab.membersFilter = e.target.value;
      renderMembers(root);
    });
    root.querySelector("#members-export-btn").addEventListener("click", () => {
      downloadCSV(
        "fitnation-xubnaha.csv",
        ["ID", "Magac", "Telefoon", "Email", "Jinsi", "Qorshe", "Bilow", "Dhammaad", "QR"],
        db.members.map((m) => [m.id, m.name, m.phone, m.email, m.gender, PLANS[m.planId]?.name || "", m.startDate, m.expiryDate, m.qrCode])
      );
    });
    root.querySelector("#member-add-btn").addEventListener("click", () => openMemberFormModal(null, root));

    root.querySelectorAll("[data-edit]").forEach((b) =>
      b.addEventListener("click", () => openMemberFormModal(db.members.find((m) => m.id === b.dataset.edit), root))
    );
    root.querySelectorAll("[data-renew]").forEach((b) =>
      b.addEventListener("click", () => openRenewMemberModal(db.members.find((m) => m.id === b.dataset.renew), root))
    );
    root.querySelectorAll("[data-qr]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = db.members.find((x) => x.id === b.dataset.qr);
        openModal(
          `QR Code — ${m.name}`,
          `<div class="qr-card-preview">
            <div class="qr-card-brand">FitNation Gym</div>
            <div class="qr-svg-box">${generateQRCodeSVG(m.qrCode, 190)}</div>
            <div class="qr-card-name">${esc(m.name)}</div>
            <div class="qr-card-meta">${esc(PLANS[m.planId]?.name || "")} · Dhammaad: ${esc(m.expiryDate)}</div>
            <div class="qr-card-code">${esc(m.qrCode)}</div>
          </div>
          <div class="form-actions" style="margin-top:16px;">
            <button type="button" class="btn btn-primary" id="print-qr-btn">Daabac Kaarka QR</button>
          </div>`,
          (body) => body.querySelector("#print-qr-btn").addEventListener("click", () => window.print())
        );
      })
    );
    root.querySelectorAll("[data-history]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = db.members.find((x) => x.id === b.dataset.history);
        const list = db.payments.filter((p) => p.memberId === m.id);
        openModal(
          `Taariikhda Lacag-bixinta — ${m.name}`,
          list.length === 0
            ? `<div class="empty-state">Xubintan wali wax lacag-bixin ah looma diiwaangelin.</div>`
            : `<div class="table-wrap"><table><thead><tr><th>Tixraac</th><th>Qorshe</th><th>Habka</th><th>Taariikh</th><th class="text-right">Qiime</th></tr></thead><tbody>
               ${list.map((p) => `<tr><td class="mono">${esc(p.id)}</td><td>${esc(p.planName)}</td><td>${esc(p.method)}</td><td class="mono">${esc(p.date)}</td><td class="text-right mono text-success">${fmtMoney(p.amount)}</td></tr>`).join("")}
               </tbody></table></div>`
        );
      })
    );
    root.querySelectorAll("[data-del]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.dataset.del;
        db.members = db.members.filter((m) => m.id !== id);
        saveDB();
        showToast("Xubinta waa la tirtiray.", "success");
        renderMembers(root);
      })
    );
  }

  function openMemberFormModal(member, root) {
    const isEdit = Boolean(member);
    const trainers = db.staff.filter((s) => s.isTrainer);
    openModal(
      isEdit ? "Wax ka Beddel Xubinta" : "Diiwaangeli Xubin Cusub",
      `<form id="member-form" class="form-stack">
        <div class="form-grid">
          <div class="field-group full">
            <label>Magaca Buuxa</label>
            <input type="text" name="name" required value="${esc(member ? member.name : "")}" placeholder="Tusaale: Axmed Cali Warsame" />
          </div>
          <div class="field-group">
            <label>Telefoon</label>
            <input type="text" name="phone" required value="${esc(member ? member.phone : "")}" placeholder="061..." />
          </div>
          <div class="field-group">
            <label>Email</label>
            <input type="email" name="email" value="${esc(member ? member.email : "")}" placeholder="magac@fitnation.so" />
          </div>
          <div class="field-group">
            <label>Jinsi</label>
            <select name="gender">
              <option value="Lab" ${member && member.gender === "Lab" ? "selected" : ""}>Lab</option>
              <option value="Dheddig" ${member && member.gender === "Dheddig" ? "selected" : ""}>Dheddig</option>
            </select>
          </div>
          <div class="field-group">
            <label>Qorshaha Membership-ka</label>
            <select name="planId">
              ${Object.values(PLANS).map((p) => `<option value="${p.id}" ${member && member.planId === p.id ? "selected" : ""}>${p.name} (${fmtMoney(p.price)})</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label>Tababaraha Loo Xilsaaray</label>
            <select name="trainerId">
              ${trainers.map((t) => `<option value="${t.id}" ${member && member.trainerId === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label>Taariikhda Bilowga</label>
            <input type="date" name="startDate" required value="${esc(member ? member.startDate : todayStr())}" />
          </div>
          ${isEdit ? "" : `
          <div class="field-group">
            <label>Habka Lacag-bixinta</label>
            <select name="method">
              <option value="Cash">Cash</option>
              <option value="EVC Plus">EVC Plus</option>
              <option value="eDahab">eDahab</option>
              <option value="Kaarka">Kaarka</option>
            </select>
          </div>`}
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-ghost" onclick="document.getElementById('modal-close-btn').click()">Jooji</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Kaydi Isbeddelka" : "Diiwaangeli Xubin"}</button>
        </div>
      </form>`,
      (body) => {
        body.querySelector("#member-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const name = String(fd.get("name")).trim();
          const phone = String(fd.get("phone")).trim();
          if (name.length < 3 || phone.length < 6) {
            showToast("Fadlan gali magac iyo telefoon sax ah.", "error");
            return;
          }
          const planId = fd.get("planId");
          const plan = PLANS[planId];
          const startDate = fd.get("startDate");
          const expiryDate = addDays(startDate, plan.days);

          if (isEdit) {
            Object.assign(member, {
              name, phone, email: String(fd.get("email")).trim(),
              gender: fd.get("gender"), planId, trainerId: fd.get("trainerId"),
              startDate, expiryDate,
            });
            showToast("Xogta xubinta waa la cusboonaysiiyay.", "success");
          } else {
            const nextNum = 1001 + db.members.length + Math.floor(Math.random() * 50);
            const id = `FN-${nextNum}`;
            const method = fd.get("method") || "Cash";
            db.members.unshift({
              id, name, phone, email: String(fd.get("email")).trim(),
              gender: fd.get("gender"), planId, startDate, expiryDate,
              trainerId: fd.get("trainerId"), qrCode: `FITNATION-${id}`,
            });
            db.payments.unshift({
              id: uid("PAY").toUpperCase(), memberId: id, memberName: name,
              amount: plan.price, planName: plan.name, method, date: todayStr(),
              note: "Diiwaangelin cusub",
            });
            if (method === "Cash") {
              db.cashTx.unshift({
                id: uid("CSH").toUpperCase(), date: todayStr(), type: "in",
                category: "Membership", amount: plan.price,
                description: `Membership cusub: ${name}`, user: currentUser.username,
              });
            }
            db.journalEntries.unshift({
              id: uid("JE").toUpperCase(), date: todayStr(), ref: id,
              description: `Diiwaangelin Membership: ${name}`,
              lines: [
                { code: method === "Cash" ? "1001" : "1002", debit: plan.price, credit: 0 },
                { code: "4001", debit: 0, credit: plan.price },
              ],
            });
            showToast(`Xubinta cusub (${id}) iyo QR Code-keeda waa la abuuray.`, "success");
          }
          saveDB();
          closeModal();
          renderMembers(root);
        });
      }
    );
  }

  function openRenewMemberModal(member, root) {
    openModal(
      `Cusboonaysii Membership — ${member.name}`,
      `<form id="renew-form" class="form-stack">
        <div class="field-group">
          <label>Dooro Qorshaha Cusub</label>
          <select name="planId">
            ${Object.values(PLANS).map((p) => `<option value="${p.id}" ${p.id === member.planId ? "selected" : ""}>${p.name} — ${fmtMoney(p.price)} (${p.days} maalmood)</option>`).join("")}
          </select>
        </div>
        <div class="field-group">
          <label>Habka Lacag-bixinta</label>
          <select name="method">
            <option value="Cash">Cash</option>
            <option value="EVC Plus">EVC Plus</option>
            <option value="eDahab">eDahab</option>
            <option value="Kaarka">Kaarka</option>
          </select>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-ghost" onclick="document.getElementById('modal-close-btn').click()">Jooji</button>
          <button type="submit" class="btn btn-primary">Xaqiiji Cusboonaysiinta</button>
        </div>
      </form>`,
      (body) => {
        body.querySelector("#renew-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const plan = PLANS[fd.get("planId")];
          const method = fd.get("method");
          const base = member.expiryDate > todayStr() ? member.expiryDate : todayStr();
          member.planId = plan.id;
          member.expiryDate = addDays(base, plan.days);
          db.payments.unshift({
            id: uid("PAY").toUpperCase(), memberId: member.id, memberName: member.name,
            amount: plan.price, planName: plan.name, method, date: todayStr(),
            note: "Cusboonaysiin Membership",
          });
          if (method === "Cash") {
            db.cashTx.unshift({
              id: uid("CSH").toUpperCase(), date: todayStr(), type: "in",
              category: "Membership", amount: plan.price,
              description: `Cusboonaysiin: ${member.name}`, user: currentUser.username,
            });
          }
          saveDB();
          closeModal();
          showToast(`Membership-ka ${member.name} waa la cusboonaysiiyay ilaa ${member.expiryDate}.`, "success");
          renderMembers(root);
        });
      }
    );
  }

  /* ---------------- MODULE: WORKOUT MANAGEMENT ---------------- */
  function renderWorkouts(root) {
    const tab = activeTab.workouts || "plans";
    const trainers = db.staff.filter((s) => s.isTrainer);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Maamulka Jimicsiyada</h1>
          <p>Tababarayaasha, qorshayaasha jimicsiga, tababarka gaarka ah iyo jadwalka toddobaadlaha.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="workout-add-btn">+ Qorshe Jimicsi Cusub</button>
        </div>
      </div>

      <div class="media-banner">
        <img src="${IMG.trainers}" alt="Tababarayaasha FitNation Gym" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
        <div class="media-banner-scrim"></div>
        <div class="media-banner-text">
          <h2>Tababarayaasha Xirfadda Leh</h2>
          <p>Qorshayaal loo habeeyay awoodda, miisaan dhimista, CrossFit iyo dabacsanaanta.</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button type="button" class="tab-btn ${tab === "plans" ? "active" : ""}" data-tab="plans">Qorshayaasha Jimicsiga</button>
        <button type="button" class="tab-btn ${tab === "trainers" ? "active" : ""}" data-tab="trainers">Tababarayaasha & Xubnaha</button>
        <button type="button" class="tab-btn ${tab === "pt" ? "active" : ""}" data-tab="pt">Tababarka Gaarka ah</button>
        <button type="button" class="tab-btn ${tab === "schedule" ? "active" : ""}" data-tab="schedule">Jadwalka Tababarka</button>
      </div>

      <div id="workouts-tab-body"></div>
    `;

    root.querySelectorAll("[data-tab]").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeTab.workouts = btn.dataset.tab;
        renderWorkouts(root);
      })
    );

    const body = root.querySelector("#workouts-tab-body");
    if (tab === "plans") {
      body.innerHTML = `<div class="grid-3">${db.workoutPlans.map((wp) => {
        const tr = db.staff.find((s) => s.id === wp.trainerId);
        return `
          <div class="surface" style="display:flex;flex-direction:column;gap:10px;">
            <div class="text-muted" style="font-size:12px;">${esc(wp.type)} · Heerka: ${esc(wp.level)}</div>
            <h3>${esc(wp.title)}</h3>
            <p style="font-size:13px;flex:1;">${esc(wp.description)}</p>
            <div style="font-size:12.5px;color:var(--text-secondary);padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;">
              <span>${esc(tr ? tr.name : "Tababare")}</span>
              <span class="mono">${wp.sessionsPerWeek}x / toddobaad</span>
            </div>
            <div class="row-actions" style="justify-content:flex-start;">
              <button type="button" class="btn btn-danger btn-sm" data-del-wp="${wp.id}">Tirtir</button>
            </div>
          </div>`;
      }).join("")}</div>`;
      body.querySelectorAll("[data-del-wp]").forEach((b) =>
        b.addEventListener("click", () => {
          db.workoutPlans = db.workoutPlans.filter((x) => x.id !== b.dataset.delWp);
          saveDB();
          showToast("Qorshaha jimicsiga waa la tirtiray.", "success");
          renderWorkouts(root);
        })
      );
    } else if (tab === "trainers") {
      body.innerHTML = `<div class="grid-3">${trainers.map((t) => {
        const assigned = db.members.filter((m) => m.trainerId === t.id);
        return `
          <div class="surface" style="display:flex;flex-direction:column;gap:10px;">
            <div>
              <h3>${esc(t.name)}</h3>
              <div class="text-muted" style="font-size:12.5px;">${esc(t.role)} · ${esc(t.specialty)}</div>
            </div>
            <div style="font-size:12.5px;color:var(--text-secondary);">Telefoon: <span class="mono">${esc(t.phone)}</span> · Qiimeyn: <strong>${t.rating}/5</strong></div>
            <div style="padding-top:10px;border-top:1px solid var(--border);">
              <div style="font-size:12px;font-weight:600;color:var(--accent-bright);margin-bottom:6px;">Xubnaha Loo Xilsaaray (${assigned.length})</div>
              ${assigned.length === 0 ? `<div class="text-muted" style="font-size:12px;">Wali xubin looma xilsaarin.</div>` :
                assigned.map((m) => `<div style="font-size:12.5px;padding:3px 0;">${esc(m.name)} <span class="text-muted mono">· ${esc(m.id)}</span></div>`).join("")}
            </div>
          </div>`;
      }).join("")}</div>`;
    } else if (tab === "pt") {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header">
            <h3>Fadhiyada Tababarka Gaarka ah</h3>
            <button type="button" class="btn btn-secondary btn-sm" id="add-pt-btn">+ Jadwal PT Cusub</button>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Xubin</th><th>Tababare</th><th>Taariikh & Waqti</th><th>Ujeedo</th><th>Xaalad</th></tr></thead>
            <tbody>${db.ptSessions.map((pt) => {
              const tr = db.staff.find((s) => s.id === pt.trainerId);
              return `<tr><td>${esc(pt.memberName)}</td><td>${esc(tr ? tr.name : "-")}</td><td class="mono">${esc(pt.date)} · ${esc(pt.time)}</td><td>${esc(pt.focus)}</td><td class="status-text ${pt.status === "La Qabtay" ? "status-active" : "status-warning"}">${esc(pt.status)}</td></tr>`;
            }).join("")}</tbody>
          </table></div>
        </div>`;
      body.querySelector("#add-pt-btn").addEventListener("click", () => {
        openModal(
          "Ku Dar Fadhi Tababar Gaar ah",
          `<form id="pt-form" class="form-stack">
            <div class="form-grid">
              <div class="field-group"><label>Xubinta</label><select name="memberId">${db.members.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</select></div>
              <div class="field-group"><label>Tababaraha</label><select name="trainerId">${trainers.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select></div>
              <div class="field-group"><label>Taariikh</label><input type="date" name="date" value="${todayStr()}" required /></div>
              <div class="field-group"><label>Waqti</label><input type="time" name="time" value="16:00" required /></div>
              <div class="field-group full"><label>Mawduuca Tababarka</label><input type="text" name="focus" placeholder="Tusaale: Dhabarka & Awoodda" required /></div>
            </div>
            <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi Fadhiga</button></div>
          </form>`,
          (mb) => mb.querySelector("#pt-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const m = db.members.find((x) => x.id === fd.get("memberId"));
            db.ptSessions.unshift({
              id: uid("PT").toUpperCase(), memberId: m.id, memberName: m.name,
              trainerId: fd.get("trainerId"), date: fd.get("date"), time: fd.get("time"),
              focus: String(fd.get("focus")).trim(), status: "Qorsheysan",
            });
            saveDB();
            closeModal();
            showToast("Fadhiga tababarka gaarka ah waa la diiwaangeliyay.", "success");
            renderWorkouts(root);
          })
        );
      });
    } else {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h3>Jadwalka Toddobaadlaha ee Tababarka</h3></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Maalin</th><th>Waqti</th><th>Fasalka Jimicsiga</th><th>Tababare</th><th>Goobta</th></tr></thead>
            <tbody>${db.schedule.map((s) => {
              const tr = db.staff.find((t) => t.id === s.trainerId);
              return `<tr><td><strong>${esc(s.day)}</strong></td><td class="mono">${esc(s.time)}</td><td>${esc(s.className)}</td><td>${esc(tr ? tr.name : "-")}</td><td>${esc(s.room)}</td></tr>`;
            }).join("")}</tbody>
          </table></div>
        </div>`;
    }

    root.querySelector("#workout-add-btn").addEventListener("click", () => {
      openModal(
        "Qorshe Jimicsi Cusub",
        `<form id="wp-form" class="form-stack">
          <div class="form-grid">
            <div class="field-group full"><label>Magaca Qorshaha</label><input type="text" name="title" required placeholder="Tusaale: Miisaan Dhimis Degdeg ah" /></div>
            <div class="field-group"><label>Nooca Jimicsiga</label><select name="type"><option>Awood & Muruq</option><option>Miisaan Dhimis</option><option>Cardio</option><option>CrossFit</option><option>Dabacsanaan</option></select></div>
            <div class="field-group"><label>Heerka</label><select name="level"><option>Bilow</option><option>Dhexe</option><option>Sare</option></select></div>
            <div class="field-group"><label>Tababare</label><select name="trainerId">${trainers.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select></div>
            <div class="field-group"><label>Fadhiyo / Toddobaad</label><input type="number" name="sessionsPerWeek" min="1" max="7" value="4" required /></div>
            <div class="field-group full"><label>Faahfaahin</label><textarea name="description" required placeholder="Sharaxaad kooban..."></textarea></div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi Qorshaha</button></div>
        </form>`,
        (mb) => mb.querySelector("#wp-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          db.workoutPlans.unshift({
            id: uid("WP").toUpperCase(), title: String(fd.get("title")).trim(),
            type: fd.get("type"), level: fd.get("level"), trainerId: fd.get("trainerId"),
            sessionsPerWeek: Number(fd.get("sessionsPerWeek")), description: String(fd.get("description")).trim(),
          });
          saveDB();
          closeModal();
          showToast("Qorshaha jimicsiga cusub waa la kaydiyay.", "success");
          renderWorkouts(root);
        })
      );
    });
  }

  /* ---------------- MODULE: QR CODE ATTENDANCE ---------------- */
  function renderQR(root) {
    const selectedId = activeTab.qrMemberId || (db.members[0] ? db.members[0].id : "");
    const member = db.members.find((m) => m.id === selectedId) || db.members[0];
    const today = todayStr();
    const todayLogs = db.attendance.filter((a) => a.date === today);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>QR Code — Xaqiijinta Imaanshaha</h1>
          <p>Xubin kasta waxay leedahay QR Code u gaar ah. Scan-garee si toos ah loogu diiwaangeliyo imaanshaha (laba jeer maalin gudaheed ma dhacdo).</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="surface" style="display:flex;flex-direction:column;gap:16px;">
          <div class="surface-header" style="margin-bottom:0;">
            <div>
              <h2>Scan QR Code-ka</h2>
              <p>Gali code-ka, dooro xubin, ama fur kamaradda</p>
            </div>
          </div>

          <form id="qr-scan-form" style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" id="qr-code-input" class="toolbar-input" style="flex:1;max-width:none;" placeholder="Tusaale: FITNATION-FN-1001 ama FN-1001" required />
            <button type="submit" class="btn btn-primary">Xaqiiji & Diiwaangeli</button>
          </form>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="qr-quick-select" class="toolbar-select" style="flex:1;">
              <option value="">-- Tijaabo degdeg ah: Dooro xubin --</option>
              ${db.members.map((m) => `<option value="${esc(m.qrCode)}">${esc(m.name)} (${esc(m.id)})</option>`).join("")}
            </select>
            <button type="button" class="btn btn-secondary btn-sm" id="qr-cam-btn">Fur Kamaradda</button>
          </div>

          <div id="qr-camera-box" class="qr-camera-box hidden">
            <video id="qr-video" playsinline muted></video>
          </div>

          <div id="qr-scan-result"></div>
        </div>

        <div class="surface" style="display:flex;flex-direction:column;gap:16px;">
          <div class="surface-header" style="margin-bottom:0;">
            <div>
              <h2>Kaarka QR Code-ka Xubinta</h2>
              <p>Dooro xubin si aad u aragto ama u daabacdo QR Code-keeda</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="qr-print-btn">Daabac Kaarka</button>
          </div>

          <select id="qr-member-select" class="toolbar-select" style="width:100%;">
            ${db.members.map((m) => `<option value="${m.id}" ${member && m.id === member.id ? "selected" : ""}>${esc(m.name)} — ${esc(m.id)}</option>`).join("")}
          </select>

          ${member ? `
            <div class="qr-card-preview">
              <div class="qr-card-brand">FitNation Gym</div>
              <div class="qr-svg-box">${generateQRCodeSVG(member.qrCode, 185)}</div>
              <div class="qr-card-name">${esc(member.name)}</div>
              <div class="qr-card-meta">${esc(PLANS[member.planId]?.name || "")} · Dhammaad: ${esc(member.expiryDate)}</div>
              <div class="qr-card-code">${esc(member.qrCode)}</div>
            </div>` : `<div class="empty-state">Xubno ma jiraan.</div>`}
        </div>
      </div>

      <div class="surface">
        <div class="surface-header">
          <div>
            <h2>Imaanshaha Maanta (${today})</h2>
            <p>${todayLogs.length} xubnood oo maanta la diiwaangeliyay</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID Xubin</th><th>Magaca</th><th>Taariikh</th><th>Waqti</th><th>Habka</th><th>Xaalad</th></tr></thead>
            <tbody>
              ${todayLogs.length === 0 ? `<tr><td colspan="6"><div class="empty-state">Wali cid maanta lama scan-gareyn.</div></td></tr>` :
                todayLogs.map((a) => `<tr><td class="mono">${esc(a.memberId)}</td><td><strong>${esc(a.memberName)}</strong></td><td class="mono">${esc(a.date)}</td><td class="mono">${esc(a.time)}</td><td>${esc(a.method)}</td><td class="status-text ${a.status === "Dhacay" ? "status-danger" : "status-active"}">${esc(a.status)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.querySelector("#qr-member-select").addEventListener("change", (e) => {
      activeTab.qrMemberId = e.target.value;
      renderQR(root);
    });
    root.querySelector("#qr-print-btn").addEventListener("click", () => window.print());
    root.querySelector("#qr-quick-select").addEventListener("change", (e) => {
      if (e.target.value) {
        root.querySelector("#qr-code-input").value = e.target.value;
        processQRScan(e.target.value, root, "QR Scan");
      }
    });
    root.querySelector("#qr-scan-form").addEventListener("submit", (e) => {
      e.preventDefault();
      processQRScan(root.querySelector("#qr-code-input").value.trim(), root, "QR Scan");
    });
    root.querySelector("#qr-cam-btn").addEventListener("click", () => startQRCamera(root));
  }

  function processQRScan(rawCode, root, method) {
    const code = rawCode.toUpperCase();
    const member = db.members.find((m) => m.qrCode.toUpperCase() === code || m.id.toUpperCase() === code);
    const resBox = root.querySelector("#qr-scan-result");
    if (!member) {
      resBox.innerHTML = `<div class="form-alert error">QR Code-kan (${esc(rawCode)}) laguma helin diiwaanka xubnaha.</div>`;
      showToast("QR Code aan sax ahayn.", "error");
      return;
    }
    const today = todayStr();
    const st = getMemberStatus(member);
    const trainer = db.staff.find((s) => s.id === member.trainerId);
    const duplicate = db.attendance.find((a) => a.memberId === member.id && a.date === today);

    if (duplicate) {
      resBox.innerHTML = `
        <div class="form-alert warning">Xubintan (${esc(member.name)}) maanta (${today} · ${esc(duplicate.time)}) mar hore ayaa imaanshaha loo diiwaangeliyay!</div>
        <div class="scan-result-card">
          <strong>${esc(member.name)} (${esc(member.id)})</strong>
          <div class="text-muted">Qorshe: ${esc(PLANS[member.planId]?.name || "")} · Xaalad: <span class="${st.cls}">${esc(st.label)}</span></div>
        </div>`;
      showToast("Imaanshaha mar hore ayaa maanta la diiwaangeliyay.", "warning");
      return;
    }

    db.attendance.unshift({
      id: uid("ATT").toUpperCase(), memberId: member.id, memberName: member.name,
      date: today, time: nowTime(), method, status: st.key === "expired" ? "Dhacay" : "Firfircoon",
    });
    saveDB();
    showToast(`Imaanshaha ${member.name} waa la diiwaangeliyay.`, st.key === "expired" ? "warning" : "success");
    renderQR(root);
    const afterBox = root.querySelector("#qr-scan-result");
    if (afterBox) {
      afterBox.innerHTML = `
        <div class="form-alert ${st.key === "expired" ? "warning" : "success"}">
          ${st.key === "expired" ? "Digniin: Membership-ka xubintan wuu dhacay, fadlan cusboonaysii!" : "Imaanshaha si guul leh ayaa loo diiwaangeliyay!"}
        </div>
        <div class="scan-result-card">
          <strong>${esc(member.name)} (${esc(member.id)})</strong>
          <div style="font-size:13px;color:var(--text-secondary);">Telefoon: ${esc(member.phone)} · Qorshe: ${esc(PLANS[member.planId]?.name || "")}</div>
          <div style="font-size:13px;color:var(--text-secondary);">Tababare: ${esc(trainer ? trainer.name : "-")} · Dhammaad: <span class="mono">${esc(member.expiryDate)}</span></div>
        </div>`;
    }
  }

  async function startQRCamera(root) {
    const camBox = root.querySelector("#qr-camera-box");
    const video = root.querySelector("#qr-video");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("Browser-kan ma taageero furista kamaradda. Isticmaal gelinta gacanta.", "warning");
      return;
    }
    try {
      stopCamera();
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      camBox.classList.remove("hidden");
      video.srcObject = cameraStream;
      await video.play();
      if ("BarcodeDetector" in window) {
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        cameraTimer = setInterval(async () => {
          try {
            const codes = await detector.detect(video);
            if (codes.length > 0 && codes[0].rawValue) {
              stopCamera();
              processQRScan(codes[0].rawValue, root, "QR Camera");
            }
          } catch (e) {}
        }, 700);
        showToast("Kamaraddu way shaqaynaysaa. U jeedi QR Code-ka.", "success");
      } else {
        showToast("Kamaraddu way furan tahay, balse browser-kan ma laha BarcodeDetector. Fadlan gali code-ka gacanta.", "warning");
      }
    } catch (e) {
      showToast("Kamaradda lama furi karin ama fasax lama siin.", "error");
    }
  }

  /* ---------------- MODULE: DELIVERY & HEALTHY FOOD ---------------- */
  function updateCartCountUI() {
    const count = cart.reduce((s, item) => s + item.qty, 0);
    const el = document.getElementById("topbar-cart-count");
    if (el) el.textContent = count;
  }

  function renderDelivery(root) {
    const cat = activeTab.foodCat || "Dhammaan";
    const cats = ["Dhammaan", "Cuntooyin Caafimaad leh", "Protein Products", "Cabitaannada Caafimaadka", "Khudaar iyo Miro"];
    const items = db.products.filter((p) => cat === "Dhammaan" || p.category === cat);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Cuntooyinka Caafimaadka leh & Delivery</h1>
          <p>Cuntooyin protein ku badan yahay, cabitaanno dabiici ah, khudaar iyo miro laguugu keenayo gurigaaga.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="delivery-open-cart">Fur Gaadhiga (${cartCount})</button>
        </div>
      </div>

      <div class="tabs-bar">
        ${cats.map((c) => `<button type="button" class="tab-btn ${cat === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>

      <div class="product-grid">
        ${items.map((p) => `
          <div class="product-card">
            <div class="product-img-wrap">
              <img src="${p.img}" alt="${esc(p.name)}" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
            </div>
            <div class="product-body">
              <div class="product-meta">${esc(p.category)} · ${esc(p.meta)}</div>
              <div class="product-title">${esc(p.name)}</div>
              <div class="product-desc">${esc(p.desc)}</div>
              <div class="product-footer">
                <span class="product-price">${fmtMoney(p.price)}</span>
                <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}">Ku Dar</button>
              </div>
            </div>
          </div>`).join("")}
      </div>

      <div class="surface">
        <div class="surface-header">
          <div>
            <h2>La Socodka & Taariikhda Dalabaadka</h2>
            <p>Cusboonaysii heerka gaarsiinta iyo xaaladda lacag-bixinta</p>
          </div>
        </div>
        ${db.orders.length === 0 ? `<div class="empty-state">Wali wax dalab ah lama samayn.</div>` :
          `<div class="form-stack">${db.orders.map((o) => {
            const stages = ["La Helay", "Diyaarin", "Waddada Ku Jira", "La Gaarsiiyay"];
            const idx = stages.indexOf(o.status);
            return `
            <div style="border:1px solid var(--border);border-radius:var(--radius-md);padding:16px;">
              <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                <div>
                  <strong>${esc(o.id)} — ${esc(o.customerName)}</strong>
                  <div class="text-muted" style="font-size:12.5px;">${esc(o.date)} · ${esc(o.phone)} · ${esc(o.address)}</div>
                  <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">${o.items.map((it) => `${it.qty}x ${esc(it.name)}`).join(" · ")}</div>
                </div>
                <div style="text-align:right;">
                  <div class="mono" style="font-size:16px;font-weight:700;color:var(--accent-bright);">${fmtMoney(o.total)}</div>
                  <div style="font-size:12px;" class="${o.paymentStatus === "La Bixiyay" ? "text-success" : "text-warning"}">${esc(o.method)} · ${esc(o.paymentStatus)}</div>
                  <div class="row-actions" style="margin-top:8px;">
                    ${idx < stages.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" data-adv-order="${o.id}">U gudbi: ${stages[idx + 1]}</button>` : `<span class="status-text status-active">La Dhammaystiray</span>`}
                    ${o.paymentStatus !== "La Bixiyay" ? `<button type="button" class="btn btn-primary btn-sm" data-pay-order="${o.id}">La Bixiyay</button>` : ""}
                  </div>
                </div>
              </div>
              <div class="tracker-steps">
                ${stages.map((st, i) => `<div class="tracker-step ${i <= idx ? "done" : ""}">${st}</div>`).join("")}
              </div>
            </div>`;
          }).join("")}</div>`}
      </div>
    `;

    root.querySelectorAll("[data-cat]").forEach((b) =>
      b.addEventListener("click", () => {
        activeTab.foodCat = b.dataset.cat;
        renderDelivery(root);
      })
    );
    root.querySelectorAll("[data-add-cart]").forEach((b) =>
      b.addEventListener("click", () => {
        const prod = db.products.find((p) => p.id === b.dataset.addCart);
        const existing = cart.find((c) => c.id === prod.id);
        if (existing) existing.qty += 1;
        else cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
        updateCartCountUI();
        showToast(`${prod.name} waxaa lagu daray gaadhiga.`, "success");
        renderDelivery(root);
      })
    );
    root.querySelector("#delivery-open-cart").addEventListener("click", openCartDrawer);
    root.querySelectorAll("[data-adv-order]").forEach((b) =>
      b.addEventListener("click", () => {
        const stages = ["La Helay", "Diyaarin", "Waddada Ku Jira", "La Gaarsiiyay"];
        const ord = db.orders.find((o) => o.id === b.dataset.advOrder);
        const idx = stages.indexOf(ord.status);
        if (idx < stages.length - 1) ord.status = stages[idx + 1];
        saveDB();
        showToast(`Xaaladda dalabka ${ord.id} waa la cusboonaysiiyay.`, "success");
        renderDelivery(root);
      })
    );
    root.querySelectorAll("[data-pay-order]").forEach((b) =>
      b.addEventListener("click", () => {
        const ord = db.orders.find((o) => o.id === b.dataset.payOrder);
        ord.paymentStatus = "La Bixiyay";
        saveDB();
        showToast(`Lacagta dalabka ${ord.id} waa la xaqiijiyay.`, "success");
        renderDelivery(root);
      })
    );
  }

  function openCartDrawer() {
    renderCartDrawerBody();
    document.getElementById("cart-overlay").classList.remove("hidden");
  }

  function closeCartDrawer() {
    document.getElementById("cart-overlay").classList.add("hidden");
  }

  function renderCartDrawerBody() {
    const body = document.getElementById("cart-body");
    if (cart.length === 0) {
      body.innerHTML = `<div class="empty-state"><p>Gaadhigaagu waa madhan yahay.</p><button type="button" class="btn btn-secondary btn-sm" id="cart-close-empty">Sii Wad Doorashada</button></div>`;
      body.querySelector("#cart-close-empty").addEventListener("click", closeCartDrawer);
      return;
    }
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const fee = 2.0;
    const total = subtotal + fee;
    body.innerHTML = `
      <div>
        ${cart.map((it) => `
          <div class="cart-item">
            <div>
              <div style="font-weight:600;font-size:13.5px;">${esc(it.name)}</div>
              <div class="mono text-muted" style="font-size:12px;">${fmtMoney(it.price)}</div>
            </div>
            <div class="cart-qty">
              <button type="button" class="icon-btn" style="width:28px;height:28px;" data-dec="${it.id}">-</button>
              <span class="mono" style="min-width:20px;text-align:center;">${it.qty}</span>
              <button type="button" class="icon-btn" style="width:28px;height:28px;" data-inc="${it.id}">+</button>
            </div>
          </div>`).join("")}
      </div>

      <div style="border-bottom:1px solid var(--border);padding-bottom:12px;">
        <div class="statement-row"><span>Qiimaha Alaabta</span><span class="mono">${fmtMoney(subtotal)}</span></div>
        <div class="statement-row"><span>Khidmada Gaarsiinta</span><span class="mono">${fmtMoney(fee)}</span></div>
        <div class="statement-row total"><span>Wadarta Guud</span><span class="mono text-success">${fmtMoney(total)}</span></div>
      </div>

      <form id="checkout-form" class="form-stack">
        <div class="field-group"><label>Magaca Macmiilka</label><input type="text" name="customerName" required placeholder="Magaca buuxa" /></div>
        <div class="field-group"><label>Telefoonka</label><input type="text" name="phone" required placeholder="061..." /></div>
        <div class="field-group"><label>Cinwaanka Gaarsiinta</label><input type="text" name="address" required placeholder="Degmada, xaafadda..." /></div>
        <div class="form-grid">
          <div class="field-group"><label>Habka Lacagta</label><select name="method"><option>EVC Plus</option><option>Cash</option><option>eDahab</option><option>Kaarka</option></select></div>
          <div class="field-group"><label>Xaaladda</label><select name="paymentStatus"><option>La Bixiyay</option><option>Marka la keeno</option></select></div>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Xaqiiji Dalabka (${fmtMoney(total)})</button>
      </form>
    `;

    body.querySelectorAll("[data-inc]").forEach((b) =>
      b.addEventListener("click", () => {
        const it = cart.find((x) => x.id === b.dataset.inc);
        it.qty += 1;
        updateCartCountUI();
        renderCartDrawerBody();
        if (currentRoute === "delivery") renderDelivery(document.getElementById("content-root"));
      })
    );
    body.querySelectorAll("[data-dec]").forEach((b) =>
      b.addEventListener("click", () => {
        const it = cart.find((x) => x.id === b.dataset.dec);
        it.qty -= 1;
        if (it.qty <= 0) cart = cart.filter((x) => x.id !== it.id);
        updateCartCountUI();
        renderCartDrawerBody();
        if (currentRoute === "delivery") renderDelivery(document.getElementById("content-root"));
      })
    );
    body.querySelector("#checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const ordId = uid("ORD").toUpperCase();
      const method = fd.get("method");
      const paymentStatus = fd.get("paymentStatus");
      db.orders.unshift({
        id: ordId, date: todayStr(), customerName: String(fd.get("customerName")).trim(),
        phone: String(fd.get("phone")).trim(), address: String(fd.get("address")).trim(),
        method, paymentStatus, status: "La Helay", deliveryFee: fee, total,
        items: cart.slice(),
      });
      if (paymentStatus === "La Bixiyay") {
        if (method === "Cash") {
          db.cashTx.unshift({
            id: uid("CSH").toUpperCase(), date: todayStr(), type: "in",
            category: "Delivery & Cunto", amount: total,
            description: `Dalab cunto: ${ordId}`, user: currentUser.username,
          });
        }
        db.journalEntries.unshift({
          id: uid("JE").toUpperCase(), date: todayStr(), ref: ordId,
          description: `Iib cuntooyin caafimaad leh (${ordId})`,
          lines: [
            { code: method === "Cash" ? "1001" : "1002", debit: total, credit: 0 },
            { code: "4002", debit: 0, credit: total },
          ],
        });
      }
      cart = [];
      saveDB();
      updateCartCountUI();
      closeCartDrawer();
      showToast(`Dalabkaaga (${ordId}) si guul leh ayaa loo diiwaangeliyay!`, "success");
      if (currentRoute === "delivery") renderDelivery(document.getElementById("content-root"));
    });
  }

  /* ---------------- MODULE: ACCOUNTING (COA AT TOP) ---------------- */
  function renderAccounting(root) {
    const tab = activeTab.accounting || "coa";
    const fin = computeFinancialSummary();
    const catNames = {
      Assets: "Assets (Hantida)",
      Liabilities: "Liabilities (Deymaha)",
      Equity: "Equity (Ra'sumaalka)",
      Revenue: "Revenue (Dakhliga)",
      Expenses: "Expenses (Kharashaadka)",
    };

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Accounting — Xisaabaadka Dhammeystiran</h1>
          <p>COA (Shaxda Xisaabaadka), Journal Entries, General Ledger, Trial Balance, Income Statement iyo Balance Sheet.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" id="acc-print-btn">Daabac Warbixin</button>
          <button type="button" class="btn btn-primary" id="acc-new-je-btn">+ Journal Entry Cusub</button>
        </div>
      </div>

      <!-- COA & FINANCIAL TABS (COA IS FIRST AT TOP) -->
      <div class="tabs-bar">
        <button type="button" class="tab-btn ${tab === "coa" ? "active" : ""}" data-tab="coa">COA (Chart of Accounts)</button>
        <button type="button" class="tab-btn ${tab === "journal" ? "active" : ""}" data-tab="journal">Journal Entries</button>
        <button type="button" class="tab-btn ${tab === "ledger" ? "active" : ""}" data-tab="ledger">General Ledger</button>
        <button type="button" class="tab-btn ${tab === "trial" ? "active" : ""}" data-tab="trial">Trial Balance</button>
        <button type="button" class="tab-btn ${tab === "income" ? "active" : ""}" data-tab="income">Income Statement</button>
        <button type="button" class="tab-btn ${tab === "balance" ? "active" : ""}" data-tab="balance">Balance Sheet</button>
        <button type="button" class="tab-btn ${tab === "reports" ? "active" : ""}" data-tab="reports">Warbixinnada Maaliyadeed</button>
      </div>

      <div id="acc-tab-body"></div>
    `;

    root.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        activeTab.accounting = b.dataset.tab;
        renderAccounting(root);
      })
    );
    root.querySelector("#acc-print-btn").addEventListener("click", () => window.print());
    root.querySelector("#acc-new-je-btn").addEventListener("click", () => openJournalModal(root));

    const body = root.querySelector("#acc-tab-body");

    if (tab === "coa") {
      body.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Assets (Hantida)</div><div class="kpi-value">${fmtMoney(fin.assets)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Liabilities (Deymaha)</div><div class="kpi-value text-warning">${fmtMoney(fin.liabilities)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Equity (Ra'sumaalka)</div><div class="kpi-value">${fmtMoney(fin.equityBase + fin.netIncome)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Faa'iidada Saafida ah</div><div class="kpi-value text-success">${fmtMoney(fin.netIncome)}</div></div>
        </div>
        <div class="surface">
          <div class="surface-header">
            <div><h2>COA — Chart of Accounts (Shaxda Xisaabaadka)</h2><p>Dhammaan xisaabaadka Assets, Liabilities, Equity, Revenue iyo Expenses</p></div>
            <button type="button" class="btn btn-secondary btn-sm" id="add-coa-btn">+ Ku Dar Xisaab</button>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Koodh</th><th>Magaca Xisaabta</th><th>Qaybta</th><th>Nooca Caadiga</th><th class="text-right">Hadhaaga Bilowga</th><th class="text-right">Hadhaaga Hadda</th></tr></thead>
            <tbody>${fin.list.map((a) => `
              <tr>
                <td class="mono">${esc(a.code)}</td>
                <td><strong>${esc(a.name)}</strong></td>
                <td>${esc(catNames[a.category] || a.category)}</td>
                <td>${esc(a.normalBalance)}</td>
                <td class="text-right mono text-muted">${fmtMoney(a.opening)}</td>
                <td class="text-right mono"><strong>${fmtMoney(a.balance)}</strong></td>
              </tr>`).join("")}
            </tbody>
          </table></div>
        </div>`;
      body.querySelector("#add-coa-btn").addEventListener("click", () => {
        openModal(
          "Ku Dar Xisaab Cusub (COA)",
          `<form id="coa-form" class="form-stack">
            <div class="form-grid">
              <div class="field-group"><label>Koodhka Xisaabta</label><input type="text" name="code" required placeholder="Tusaale: 5005" /></div>
              <div class="field-group"><label>Qaybta</label><select name="category"><option value="Assets">Assets (Hantida)</option><option value="Liabilities">Liabilities (Deymaha)</option><option value="Equity">Equity (Ra'sumaalka)</option><option value="Revenue">Revenue (Dakhliga)</option><option value="Expenses">Expenses (Kharashaadka)</option></select></div>
              <div class="field-group full"><label>Magaca Xisaabta</label><input type="text" name="name" required placeholder="Tusaale: Kharashka Internet-ka" /></div>
              <div class="field-group"><label>Hadhaaga Bilowga</label><input type="number" step="0.01" name="opening" value="0" /></div>
            </div>
            <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi Xisaabta</button></div>
          </form>`,
          (mb) => mb.querySelector("#coa-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const code = String(fd.get("code")).trim();
            if (db.coa.some((x) => x.code === code)) {
              showToast("Koodhka xisaabtan mar hore ayuu jiraa.", "error");
              return;
            }
            const category = fd.get("category");
            const normalBalance = category === "Assets" || category === "Expenses" ? "Debit" : "Credit";
            db.coa.push({ code, name: String(fd.get("name")).trim(), category, normalBalance, opening: Number(fd.get("opening")) || 0 });
            db.coa.sort((a, b) => a.code.localeCompare(b.code));
            saveDB();
            closeModal();
            showToast("Xisaabta cusub waxaa lagu daray COA.", "success");
            renderAccounting(root);
          })
        );
      });
    } else if (tab === "journal") {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Diiwaanka Maalinlaha (Journal Entries)</h2><p>Dhaqdhaqaaq kasta Debit iyo Credit waa inay isu dheelitirmaan</p></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Tixraac</th><th>Taariikh</th><th>Sharaxaad</th><th>Xisaab</th><th class="text-right">Debit</th><th class="text-right">Credit</th></tr></thead>
            <tbody>${db.journalEntries.map((je) => je.lines.map((ln, idx) => {
              const acc = db.coa.find((a) => a.code === ln.code);
              return `<tr>
                <td class="mono">${idx === 0 ? esc(je.id) : ""}</td>
                <td class="mono">${idx === 0 ? esc(je.date) : ""}</td>
                <td>${idx === 0 ? `<strong>${esc(je.description)}</strong>` : ""}</td>
                <td><span class="mono text-muted">${esc(ln.code)}</span> ${esc(acc ? acc.name : "")}</td>
                <td class="text-right mono">${ln.debit ? fmtMoney(ln.debit) : "-"}</td>
                <td class="text-right mono">${ln.credit ? fmtMoney(ln.credit) : "-"}</td>
              </tr>`;
            }).join("")).join("")}</tbody>
          </table></div>
        </div>`;
    } else if (tab === "ledger") {
      const selCode = activeTab.ledgerCode || db.coa[0].code;
      const acc = db.coa.find((a) => a.code === selCode) || db.coa[0];
      let running = Number(acc.opening) || 0;
      const rows = [];
      db.journalEntries.slice().reverse().forEach((je) => {
        je.lines.forEach((ln) => {
          if (ln.code === acc.code) {
            running += acc.normalBalance === "Debit" ? (ln.debit - ln.credit) : (ln.credit - ln.debit);
            rows.push({ date: je.date, id: je.id, desc: je.description, debit: ln.debit, credit: ln.credit, running });
          }
        });
      });
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header">
            <div><h2>General Ledger — Buugga Guud</h2><p>Dhaqdhaqaaqa faahfaahsan ee xisaab kasta</p></div>
            <select id="ledger-acc-select" class="toolbar-select">
              ${db.coa.map((a) => `<option value="${a.code}" ${a.code === acc.code ? "selected" : ""}>${a.code} — ${esc(a.name)}</option>`).join("")}
            </select>
          </div>
          <div style="margin-bottom:12px;font-size:13px;color:var(--text-secondary);">Hadhaaga Bilowga: <strong class="mono">${fmtMoney(acc.opening)}</strong> · Hadhaaga Hadda: <strong class="mono text-success">${fmtMoney(running)}</strong></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Taariikh</th><th>Tixraac</th><th>Sharaxaad</th><th class="text-right">Debit</th><th class="text-right">Credit</th><th class="text-right">Hadhaaga</th></tr></thead>
            <tbody>${rows.length === 0 ? `<tr><td colspan="6"><div class="empty-state">Xisaabtan wali wax dhaqdhaqaaq ah ma laha.</div></td></tr>` :
              rows.map((r) => `<tr><td class="mono">${esc(r.date)}</td><td class="mono">${esc(r.id)}</td><td>${esc(r.desc)}</td><td class="text-right mono">${r.debit ? fmtMoney(r.debit) : "-"}</td><td class="text-right mono">${r.credit ? fmtMoney(r.credit) : "-"}</td><td class="text-right mono"><strong>${fmtMoney(r.running)}</strong></td></tr>`).join("")}
            </tbody>
          </table></div>
        </div>`;
      body.querySelector("#ledger-acc-select").addEventListener("change", (e) => {
        activeTab.ledgerCode = e.target.value;
        renderAccounting(root);
      });
    } else if (tab === "trial") {
      let totD = 0, totC = 0;
      const rows = fin.list.map((a) => {
        const d = a.normalBalance === "Debit" && a.balance >= 0 ? a.balance : (a.normalBalance === "Credit" && a.balance < 0 ? Math.abs(a.balance) : 0);
        const c = a.normalBalance === "Credit" && a.balance >= 0 ? a.balance : (a.normalBalance === "Debit" && a.balance < 0 ? Math.abs(a.balance) : 0);
        totD += d; totC += c;
        return { ...a, d, c };
      });
      const balanced = Math.abs(totD - totC) < 0.01;
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header">
            <div><h2>Trial Balance — Isu-dheelitirka Tijaabada</h2><p>${balanced ? "Isu-dheelitirku waa sax (Debit = Credit)." : "Fiiro: Faroqa isu-dheelitirka dib u eeg."}</p></div>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>Koodh</th><th>Magaca Xisaabta</th><th class="text-right">Debit</th><th class="text-right">Credit</th></tr></thead>
            <tbody>
              ${rows.map((r) => `<tr><td class="mono">${esc(r.code)}</td><td>${esc(r.name)}</td><td class="text-right mono">${r.d ? fmtMoney(r.d) : "-"}</td><td class="text-right mono">${r.c ? fmtMoney(r.c) : "-"}</td></tr>`).join("")}
              <tr style="font-weight:700;border-top:2px solid var(--accent);">
                <td colspan="2">Wadarta Guud (Totals)</td>
                <td class="text-right mono text-success">${fmtMoney(totD)}</td>
                <td class="text-right mono text-success">${fmtMoney(totC)}</td>
              </tr>
            </tbody>
          </table></div>
        </div>`;
    } else if (tab === "income") {
      const revs = fin.list.filter((a) => a.category === "Revenue");
      const exps = fin.list.filter((a) => a.category === "Expenses");
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Income Statement — Warbixinta Dakhliga & Faa'iidada</h2></div>
          <div class="statement-section">
            <h3 style="font-size:14px;color:var(--accent-bright);margin-bottom:8px;">Dakhliga (Revenue)</h3>
            ${revs.map((a) => `<div class="statement-row"><span>${esc(a.code)} · ${esc(a.name)}</span><span class="mono">${fmtMoney(a.balance)}</span></div>`).join("")}
            <div class="statement-row total"><span>Wadarta Dakhliga</span><span class="mono text-success">${fmtMoney(fin.revenue)}</span></div>
          </div>
          <div class="statement-section">
            <h3 style="font-size:14px;color:#f87171;margin-bottom:8px;">Kharashaadka (Expenses)</h3>
            ${exps.map((a) => `<div class="statement-row"><span>${esc(a.code)} · ${esc(a.name)}</span><span class="mono">${fmtMoney(a.balance)}</span></div>`).join("")}
            <div class="statement-row total"><span>Wadarta Kharashaadka</span><span class="mono text-danger">${fmtMoney(fin.expenses)}</span></div>
          </div>
          <div class="statement-row grand"><span>Faa'iidada Saafida ah (Net Income)</span><span class="mono">${fmtMoney(fin.netIncome)}</span></div>
        </div>`;
    } else if (tab === "balance") {
      const assets = fin.list.filter((a) => a.category === "Assets");
      const liabs = fin.list.filter((a) => a.category === "Liabilities");
      const eqs = fin.list.filter((a) => a.category === "Equity");
      const totalEq = fin.equityBase + fin.netIncome;
      body.innerHTML = `
        <div class="grid-2">
          <div class="surface">
            <div class="surface-header"><h2>Assets (Hantida)</h2></div>
            ${assets.map((a) => `<div class="statement-row"><span>${esc(a.code)} · ${esc(a.name)}</span><span class="mono">${fmtMoney(a.balance)}</span></div>`).join("")}
            <div class="statement-row grand"><span>Wadarta Hantida</span><span class="mono">${fmtMoney(fin.assets)}</span></div>
          </div>
          <div class="surface">
            <div class="surface-header"><h2>Liabilities & Equity</h2></div>
            <div class="statement-section">
              <h3 style="font-size:14px;margin-bottom:6px;">Deymaha (Liabilities)</h3>
              ${liabs.map((a) => `<div class="statement-row"><span>${esc(a.code)} · ${esc(a.name)}</span><span class="mono">${fmtMoney(a.balance)}</span></div>`).join("")}
              <div class="statement-row total"><span>Wadarta Deymaha</span><span class="mono">${fmtMoney(fin.liabilities)}</span></div>
            </div>
            <div class="statement-section">
              <h3 style="font-size:14px;margin-bottom:6px;">Ra'sumaalka (Equity)</h3>
              ${eqs.map((a) => `<div class="statement-row"><span>${esc(a.code)} · ${esc(a.name)}</span><span class="mono">${fmtMoney(a.balance)}</span></div>`).join("")}
              <div class="statement-row"><span>Faa'iidada Xilligan (Net Income)</span><span class="mono text-success">${fmtMoney(fin.netIncome)}</span></div>
              <div class="statement-row total"><span>Wadarta Ra'sumaalka</span><span class="mono">${fmtMoney(totalEq)}</span></div>
            </div>
            <div class="statement-row grand"><span>Deymaha + Ra'sumaalka</span><span class="mono">${fmtMoney(fin.liabilities + totalEq)}</span></div>
          </div>
        </div>`;
    } else {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Warbixinnada Maaliyadeed ee Kooban</h2><button type="button" class="btn btn-primary btn-sm" id="exp-coa-csv">Soo Deji COA CSV</button></div>
          <div class="kpi-grid">
            <div class="kpi-card"><div class="kpi-label">Wadarta Hantida</div><div class="kpi-value">${fmtMoney(fin.assets)}</div></div>
            <div class="kpi-card"><div class="kpi-label">Wadarta Deymaha</div><div class="kpi-value">${fmtMoney(fin.liabilities)}</div></div>
            <div class="kpi-card"><div class="kpi-label">Dakhliga Guud</div><div class="kpi-value text-success">${fmtMoney(fin.revenue)}</div></div>
            <div class="kpi-card"><div class="kpi-label">Kharashaadka Guud</div><div class="kpi-value text-danger">${fmtMoney(fin.expenses)}</div></div>
          </div>
        </div>`;
      body.querySelector("#exp-coa-csv").addEventListener("click", () => {
        downloadCSV("fitnation-coa-report.csv", ["Koodh", "Magac", "Qayb", "Nooc", "Hadhaaga"], fin.list.map((a) => [a.code, a.name, a.category, a.normalBalance, a.balance]));
      });
    }
  }

  function openJournalModal(root) {
    openModal(
      "Diiwaangeli Journal Entry (Debit = Credit)",
      `<form id="je-form" class="form-stack">
        <div class="form-grid">
          <div class="field-group"><label>Taariikh</label><input type="date" name="date" required value="${todayStr()}" /></div>
          <div class="field-group"><label>Tixraac</label><input type="text" name="ref" required placeholder="Tusaale: INV-20" /></div>
          <div class="field-group full"><label>Sharaxaad</label><input type="text" name="description" required placeholder="Sharaxaadda dhaqdhaqaaqa..." /></div>
          <div class="field-group"><label>Xisaabta Debit</label><select name="debitCode">${db.coa.map((a) => `<option value="${a.code}">${a.code} — ${esc(a.name)}</option>`).join("")}</select></div>
          <div class="field-group"><label>Xisaabta Credit</label><select name="creditCode">${db.coa.map((a) => `<option value="${a.code}" ${a.code === "4001" ? "selected" : ""}>${a.code} — ${esc(a.name)}</option>`).join("")}</select></div>
          <div class="field-group full"><label>Qiimaha Lacagta ($)</label><input type="number" step="0.01" min="0.01" name="amount" required placeholder="0.00" /></div>
        </div>
        <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi Journal Entry</button></div>
      </form>`,
      (mb) => mb.querySelector("#je-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const amount = Number(fd.get("amount"));
        const debitCode = fd.get("debitCode");
        const creditCode = fd.get("creditCode");
        if (amount <= 0 || debitCode === creditCode) {
          showToast("Dooro laba xisaab oo kala duwan iyo qiime ka badan eber.", "error");
          return;
        }
        db.journalEntries.unshift({
          id: uid("JE").toUpperCase(), date: fd.get("date"), ref: String(fd.get("ref")).trim(),
          description: String(fd.get("description")).trim(),
          lines: [
            { code: debitCode, debit: amount, credit: 0 },
            { code: creditCode, debit: 0, credit: amount },
          ],
        });
        saveDB();
        closeModal();
        showToast("Journal Entry si dheelitiran ayaa loo kaydiyay.", "success");
        renderAccounting(root);
      })
    );
  }

  /* ---------------- MODULE: FINANCE ---------------- */
  function renderFinance(root) {
    const fin = computeFinancialSummary();
    const tab = activeTab.finance || "overview";

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Finance — Maamulka Maaliyadda</h1>
          <p>Dakhliga, kharashaadka, qorsheynta miisaaniyadda, dhaqdhaqaaqa lacagaha iyo faa'iidada & khasaaraha.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" id="fin-add-exp">+ Diiwaangeli Kharash</button>
          <button type="button" class="btn btn-primary" id="fin-add-rev">+ Diiwaangeli Dakhli</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Dakhliga Guud</div><div class="kpi-value text-success">${fmtMoney(fin.revenue)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Kharashaadka Guud</div><div class="kpi-value text-danger">${fmtMoney(fin.expenses)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Faa'iidada Saafida (P&L)</div><div class="kpi-value">${fmtMoney(fin.netIncome)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Cash Flow Net</div><div class="kpi-value text-success">${fmtMoney(fin.cashIn - fin.cashOut)}</div></div>
      </div>

      <div class="tabs-bar">
        <button type="button" class="tab-btn ${tab === "overview" ? "active" : ""}" data-tab="overview">Finance Dashboard</button>
        <button type="button" class="tab-btn ${tab === "budget" ? "active" : ""}" data-tab="budget">Qorsheynta Miisaaniyadda</button>
        <button type="button" class="tab-btn ${tab === "cashflow" ? "active" : ""}" data-tab="cashflow">Dhaqdhaqaaqa Lacagaha</button>
        <button type="button" class="tab-btn ${tab === "annual" ? "active" : ""}" data-tab="annual">Warbixinnada Billaha & Sannadlaha</button>
      </div>

      <div id="fin-tab-body"></div>
    `;

    root.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        activeTab.finance = b.dataset.tab;
        renderFinance(root);
      })
    );
    root.querySelector("#fin-add-rev").addEventListener("click", () => openQuickFinanceModal("rev", root));
    root.querySelector("#fin-add-exp").addEventListener("click", () => openQuickFinanceModal("exp", root));

    const body = root.querySelector("#fin-tab-body");
    if (tab === "overview") {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Isbarbardhigga Dakhliga & Kharashaadka</h2></div>
          ${buildBarChartSVG(["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], [3800, 4120, 4490, 4300, 4880, Math.round(fin.revenue)], [2450, 2600, 2720, 2580, 2810, Math.round(fin.expenses)], "Dakhli", "Kharash")}
        </div>`;
    } else if (tab === "budget") {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Miisaaniyadda La Qorsheeyay vs Waxa Baxay</h2></div>
          <div class="progress-list">
            ${db.budgets.map((bg) => {
              const p = bg.planned ? Math.min(100, Math.round((bg.actual / bg.planned) * 100)) : 0;
              return `<div>
                <div class="progress-item-top"><strong>${esc(bg.category)}</strong><span class="mono">${fmtMoney(bg.actual)} / ${fmtMoney(bg.planned)} (${p}%)</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${p}%;background:${p > 90 ? "#f87171" : "#22c55e"};"></div></div>
              </div>`;
            }).join("")}
          </div>
        </div>`;
    } else if (tab === "cashflow") {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Cash Flow (Dhaqdhaqaaqa Lacagaha)</h2></div>
          <div class="statement-row"><span>Lacagta Soo Gashay (Cash Inflows)</span><span class="mono text-success">${fmtMoney(fin.cashIn)}</span></div>
          <div class="statement-row"><span>Lacagta Baxday (Cash Outflows)</span><span class="mono text-danger">${fmtMoney(fin.cashOut)}</span></div>
          <div class="statement-row grand"><span>Net Cash Flow</span><span class="mono">${fmtMoney(fin.cashIn - fin.cashOut)}</span></div>
        </div>`;
    } else {
      body.innerHTML = `
        <div class="surface">
          <div class="surface-header"><h2>Qiyaasta Warbixinta Sannadlaha ah</h2></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Xilli</th><th class="text-right">Dakhli</th><th class="text-right">Kharash</th><th class="text-right">Faa'iido Saafi</th></tr></thead>
            <tbody>
              <tr><td>Bisha Hadda</td><td class="text-right mono text-success">${fmtMoney(fin.revenue)}</td><td class="text-right mono text-danger">${fmtMoney(fin.expenses)}</td><td class="text-right mono"><strong>${fmtMoney(fin.netIncome)}</strong></td></tr>
              <tr><td>Saddex-bille (Qiyaas)</td><td class="text-right mono text-success">${fmtMoney(fin.revenue * 3)}</td><td class="text-right mono text-danger">${fmtMoney(fin.expenses * 3)}</td><td class="text-right mono"><strong>${fmtMoney(fin.netIncome * 3)}</strong></td></tr>
              <tr><td>Sannadle (Qiyaas)</td><td class="text-right mono text-success">${fmtMoney(fin.revenue * 12)}</td><td class="text-right mono text-danger">${fmtMoney(fin.expenses * 12)}</td><td class="text-right mono"><strong>${fmtMoney(fin.netIncome * 12)}</strong></td></tr>
            </tbody>
          </table></div>
        </div>`;
    }
  }

  function openQuickFinanceModal(kind, root) {
    const isRev = kind === "rev";
    const accs = db.coa.filter((a) => a.category === (isRev ? "Revenue" : "Expenses"));
    openModal(
      isRev ? "Diiwaangeli Dakhli Cusub" : "Diiwaangeli Kharash Cusub",
      `<form id="qf-form" class="form-stack">
        <div class="field-group"><label>Qaybta Xisaabta</label><select name="code">${accs.map((a) => `<option value="${a.code}">${esc(a.name)}</option>`).join("")}</select></div>
        <div class="field-group"><label>Qiimaha ($)</label><input type="number" step="0.01" min="0.01" name="amount" required /></div>
        <div class="field-group"><label>Sharaxaad</label><input type="text" name="description" required placeholder="Faahfaahin kooban..." /></div>
        <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi</button></div>
      </form>`,
      (mb) => mb.querySelector("#qf-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const amount = Number(fd.get("amount"));
        const code = fd.get("code");
        const desc = String(fd.get("description")).trim();
        db.journalEntries.unshift({
          id: uid("JE").toUpperCase(), date: todayStr(), ref: isRev ? "FIN-REV" : "FIN-EXP",
          description: desc,
          lines: isRev
            ? [{ code: "1001", debit: amount, credit: 0 }, { code, debit: 0, credit: amount }]
            : [{ code, debit: amount, credit: 0 }, { code: "1001", debit: 0, credit: amount }],
        });
        db.cashTx.unshift({
          id: uid("CSH").toUpperCase(), date: todayStr(), type: isRev ? "in" : "out",
          category: isRev ? "Dakhli Kale" : "Kharash", amount, description: desc, user: currentUser.username,
        });
        saveDB();
        closeModal();
        showToast(isRev ? "Dakhliga waa la diiwaangeliyay." : "Kharashka waa la diiwaangeliyay.", "success");
        renderFinance(root);
      })
    );
  }

  /* ---------------- MODULE: CASH MANAGEMENT ---------------- */
  function renderCash(root) {
    const fin = computeFinancialSummary();
    const today = todayStr();
    const todayIn = db.cashTx.filter((t) => t.date === today && t.type === "in").reduce((s, t) => s + Number(t.amount), 0);
    const todayOut = db.cashTx.filter((t) => t.date === today && t.type === "out").reduce((s, t) => s + Number(t.amount), 0);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Cash Management — Maamulka Lacagta Cash-ka</h1>
          <p>Sanduuqa lacagta, lacag soo gashay, lacag baxday, hadhaaga iyo warbixinta maalinlaha ah.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" id="cash-toggle-box">${db.cashBoxOpen ? "Xir Sanduuqa" : "Fur Sanduuqa"}</button>
          <button type="button" class="btn btn-danger" id="cash-out-btn">- Lacag Baxday</button>
          <button type="button" class="btn btn-primary" id="cash-in-btn">+ Lacag Soo Gashay</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Hadhaaga Lacagta (Cash Balance)</div><div class="kpi-value text-success">${fmtMoney(fin.cashBalance)}</div><div class="kpi-meta">Bilow: ${fmtMoney(db.openingFloat)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Wadarta Lacag Soo Gashay</div><div class="kpi-value">${fmtMoney(fin.cashIn)}</div><div class="kpi-meta">Maanta: ${fmtMoney(todayIn)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Wadarta Lacag Baxday</div><div class="kpi-value text-danger">${fmtMoney(fin.cashOut)}</div><div class="kpi-meta">Maanta: ${fmtMoney(todayOut)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Xaaladda Sanduuqa</div><div class="kpi-value ${db.cashBoxOpen ? "text-success" : "text-warning"}">${db.cashBoxOpen ? "Furan" : "Xiran"}</div><div class="kpi-meta">${today}</div></div>
      </div>

      <div class="surface">
        <div class="surface-header">
          <div><h2>Taariikhda Dhaqdhaqaaqa Lacagta</h2><p>Dhammaan lacagaha soo galay iyo kuwa baxay</p></div>
          <button type="button" class="btn btn-secondary btn-sm" id="cash-csv-btn">Soo Deji CSV</button>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Tixraac</th><th>Taariikh</th><th>Nooca</th><th>Qaybta</th><th>Sharaxaad</th><th>Isticmaale</th><th class="text-right">Qiime</th></tr></thead>
          <tbody>${db.cashTx.map((t) => `
            <tr>
              <td class="mono">${esc(t.id)}</td>
              <td class="mono">${esc(t.date)}</td>
              <td class="status-text ${t.type === "in" ? "status-active" : "status-danger"}">${t.type === "in" ? "Soo Gashay" : "Baxday"}</td>
              <td>${esc(t.category)}</td>
              <td>${esc(t.description)}</td>
              <td class="mono text-muted">${esc(t.user)}</td>
              <td class="text-right mono ${t.type === "in" ? "text-success" : "text-danger"}">${t.type === "in" ? "+" : "-"}${fmtMoney(t.amount)}</td>
            </tr>`).join("")}
          </tbody>
        </table></div>
      </div>
    `;

    root.querySelector("#cash-toggle-box").addEventListener("click", () => {
      db.cashBoxOpen = !db.cashBoxOpen;
      saveDB();
      showToast(db.cashBoxOpen ? "Sanduuqa lacagta waa la furay." : "Sanduuqa lacagta waa la xiray.", "success");
      renderCash(root);
    });
    root.querySelector("#cash-csv-btn").addEventListener("click", () => {
      downloadCSV("fitnation-cash-history.csv", ["ID", "Taariikh", "Nooc", "Qayb", "Sharaxaad", "Qiime"], db.cashTx.map((t) => [t.id, t.date, t.type, t.category, t.description, t.amount]));
    });
    const openCashModal = (type) => openModal(
      type === "in" ? "Diiwaangeli Lacag Soo Gashay" : "Diiwaangeli Lacag Baxday",
      `<form id="cash-form" class="form-stack">
        <div class="field-group"><label>Qaybta</label><input type="text" name="category" required value="${type === "in" ? "Membership" : "Kharash"}" /></div>
        <div class="field-group"><label>Qiimaha ($)</label><input type="number" step="0.01" min="0.01" name="amount" required /></div>
        <div class="field-group"><label>Sharaxaad</label><input type="text" name="description" required placeholder="Faahfaahin..." /></div>
        <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi</button></div>
      </form>`,
      (mb) => mb.querySelector("#cash-form").addEventListener("submit", (e) => {
        e.preventDefault();
        if (!db.cashBoxOpen) {
          showToast("Sanduuqu waa xiran yahay. Marka hore fur sanduuqa.", "error");
          return;
        }
        const fd = new FormData(e.target);
        const amount = Number(fd.get("amount"));
        if (type === "out" && amount > fin.cashBalance) {
          showToast("Lacag ku filan kuma jirto sanduuqa Cash-ka.", "error");
          return;
        }
        db.cashTx.unshift({
          id: uid("CSH").toUpperCase(), date: todayStr(), type,
          category: String(fd.get("category")).trim(), amount,
          description: String(fd.get("description")).trim(), user: currentUser.username,
        });
        saveDB();
        closeModal();
        showToast("Dhaqdhaqaaqa lacagta waa la diiwaangeliyay.", "success");
        renderCash(root);
      })
    );
    root.querySelector("#cash-in-btn").addEventListener("click", () => openCashModal("in"));
    root.querySelector("#cash-out-btn").addEventListener("click", () => openCashModal("out"));
  }

  /* ---------------- MODULE: HRM ---------------- */
  function renderHRM(root) {
    const isAccOnly = currentUser.role === "Accountant";
    const tab = isAccOnly ? "payroll" : (activeTab.hrm || "staff");

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>HRM — Maamulka Shaqaalaha</h1>
          <p>${isAccOnly ? "Xisaabiyaha: Qaybta Maamulka Mushaharka (Payroll)." : "Shaqaalaha, tababarayaasha, imaanshaha, mushaharka, fasaxyada iyo qiimeynta."}</p>
        </div>
        <div class="page-actions">
          ${isAccOnly ? "" : '<button type="button" class="btn btn-primary" id="hrm-add-staff">+ Diiwaangeli Shaqaale</button>'}
        </div>
      </div>

      <div class="tabs-bar">
        ${isAccOnly ? "" : `
          <button type="button" class="tab-btn ${tab === "staff" ? "active" : ""}" data-tab="staff">Shaqaalaha & Tababarayaasha</button>
          <button type="button" class="tab-btn ${tab === "attendance" ? "active" : ""}" data-tab="attendance">Imaanshaha Shaqaalaha</button>`}
        <button type="button" class="tab-btn ${tab === "payroll" ? "active" : ""}" data-tab="payroll">Maamulka Mushaharka (Payroll)</button>
        ${isAccOnly ? "" : `
          <button type="button" class="tab-btn ${tab === "leaves" ? "active" : ""}" data-tab="leaves">Fasaxyada Shaqaalaha</button>
          <button type="button" class="tab-btn ${tab === "evaluations" ? "active" : ""}" data-tab="evaluations">Qiimeynta Shaqaalaha</button>`}
      </div>
      <div id="hrm-tab-body"></div>
    `;

    root.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        activeTab.hrm = b.dataset.tab;
        renderHRM(root);
      })
    );
    const addStaffBtn = root.querySelector("#hrm-add-staff");
    if (addStaffBtn) {
      addStaffBtn.addEventListener("click", () => {
        openModal(
          "Diiwaangeli Shaqaale Cusub",
          `<form id="staff-form" class="form-stack">
            <div class="form-grid">
              <div class="field-group full"><label>Magaca Buuxa</label><input type="text" name="name" required /></div>
              <div class="field-group"><label>Xilka</label><input type="text" name="role" required placeholder="Tusaale: Tababare" /></div>
              <div class="field-group"><label>Qaybta</label><input type="text" name="department" required value="Tababarka" /></div>
              <div class="field-group"><label>Telefoon</label><input type="text" name="phone" required placeholder="061..." /></div>
              <div class="field-group"><label>Mushahar ($)</label><input type="number" step="1" min="0" name="salary" required value="500" /></div>
              <div class="field-group"><label>Takhasus</label><input type="text" name="specialty" placeholder="Tusaale: Cardio" /></div>
              <div class="field-group"><label>Ma tababare baa?</label><select name="isTrainer"><option value="1">Haa</option><option value="0">Maya</option></select></div>
            </div>
            <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi Shaqaalaha</button></div>
          </form>`,
          (mb) => mb.querySelector("#staff-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const id = `ST-0${db.staff.length + 1}`;
            const salary = Number(fd.get("salary")) || 0;
            const name = String(fd.get("name")).trim();
            db.staff.push({
              id, name, role: String(fd.get("role")).trim(), department: String(fd.get("department")).trim(),
              phone: String(fd.get("phone")).trim(), salary, status: "active", hireDate: todayStr(),
              specialty: String(fd.get("specialty")).trim(), rating: 4.5, isTrainer: fd.get("isTrainer") === "1",
            });
            db.payroll.push({
              id: uid("PR").toUpperCase(), staffId: id, staffName: name,
              month: todayStr().slice(0, 7), baseSalary: salary, bonus: 0, deduction: 0, netPay: salary, status: "La Sugayo", paidDate: "",
            });
            saveDB();
            closeModal();
            showToast("Shaqaalaha cusub waa la diiwaangeliyay.", "success");
            renderHRM(root);
          })
        );
      });
    }

    const body = root.querySelector("#hrm-tab-body");
    if (tab === "staff") {
      body.innerHTML = `<div class="surface"><div class="table-wrap"><table>
        <thead><tr><th>ID</th><th>Magac</th><th>Xil</th><th>Qayb</th><th>Telefoon</th><th class="text-right">Mushahar</th><th>Qiimeyn</th></tr></thead>
        <tbody>${db.staff.map((s) => `<tr><td class="mono">${esc(s.id)}</td><td><strong>${esc(s.name)}</strong><div class="text-muted" style="font-size:11.5px;">${esc(s.specialty || "")}</div></td><td>${esc(s.role)}</td><td>${esc(s.department)}</td><td class="mono">${esc(s.phone)}</td><td class="text-right mono">${fmtMoney(s.salary)}</td><td class="mono">${s.rating}/5</td></tr>`).join("")}</tbody>
      </table></div></div>`;
    } else if (tab === "attendance") {
      body.innerHTML = `<div class="surface">
        <div class="surface-header"><h3>Imaanshaha Shaqaalaha (${todayStr()})</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Shaqaale</th><th>Xil</th><th>Taariikh</th><th>Xaalad</th><th class="text-right">Diiwaangeli</th></tr></thead>
          <tbody>${db.staff.map((s) => {
            const rec = db.staffAttendance.find((a) => a.staffId === s.id && a.date === todayStr());
            return `<tr>
              <td><strong>${esc(s.name)}</strong></td><td>${esc(s.role)}</td><td class="mono">${todayStr()}</td>
              <td class="status-text ${rec ? (rec.status === "Jooga" ? "status-active" : (rec.status === "Daahay" ? "status-warning" : "status-danger")) : "text-muted"}">${rec ? `${esc(rec.status)} (${esc(rec.checkIn)})` : "Lama calaamadeyn"}</td>
              <td class="text-right"><div class="row-actions">
                <button type="button" class="btn btn-primary btn-sm" data-sa="${s.id}:Jooga">Jooga</button>
                <button type="button" class="btn btn-secondary btn-sm" data-sa="${s.id}:Daahay">Daahay</button>
                <button type="button" class="btn btn-danger btn-sm" data-sa="${s.id}:Maqan">Maqan</button>
              </div></td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>
      </div>`;
      body.querySelectorAll("[data-sa]").forEach((b) =>
        b.addEventListener("click", () => {
          const [staffId, status] = b.dataset.sa.split(":");
          const st = db.staff.find((x) => x.id === staffId);
          db.staffAttendance = db.staffAttendance.filter((a) => !(a.staffId === staffId && a.date === todayStr()));
          db.staffAttendance.unshift({ id: uid("SA").toUpperCase(), staffId, staffName: st.name, date: todayStr(), status, checkIn: nowTime() });
          saveDB();
          showToast(`Imaanshaha ${st.name}: ${status}.`, "success");
          renderHRM(root);
        })
      );
    } else if (tab === "payroll") {
      body.innerHTML = `<div class="surface">
        <div class="surface-header"><h3>Bixinta Mushaharka (Payroll)</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Shaqaale</th><th>Bil</th><th class="text-right">Saldhig</th><th class="text-right">Guno</th><th class="text-right">Jarid</th><th class="text-right">Saafi</th><th>Xaalad</th><th class="text-right">Ficil</th></tr></thead>
          <tbody>${db.payroll.map((p) => `<tr>
            <td><strong>${esc(p.staffName)}</strong></td><td class="mono">${esc(p.month)}</td>
            <td class="text-right mono">${fmtMoney(p.baseSalary)}</td><td class="text-right mono text-success">${fmtMoney(p.bonus)}</td>
            <td class="text-right mono text-danger">${fmtMoney(p.deduction)}</td><td class="text-right mono"><strong>${fmtMoney(p.netPay)}</strong></td>
            <td class="status-text ${p.status === "La Bixiyay" ? "status-active" : "status-warning"}">${esc(p.status)}</td>
            <td class="text-right">${p.status === "La Bixiyay" ? `<span class="mono text-muted">${esc(p.paidDate)}</span>` : `<button type="button" class="btn btn-primary btn-sm" data-pay-pr="${p.id}">Bixi Mushaharka</button>`}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>`;
      body.querySelectorAll("[data-pay-pr]").forEach((b) =>
        b.addEventListener("click", () => {
          const pr = db.payroll.find((x) => x.id === b.dataset.payPr);
          pr.status = "La Bixiyay";
          pr.paidDate = todayStr();
          db.cashTx.unshift({ id: uid("CSH").toUpperCase(), date: todayStr(), type: "out", category: "Mushahar", amount: pr.netPay, description: `Mushahar: ${pr.staffName}`, user: currentUser.username });
          db.journalEntries.unshift({ id: uid("JE").toUpperCase(), date: todayStr(), ref: pr.id, description: `Bixinta mushaharka ${pr.staffName}`, lines: [{ code: "5001", debit: pr.netPay, credit: 0 }, { code: "1001", debit: 0, credit: pr.netPay }] });
          saveDB();
          showToast(`Mushaharka ${pr.staffName} waa la bixiyay.`, "success");
          renderHRM(root);
        })
      );
    } else if (tab === "leaves") {
      body.innerHTML = `<div class="surface">
        <div class="surface-header"><h3>Codsiyada Fasaxyada</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Shaqaale</th><th>Nooc</th><th>Bilow</th><th>Maalmo</th><th>Sabab</th><th>Xaalad</th><th class="text-right">Ficil</th></tr></thead>
          <tbody>${db.leaves.map((lv) => `<tr>
            <td><strong>${esc(lv.staffName)}</strong></td><td>${esc(lv.type)}</td><td class="mono">${esc(lv.startDate)}</td><td class="mono">${lv.days}</td><td>${esc(lv.reason)}</td>
            <td class="status-text ${lv.status === "La Oggolaaday" ? "status-active" : (lv.status === "La Diiday" ? "status-danger" : "status-warning")}">${esc(lv.status)}</td>
            <td class="text-right">${lv.status === "La Sugayo" ? `<div class="row-actions"><button type="button" class="btn btn-primary btn-sm" data-lv-ok="${lv.id}">Oggolow</button><button type="button" class="btn btn-danger btn-sm" data-lv-no="${lv.id}">Diid</button></div>` : "-"}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>`;
      body.querySelectorAll("[data-lv-ok]").forEach((b) => b.addEventListener("click", () => {
        db.leaves.find((x) => x.id === b.dataset.lvOk).status = "La Oggolaaday"; saveDB(); renderHRM(root);
      }));
      body.querySelectorAll("[data-lv-no]").forEach((b) => b.addEventListener("click", () => {
        db.leaves.find((x) => x.id === b.dataset.lvNo).status = "La Diiday"; saveDB(); renderHRM(root);
      }));
    } else {
      body.innerHTML = `<div class="surface">
        <div class="surface-header"><h3>Qiimeynta Shaqaalaha</h3><button type="button" class="btn btn-secondary btn-sm" id="add-ev-btn">+ Qiimeyn Cusub</button></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Shaqaale</th><th>Taariikh</th><th>Dhibco</th><th>Faallo</th></tr></thead>
          <tbody>${db.evaluations.map((ev) => `<tr><td><strong>${esc(ev.staffName)}</strong></td><td class="mono">${esc(ev.date)}</td><td class="mono text-success">${ev.score}/5</td><td>${esc(ev.notes)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>`;
      body.querySelector("#add-ev-btn").addEventListener("click", () => {
        openModal(
          "Qiimeyn Shaqaale Cusub",
          `<form id="ev-form" class="form-stack">
            <div class="field-group"><label>Shaqaale</label><select name="staffId">${db.staff.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
            <div class="field-group"><label>Dhibcaha (1 ilaa 5)</label><input type="number" name="score" min="1" max="5" value="5" required /></div>
            <div class="field-group"><label>Faallo</label><textarea name="notes" required></textarea></div>
            <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi</button></div>
          </form>`,
          (mb) => mb.querySelector("#ev-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const st = db.staff.find((x) => x.id === fd.get("staffId"));
            db.evaluations.unshift({ id: uid("EV").toUpperCase(), staffId: st.id, staffName: st.name, date: todayStr(), score: Number(fd.get("score")), notes: String(fd.get("notes")).trim() });
            saveDB(); closeModal(); showToast("Qiimeynta waa la kaydiyay.", "success"); renderHRM(root);
          })
        );
      });
    }
  }

  /* ---------------- MODULE: MARKETING ---------------- */
  function renderMarketing(root) {
    const totalLeads = db.campaigns.reduce((s, c) => s + Number(c.leads), 0);
    const totalConv = db.campaigns.reduce((s, c) => s + Number(c.conversions), 0);
    const convRate = totalLeads ? Math.round((totalConv / totalLeads) * 100) : 0;

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Marketing — Suuqgeynta</h1>
          <p>Ololayaasha xayeysiiska, dalacsiinta & qiimo-dhimista, dalabyada Membership-ka iyo xiriirka macaamiisha.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" id="mkt-add-promo">+ Qiimo-dhimis Cusub</button>
          <button type="button" class="btn btn-primary" id="mkt-add-lead">+ Macmiil Cusub (Lead)</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Ololayaasha Socda</div><div class="kpi-value">${db.campaigns.filter((c) => c.status === "Socda").length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Macaamiisha Cusub (Leads)</div><div class="kpi-value">${totalLeads}</div></div>
        <div class="kpi-card"><div class="kpi-label">Xubnaha Ku Biiray</div><div class="kpi-value text-success">${totalConv}</div></div>
        <div class="kpi-card"><div class="kpi-label">Heerka Isbeddelka</div><div class="kpi-value">${convRate}%</div></div>
      </div>

      <div class="grid-2">
        <div class="surface">
          <div class="surface-header"><h2>Ololayaasha Xayeysiiska</h2></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Olole</th><th>Kanaal</th><th class="text-right">Miisaaniyad</th><th class="text-right">Natiijo</th><th>Xaalad</th></tr></thead>
            <tbody>${db.campaigns.map((c) => `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.channel)}</td><td class="text-right mono">${fmtMoney(c.spent)} / ${fmtMoney(c.budget)}</td><td class="text-right mono">${c.conversions}/${c.leads}</td><td class="status-text ${c.status === "Socda" ? "status-active" : "text-muted"}">${esc(c.status)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
        <div class="surface">
          <div class="surface-header"><h2>Dalacsiin & Qiimo-dhimis</h2></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Koodh</th><th>Dalab</th><th class="text-right">Dhimis</th><th class="text-right">Isticmaal</th><th>Xaalad</th></tr></thead>
            <tbody>${db.promos.map((p) => `<tr><td class="mono"><strong>${esc(p.code)}</strong></td><td>${esc(p.offer)}</td><td class="text-right mono text-success">${p.discount}%</td><td class="text-right mono">${p.used}</td><td class="status-text ${p.status === "Firfircoon" ? "status-active" : "status-danger"}">${esc(p.status)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
      </div>

      <div class="surface">
        <div class="surface-header"><h2>Xiriirka Macaamiisha (Leads CRM)</h2></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Magac</th><th>Telefoon</th><th>Xiise</th><th>Il</th><th>Heer</th><th class="text-right">Ficil</th></tr></thead>
          <tbody>${db.leads.map((ld) => `<tr>
            <td><strong>${esc(ld.name)}</strong></td><td class="mono">${esc(ld.phone)}</td><td>${esc(ld.interest)}</td><td>${esc(ld.source)}</td>
            <td class="status-text ${ld.stage === "Ku Biiray" ? "status-active" : "status-info"}">${esc(ld.stage)}</td>
            <td class="text-right">${ld.stage === "Ku Biiray" ? "La diiwaangeliyay" : `<button type="button" class="btn btn-primary btn-sm" data-convert-lead="${ld.id}">U Beddel Xubin</button>`}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>
    `;

    root.querySelector("#mkt-add-promo").addEventListener("click", () => {
      openModal(
        "Ku Dar Koodh Qiimo-dhimis",
        `<form id="promo-form" class="form-stack">
          <div class="field-group"><label>Koodhka</label><input type="text" name="code" required placeholder="Tusaale: RAMADAN25" /></div>
          <div class="field-group"><label>Faahfaahinta Dalabka</label><input type="text" name="offer" required placeholder="25% qiimo-dhimis" /></div>
          <div class="form-grid">
            <div class="field-group"><label>Dhimis (%)</label><input type="number" name="discount" min="1" max="90" value="15" required /></div>
            <div class="field-group"><label>Dhammaadka</label><input type="date" name="expiry" value="${addDays(todayStr(), 30)}" required /></div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi</button></div>
        </form>`,
        (mb) => mb.querySelector("#promo-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          db.promos.unshift({ id: uid("PRM").toUpperCase(), code: String(fd.get("code")).trim().toUpperCase(), offer: String(fd.get("offer")).trim(), discount: Number(fd.get("discount")), expiry: fd.get("expiry"), used: 0, status: "Firfircoon" });
          saveDB(); closeModal(); showToast("Koodhka qiimo-dhimista waa la abuuray.", "success"); renderMarketing(root);
        })
      );
    });
    root.querySelector("#mkt-add-lead").addEventListener("click", () => {
      openModal(
        "Diiwaangeli Macmiil Cusub (Lead)",
        `<form id="lead-form" class="form-stack">
          <div class="field-group"><label>Magac</label><input type="text" name="name" required /></div>
          <div class="field-group"><label>Telefoon</label><input type="text" name="phone" required /></div>
          <div class="form-grid">
            <div class="field-group"><label>Qorshaha uu xiiseeyo</label><select name="interest"><option>Bille</option><option>Saddex-bille</option><option>Sannadle</option></select></div>
            <div class="field-group"><label>Isha</label><select name="source"><option>Instagram</option><option>TikTok</option><option>Facebook</option><option>Saaxiib</option></select></div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Kaydi</button></div>
        </form>`,
        (mb) => mb.querySelector("#lead-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          db.leads.unshift({ id: uid("LD").toUpperCase(), name: String(fd.get("name")).trim(), phone: String(fd.get("phone")).trim(), interest: fd.get("interest"), source: fd.get("source"), stage: "Cusub", date: todayStr() });
          saveDB(); closeModal(); showToast("Macmiilka cusub waa la diiwaangeliyay.", "success"); renderMarketing(root);
        })
      );
    });
    root.querySelectorAll("[data-convert-lead]").forEach((b) =>
      b.addEventListener("click", () => {
        const ld = db.leads.find((x) => x.id === b.dataset.convertLead);
        ld.stage = "Ku Biiray";
        const planId = ld.interest === "Sannadle" ? "yearly" : (ld.interest === "Saddex-bille" ? "quarterly" : "monthly");
        const id = `FN-${1001 + db.members.length + Math.floor(Math.random() * 50)}`;
        db.members.unshift({
          id, name: ld.name, phone: ld.phone, email: `${ld.name.toLowerCase().replace(/\s+/g, ".")}@fitnation.so`,
          gender: "Lab", planId, startDate: todayStr(), expiryDate: addDays(todayStr(), PLANS[planId].days),
          trainerId: "ST-01", qrCode: `FITNATION-${id}`,
        });
        saveDB();
        showToast(`${ld.name} hadda waa xubin cusub (${id})!`, "success");
        renderMarketing(root);
      })
    );
  }

  /* ---------------- MODULE: SUPPLY CHAIN ---------------- */
  function renderSupply(root) {
    const tab = activeTab.supply || "inventory";
    const lowItems = db.inventory.filter((i) => i.qty <= i.minQty);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Supply Chain — Maamulka Sahayda</h1>
          <p>Bakhaarka, qalabka Gym-ka, alaab-qeybiyeyaasha, dalabaadka alaabta iyo digniinta alaabta gabaabsiga ah.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="sup-add-po">+ Dalab Alaab (PO)</button>
        </div>
      </div>

      <div class="media-banner">
        <img src="${IMG.equipment}" alt="Qalabka FitNation Gym" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
        <div class="media-banner-scrim"></div>
        <div class="media-banner-text">
          <h2>Qalabka & Bakhaarka FitNation</h2>
          <p>La socodka qalabka culus, dayactirka iyo kaydka alaabta iibka.</p>
        </div>
      </div>

      ${lowItems.length > 0 ? `<div class="form-alert warning">Digniin Alaab Gabaabsi ah: <strong>${lowItems.map((x) => esc(x.name)).join(", ")}</strong> waxay marayaan heerkii ugu hooseeyay.</div>` : ""}

      <div class="tabs-bar">
        <button type="button" class="tab-btn ${tab === "inventory" ? "active" : ""}" data-tab="inventory">Bakhaarka & Alaabta</button>
        <button type="button" class="tab-btn ${tab === "equipment" ? "active" : ""}" data-tab="equipment">Qalabka Gym-ka</button>
        <button type="button" class="tab-btn ${tab === "suppliers" ? "active" : ""}" data-tab="suppliers">Alaab-qeybiyeyaasha</button>
        <button type="button" class="tab-btn ${tab === "pos" ? "active" : ""}" data-tab="pos">Dalabaadka & Dhaqdhaqaaqa</button>
      </div>
      <div id="sup-tab-body"></div>
    `;

    root.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
      activeTab.supply = b.dataset.tab; renderSupply(root);
    }));
    root.querySelector("#sup-add-po").addEventListener("click", () => {
      openModal(
        "Samee Dalab Alaab (Purchase Order)",
        `<form id="po-form" class="form-stack">
          <div class="field-group"><label>Alaab-qeybiye</label><select name="supplierId">${db.suppliers.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
          <div class="field-group"><label>Magaca Alaabta</label><select name="itemName">${db.inventory.map((i) => `<option value="${esc(i.name)}">${esc(i.name)}</option>`).join("")}</select></div>
          <div class="form-grid">
            <div class="field-group"><label>Tirada</label><input type="number" name="qty" min="1" value="10" required /></div>
            <div class="field-group"><label>Qiimaha Guud ($)</label><input type="number" step="0.01" name="total" min="1" value="100" required /></div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Gudbi Dalabka</button></div>
        </form>`,
        (mb) => mb.querySelector("#po-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const sup = db.suppliers.find((s) => s.id === fd.get("supplierId"));
          db.purchaseOrders.unshift({
            id: uid("PO").toUpperCase(), supplierId: sup.id, supplierName: sup.name,
            item: fd.get("itemName"), qty: Number(fd.get("qty")), total: Number(fd.get("total")),
            date: todayStr(), status: "La Sugayo",
          });
          saveDB(); closeModal(); showToast("Dalabka alaabta waa la diiwaangeliyay.", "success"); renderSupply(root);
        })
      );
    });

    const body = root.querySelector("#sup-tab-body");
    if (tab === "inventory") {
      body.innerHTML = `<div class="surface"><div class="table-wrap"><table>
        <thead><tr><th>Alaab</th><th>Qaybta</th><th class="text-right">Tirada</th><th class="text-right">Xadka Hoose</th><th class="text-right">Qiime/Xabbo</th><th>Xaalad</th><th class="text-right">Stock</th></tr></thead>
        <tbody>${db.inventory.map((i) => {
          const low = i.qty <= i.minQty;
          return `<tr><td><strong>${esc(i.name)}</strong></td><td>${esc(i.category)}</td><td class="text-right mono">${i.qty}</td><td class="text-right mono text-muted">${i.minQty}</td><td class="text-right mono">${fmtMoney(i.unitCost)}</td><td class="status-text ${low ? "status-warning" : "status-active"}">${low ? "Gabaabsi" : "Ku Filan"}</td>
          <td class="text-right"><div class="row-actions"><button type="button" class="btn btn-primary btn-sm" data-stk="${i.id}:in">+1</button><button type="button" class="btn btn-secondary btn-sm" data-stk="${i.id}:out">-1</button></div></td></tr>`;
        }).join("")}</tbody>
      </table></div></div>`;
      body.querySelectorAll("[data-stk]").forEach((b) => b.addEventListener("click", () => {
        const [id, dir] = b.dataset.stk.split(":");
        const it = db.inventory.find((x) => x.id === id);
        if (dir === "in") it.qty += 1;
        else if (it.qty > 0) it.qty -= 1;
        db.stockMovements.unshift({ id: uid("SM").toUpperCase(), itemName: it.name, type: dir, qty: 1, date: todayStr(), note: "Beddel gacanta ah" });
        saveDB(); renderSupply(root);
      }));
    } else if (tab === "equipment") {
      body.innerHTML = `<div class="surface"><div class="table-wrap"><table>
        <thead><tr><th>Qalab</th><th>Qayb</th><th class="text-right">Tiro</th><th>Dayactirkii Ugu Dambeeyay</th><th>Xaalad</th></tr></thead>
        <tbody>${db.equipment.map((eq) => `<tr><td><strong>${esc(eq.name)}</strong></td><td>${esc(eq.category)}</td><td class="text-right mono">${eq.qty}</td><td class="mono">${esc(eq.lastService)}</td><td class="status-text ${eq.condition === "Wanaagsan" ? "status-active" : "status-warning"}">${esc(eq.condition)}</td></tr>`).join("")}</tbody>
      </table></div></div>`;
    } else if (tab === "suppliers") {
      body.innerHTML = `<div class="grid-2">
        <div class="surface"><div class="surface-header"><h3>Shirkadaha Alaabta Keena</h3></div>
          <div class="table-wrap"><table><thead><tr><th>Shirkad</th><th>Telefoon</th><th>Qayb</th><th class="text-right">Deyn</th></tr></thead>
          <tbody>${db.suppliers.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td class="mono">${esc(s.phone)}</td><td>${esc(s.category)}</td><td class="text-right mono text-warning">${fmtMoney(s.balanceDue)}</td></tr>`).join("")}</tbody></table></div>
        </div>
        <div class="surface"><div class="surface-header"><h3>Diiwaanka Lacagaha Alaab-qeybiyeyaasha</h3></div>
          <div class="table-wrap"><table><thead><tr><th>Shirkad</th><th>Taariikh</th><th>Habka</th><th class="text-right">Qiime</th></tr></thead>
          <tbody>${db.supplierPayments.map((sp) => `<tr><td>${esc(sp.supplierName)}</td><td class="mono">${esc(sp.date)}</td><td>${esc(sp.method)}</td><td class="text-right mono text-success">${fmtMoney(sp.amount)}</td></tr>`).join("")}</tbody></table></div>
        </div>
      </div>`;
    } else {
      body.innerHTML = `<div class="grid-2">
        <div class="surface"><div class="surface-header"><h3>Dalabaadka Alaabta (PO)</h3></div>
          <div class="table-wrap"><table><thead><tr><th>ID</th><th>Alaab</th><th class="text-right">Tiro</th><th>Xaalad</th><th class="text-right">Ficil</th></tr></thead>
          <tbody>${db.purchaseOrders.map((po) => `<tr><td class="mono">${esc(po.id)}</td><td>${esc(po.item)}</td><td class="text-right mono">${po.qty}</td><td class="status-text ${po.status === "La Helay" ? "status-active" : "status-warning"}">${esc(po.status)}</td>
          <td class="text-right">${po.status === "La Helay" ? "-" : `<button type="button" class="btn btn-primary btn-sm" data-recv-po="${po.id}">La Helay</button>`}</td></tr>`).join("")}</tbody></table></div>
        </div>
        <div class="surface"><div class="surface-header"><h3>Alaab Soo Gashay & Baxday</h3></div>
          <div class="table-wrap"><table><thead><tr><th>Alaab</th><th>Nooc</th><th class="text-right">Tiro</th><th>Taariikh</th></tr></thead>
          <tbody>${db.stockMovements.slice(0, 8).map((m) => `<tr><td>${esc(m.itemName)}</td><td class="status-text ${m.type === "in" ? "status-active" : "status-danger"}">${m.type === "in" ? "Soo Gashay" : "Baxday"}</td><td class="text-right mono">${m.qty}</td><td class="mono">${esc(m.date)}</td></tr>`).join("")}</tbody></table></div>
        </div>
      </div>`;
      body.querySelectorAll("[data-recv-po]").forEach((b) => b.addEventListener("click", () => {
        const po = db.purchaseOrders.find((x) => x.id === b.dataset.recvPo);
        po.status = "La Helay";
        const inv = db.inventory.find((i) => i.name === po.item);
        if (inv) inv.qty += po.qty;
        db.stockMovements.unshift({ id: uid("SM").toUpperCase(), itemName: po.item, type: "in", qty: po.qty, date: todayStr(), note: `Dalab ${po.id}` });
        saveDB(); showToast(`Dalabka ${po.id} bakhaarka ayaa lagu daray.`, "success"); renderSupply(root);
      }));
    }
  }

  /* ---------------- MODULE: DEMO CHATBOT (OFFLINE) ---------------- */
  function generateDemoBotReply(question) {
    const q = question.toLowerCase();
    const fin = computeFinancialSummary();
    const activeMembers = db.members.filter((m) => getMemberStatus(m).key !== "expired").length;
    const trainers = db.staff.filter((s) => s.isTrainer).map((t) => t.name).join(", ");

    if (q.includes("membership") || q.includes("qiime") || q.includes("bille") || q.includes("sannad") || q.includes("diiwaan")) {
      return `Qorshayaasha FitNation Gym:\n• Bille: ${fmtMoney(PLANS.monthly.price)} (30 maalmood)\n• Saddex-bille: ${fmtMoney(PLANS.quarterly.price)} (90 maalmood)\n• Sannadle: ${fmtMoney(PLANS.yearly.price)} (365 maalmood)\nWaxaad xubin cusub ka diiwaangelin kartaa qaybta "Maamulka Xubnaha".`;
    }
    if (q.includes("jimicsi") || q.includes("tababar") || q.includes("trainer") || q.includes("jadwal")) {
      return `Waxaan haynaa ${db.workoutPlans.length} qorshe jimicsi iyo tababarayaasha: ${trainers}. Fur qaybta "Maamulka Jimicsiyada" si aad u aragto jadwalka toddobaadlaha iyo tababarka gaarka ah.`;
    }
    if (q.includes("cunto") || q.includes("protein") || q.includes("delivery") || q.includes("cabitaan") || q.includes("caafimaad")) {
      return `Qaybta "Cuntooyinka & Delivery" waxaad ka helaysaa ${db.products.length} badeeco oo caafimaad leh: Bowl Digaag & Quinoa ($8.50), Whey Protein Isolate ($48.00), Casiirka Cagaaran ($4.50) iyo miro cusub. Ku dar gaadhiga oo dalbo!`;
    }
    if (q.includes("qr") || q.includes("imaansho") || q.includes("scan")) {
      return `Xubin kasta waxay leedahay QR Code u gaar ah. Tag "QR Code Imaanshaha" si aad u scan-gareyso, xogta xubinta loo hubiyo, imaanshahana si toos ah loo diiwaangeliyo (laba jeer maalin gudaheed ma oggola).`;
    }
    if (q.includes("xisaab") || q.includes("coa") || q.includes("cash") || q.includes("lacag") || q.includes("dakhli")) {
      return `Warbixinta hadda (Demo Data):\n• Xubnaha firfircoon: ${activeMembers}\n• Dakhliga: ${fmtMoney(fin.revenue)}\n• Kharashaadka: ${fmtMoney(fin.expenses)}\n• Lacagta Cash-ka ah: ${fmtMoney(fin.cashBalance)}`;
    }
    if (q.includes("user") || q.includes("password") || q.includes("admin") || q.includes("fasax")) {
      return `Maamulaha Guud (Admin) oo keliya ayaa maamuli kara users-ka. Password-ka bilowga ah ee users-ka cusub waa 4774, halka Other Users uu yahay 123.`;
    }
    return `Kani waa Kaaliyaha Demo-ga ee FitNation Gym (Offline — kuma xirna AI API dhab ah). Waxaad i weydiin kartaa: "Qiimaha membership-ka", "Tababarayaasha & jimicsiyada", "Cuntooyinka caafimaadka leh", "Sida QR Code u shaqeeyo", ama "Warbixinta lacagta".`;
  }

  function renderChatMessagesInto(container) {
    container.innerHTML = db.chatHistory
      .map((m) => `<div class="chat-bubble ${m.sender}">${esc(m.text)}</div>`)
      .join("");
    container.scrollTop = container.scrollHeight;
  }

  function sendChatMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    db.chatHistory.push({ sender: "user", time: nowTime(), text: clean });
    db.chatHistory.push({ sender: "bot", time: nowTime(), text: generateDemoBotReply(clean) });
    saveDB();
    const floatBox = document.getElementById("floating-chat-messages");
    if (floatBox) renderChatMessagesInto(floatBox);
    const pageBox = document.getElementById("page-chat-messages");
    if (pageBox) renderChatMessagesInto(pageBox);
  }

  function renderChatbotPage(root) {
    const prompts = [
      "Waa maxay qiimaha Membership-yada?",
      "Ii sheeg warbixinta lacagta & xubnaha hadda",
      "Maxaa cuntooyin caafimaad leh & protein ah yaalla?",
      "Sidee u shaqeeyaa QR Code-ka imaanshaha?",
      "Yaa ah tababarayaasha FitNation Gym?",
    ];
    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Kaaliyaha FitNation (Demo)</h1>
          <p>Fiiro: Kani waa Chatbot tijaabo ah (offline) — kuma xirna AI API dhab ah, wuxuu ka jawaabayaa xogta localStorage.</p>
        </div>
      </div>

      <div class="chat-layout">
        <div class="chat-window">
          <div class="chat-widget-header">
            <div><div class="chat-widget-title">Wada-hadalka Kaaliyaha</div><div class="chat-widget-sub">Demo Offline · Xogta Gym-ka ee Hadda</div></div>
          </div>
          <div id="page-chat-messages" class="chat-messages"></div>
          <form id="page-chat-form" class="chat-input-bar">
            <input type="text" id="page-chat-input" placeholder="Qor su'aashaada Af-Soomaali..." autocomplete="off" />
            <button type="submit" class="btn btn-primary btn-sm">Dir</button>
          </form>
        </div>
        <div class="surface">
          <h3 style="margin-bottom:10px;">Su'aalo Degdeg ah</h3>
          <div class="prompt-chip-list">
            ${prompts.map((p) => `<button type="button" class="prompt-chip" data-ask="${esc(p)}">${esc(p)}</button>`).join("")}
          </div>
        </div>
      </div>
    `;
    renderChatMessagesInto(root.querySelector("#page-chat-messages"));
    root.querySelector("#page-chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = root.querySelector("#page-chat-input");
      sendChatMessage(inp.value);
      inp.value = "";
    });
    root.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", () => sendChatMessage(b.dataset.ask)));
  }

  /* ---------------- MODULE: USER MANAGEMENT (ADMIN ONLY) ---------------- */
  function renderUsers(root) {
    if (currentUser.role !== "Admin") {
      root.innerHTML = renderAccessDenied();
      showToast(ACCESS_DENIED_MSG, "error");
      return;
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1>Maamulka Isticmaalayaasha (User Management)</h1>
          <p>Admin-ku wuxuu abuuri karaa users aan xad lahayn, beddeli karaa xilalka, oggolaanshaha & password-yada. Password-yada lama muujiyo Dashboard-ka.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="user-add-btn">+ Samee User Cusub</button>
        </div>
      </div>

      <div class="surface">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Magaca Buuxa</th><th>Username</th><th>Xilka</th><th>Qaybaha U Furan</th><th>Xaaladda</th><th class="text-right">Ficillo</th></tr>
            </thead>
            <tbody>
              ${db.users.map((u) => `
                <tr>
                  <td><strong>${esc(u.fullName)}</strong></td>
                  <td class="mono">${esc(u.username)}</td>
                  <td>${esc(ROLE_LABELS_SO[u.role] || u.role)}</td>
                  <td class="text-muted">${u.role === "Admin" ? "Dhammaan qaybaha" : `${(u.permissions || []).length} qaybood`}</td>
                  <td class="status-text ${u.status === "active" ? "status-active" : "status-danger"}">${u.status === "active" ? "Furan" : "Xiran"}</td>
                  <td class="text-right"><div class="row-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-u-edit="${u.id}">Wax ka beddel</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-u-pass="${u.id}">Password</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-u-toggle="${u.id}">${u.status === "active" ? "Xir" : "Fur"}</button>
                    ${u.id === currentUser.id ? "" : `<button type="button" class="btn btn-danger btn-sm" data-u-del="${u.id}">Tirtir</button>`}
                  </div></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.querySelector("#user-add-btn").addEventListener("click", () => openUserModal(null, root));
    root.querySelectorAll("[data-u-edit]").forEach((b) => b.addEventListener("click", () => openUserModal(db.users.find((u) => u.id === b.dataset.uEdit), root)));
    root.querySelectorAll("[data-u-pass]").forEach((b) => b.addEventListener("click", () => {
      const u = db.users.find((x) => x.id === b.dataset.uPass);
      openModal(
        `Beddel Password — ${u.fullName}`,
        `<form id="upass-form" class="form-stack">
          <div class="field-group"><label>Password-ka Cusub</label><input type="password" name="newPassword" required minlength="3" placeholder="Gali password cusub" /></div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Cusboonaysii Password-ka</button></div>
        </form>`,
        (mb) => mb.querySelector("#upass-form").addEventListener("submit", (e) => {
          e.preventDefault();
          u.password = String(new FormData(e.target).get("newPassword"));
          saveDB(); closeModal(); showToast(`Password-ka ${u.username} waa la beddelay.`, "success");
        })
      );
    }));
    root.querySelectorAll("[data-u-toggle]").forEach((b) => b.addEventListener("click", () => {
      const u = db.users.find((x) => x.id === b.dataset.uToggle);
      if (u.id === currentUser.id) { showToast("Ma xiri kartid account-kaaga hadda furan.", "error"); return; }
      u.status = u.status === "active" ? "locked" : "active";
      saveDB(); showToast(`Account-ka ${u.username} waa la ${u.status === "active" ? "dib u furay" : "xiray"}.`, "success"); renderUsers(root);
    }));
    root.querySelectorAll("[data-u-del]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.uDel;
      db.users = db.users.filter((u) => u.id !== id);
      saveDB(); showToast("Isticmaalaha waa la tirtiray.", "success"); renderUsers(root);
    }));
  }

  function openUserModal(user, root) {
    const isEdit = Boolean(user);
    const currentPerms = user ? (user.permissions || []) : ROLE_DEFAULT_PERMISSIONS.Manager.slice();
    openModal(
      isEdit ? `Wax ka Beddel — ${user.username}` : "Samee Isticmaale Cusub",
      `<form id="user-form" class="form-stack">
        <div class="form-grid">
          <div class="field-group full"><label>Magaca Buuxa</label><input type="text" name="fullName" required value="${esc(user ? user.fullName : "")}" /></div>
          <div class="field-group"><label>Username</label><input type="text" name="username" required value="${esc(user ? user.username : "")}" ${isEdit ? "readonly" : ""} /></div>
          <div class="field-group"><label>Xilka (Role)</label><select name="role" id="user-role-select">${ROLES.map((r) => `<option value="${r}" ${user && user.role === r ? "selected" : ""}>${ROLE_LABELS_SO[r]}</option>`).join("")}</select></div>
        </div>
        ${isEdit ? "" : `<div class="form-alert success" id="default-pw-note">Password-ka bilowga ah ee tooska ah: <strong>4774</strong> (Other Users: <strong>123</strong>).</div>`}
        <div class="field-group">
          <label>Oggolaanshaha Qaybaha (Permissions)</label>
          <div class="checkbox-grid" id="user-perms-grid">
            ${MODULES.map((m) => `<label class="checkbox-item"><input type="checkbox" name="perm" value="${m.id}" ${currentPerms.includes(m.id) ? "checked" : ""} /><span>${esc(m.label)}</span></label>`).join("")}
          </div>
        </div>
        <div class="form-actions"><button type="submit" class="btn btn-primary">${isEdit ? "Kaydi" : "Samee User"}</button></div>
      </form>`,
      (mb) => {
        const roleSel = mb.querySelector("#user-role-select");
        roleSel.addEventListener("change", () => {
          const def = ROLE_DEFAULT_PERMISSIONS[roleSel.value] || [];
          mb.querySelectorAll('input[name="perm"]').forEach((cb) => { cb.checked = def.includes(cb.value); });
        });
        mb.querySelector("#user-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const role = fd.get("role");
          const perms = fd.getAll("perm");
          const fullName = String(fd.get("fullName")).trim();
          if (isEdit) {
            user.fullName = fullName;
            user.role = role;
            user.permissions = role === "Admin" ? MODULES.map((m) => m.id) : perms;
            showToast("Xogta isticmaalaha waa la cusboonaysiiyay.", "success");
          } else {
            const username = String(fd.get("username")).trim().toLowerCase();
            if (db.users.some((x) => x.username.toLowerCase() === username)) {
              showToast("Username-kan mar hore ayaa la isticmaalay.", "error"); return;
            }
            const defaultPassword = role === "Other Users" ? "123" : "4774";
            db.users.push({
              id: uid("u"), username, password: defaultPassword, fullName, role, status: "active",
              permissions: role === "Admin" ? MODULES.map((m) => m.id) : perms, createdAt: todayStr(),
            });
            showToast(`User cusub (${username}) waa la abuuray. Password bilow: ${defaultPassword}.`, "success");
          }
          saveDB(); closeModal(); renderUsers(root);
        });
      }
    );
  }

  /* ---------------- GLOBAL BOOT & EVENT LISTENERS ---------------- */
  function init() {
    // Login form
    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("login-username").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;
      const errBox = document.getElementById("login-error");
      const user = db.users.find((u) => u.username.toLowerCase() === username && u.password === password);
      if (!user) {
        errBox.textContent = "Username ama Password khaldan. Fadlan mar kale isku day.";
        errBox.classList.remove("hidden");
        return;
      }
      if (user.status !== "active") {
        errBox.textContent = "Account-kan waa xiran yahay. Fadlan la xiriir Maamulaha Guud (Admin).";
        errBox.classList.remove("hidden");
        return;
      }
      errBox.classList.add("hidden");
      currentUser = user;
      localStorage.setItem(SESSION_KEY, user.id);
      currentRoute = "dashboard";
      showAppShell();
      showToast(`Ku soo dhawoow, ${user.fullName}!`, "success");
    });

    document.getElementById("toggle-login-password").addEventListener("click", (e) => {
      const inp = document.getElementById("login-password");
      const showing = inp.type === "text";
      inp.type = showing ? "password" : "text";
      e.target.textContent = showing ? "Muuji" : "Qari";
    });

    const handleLogout = () => {
      stopCamera();
      currentUser = null;
      localStorage.removeItem(SESSION_KEY);
      document.getElementById("login-password").value = "";
      showLoginScreen();
      showToast("Waad ka baxday nidaamka.", "success");
    };
    document.getElementById("sidebar-logout-btn").addEventListener("click", handleLogout);
    document.getElementById("topbar-logout-btn").addEventListener("click", handleLogout);

    // Mobile sidebar
    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebar-backdrop").classList.add("open");
    });
    document.getElementById("sidebar-close-btn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

    // Modal & Cart
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("modal-overlay").addEventListener("click", (e) => {
      if (e.target.id === "modal-overlay") closeModal();
    });
    document.getElementById("topbar-cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("cart-close-btn").addEventListener("click", closeCartDrawer);
    document.getElementById("cart-overlay").addEventListener("click", (e) => {
      if (e.target.id === "cart-overlay") closeCartDrawer();
    });

    // Floating Chatbot Widget
    const floatPanel = document.getElementById("floating-chat-panel");
    document.getElementById("floating-chat-btn").addEventListener("click", () => {
      floatPanel.classList.toggle("hidden");
      if (!floatPanel.classList.contains("hidden")) {
        renderChatMessagesInto(document.getElementById("floating-chat-messages"));
      }
    });
    document.getElementById("floating-chat-close").addEventListener("click", () => floatPanel.classList.add("hidden"));
    document.getElementById("floating-chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("floating-chat-input");
      sendChatMessage(inp.value);
      inp.value = "";
    });

    if (currentUser) showAppShell();
    else showLoginScreen();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
