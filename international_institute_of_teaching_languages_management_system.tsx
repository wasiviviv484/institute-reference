import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Layers,
  QrCode,
  CreditCard,
  Calendar,
  BarChart3,
  Settings,
  Search,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Printer,
  Download,
  RefreshCw,
  Trash2,
  Edit3,
  Eye,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Globe,
  Phone,
  Mail,
  MapPin,
  FileText,
  UserPlus,
  DollarSign,
  ScanLine,
  ArrowUpRight,
  Filter,
  Check,
  X,
  Upload,
  RotateCcw,
  Lock,
  Unlock,
  Building2,
  Sparkles,
  Award,
  BookOpen,
  CalendarDays,
  MoreVertical,
  History
} from 'lucide-react';

// ============================================================================
// 1. INTERNATIONALIZATION (EN / FR / AR with RTL Support)
// ============================================================================
const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    instituteName: 'International Institute of Teaching Languages',
    location: 'Chlef, Algeria',
    dashboard: 'Dashboard',
    students: 'Students',
    teachers: 'Teachers',
    groups: 'Groups',
    attendance: 'Attendance',
    payments: 'Payments',
    sessions: 'Sessions',
    reports: 'Financial Reports',
    settings: 'Settings',
    searchPlaceholder: 'Universal search: Student name, ID, QR token, phone, group...',
    totalStudents: 'Registered Students',
    activeTeachers: 'Active Teachers',
    activeGroups: 'Active Groups',
    presentToday: 'Present Today',
    absentToday: 'Absent Today',
    collectedMonth: 'Collected This Month',
    outstandingBalances: 'Outstanding Balances',
    quickActions: 'Quick Reception Actions',
    newStudent: '+ Register Student',
    qrScanAttendance: 'QR Scan Check-In',
    recordPayment: 'Record Payment',
    scheduleSession: 'Schedule Session',
    recentActivity: 'Recent Administrative Activity',
    todaysSessions: "Today's & Upcoming Sessions",
    studentId: 'Student ID',
    fullName: 'Full Name',
    phone: 'Phone Number',
    guardianPhone: 'Guardian Phone',
    language: 'Language',
    level: 'Level',
    status: 'Status',
    actions: 'Actions',
    active: 'Active',
    archived: 'Archived',
    inactive: 'Inactive',
    present: 'Present',
    absent: 'Absent',
    late: 'Late',
    excused: 'Excused',
    currency: 'DZD',
    save: 'Save Changes',
    cancel: 'Cancel',
    printCard: 'Print ID Card',
    downloadPng: 'Download PNG',
    regenerateQr: 'Regenerate QR',
    roleAdmin: 'Director (Admin)',
    roleReception: 'Receptionist'
  },
  fr: {
    dir: 'ltr',
    instituteName: 'Institut International d’Enseignement des Langues',
    location: 'Chlef, Algérie',
    dashboard: 'Tableau de bord',
    students: 'Étudiants',
    teachers: 'Enseignants',
    groups: 'Groupes',
    attendance: 'Présences',
    payments: 'Paiements',
    sessions: 'Séances',
    reports: 'Rapports Financiers',
    settings: 'Paramètres',
    searchPlaceholder: 'Recherche universelle : Nom, Matricule, Code QR, Téléphone...',
    totalStudents: 'Étudiants Inscrits',
    activeTeachers: 'Enseignants Actifs',
    activeGroups: 'Groupes Actifs',
    presentToday: "Présents Aujourd'hui",
    absentToday: "Absents Aujourd'hui",
    collectedMonth: 'Encaissé ce Mois',
    outstandingBalances: 'Soldes Impayés',
    quickActions: 'Actions Rapides Réception',
    newStudent: '+ Nouvel Étudiant',
    qrScanAttendance: 'Pointage QR Code',
    recordPayment: 'Encaisser Paiement',
    scheduleSession: 'Planifier Séance',
    recentActivity: 'Activités Récentes',
    todaysSessions: "Séances d'Aujourd'hui & À Venir",
    studentId: 'Matricule',
    fullName: 'Nom Complet',
    phone: 'Téléphone',
    guardianPhone: 'Tél. Tuteur',
    language: 'Langue',
    level: 'Niveau',
    status: 'Statut',
    actions: 'Actions',
    active: 'Actif',
    archived: 'Archivé',
    inactive: 'Inactif',
    present: 'Présent',
    absent: 'Absent',
    late: 'En retard',
    excused: 'Justifié',
    currency: 'DA',
    save: 'Enregistrer',
    cancel: 'Annuler',
    printCard: 'Imprimer Carte',
    downloadPng: 'Télécharger PNG',
    regenerateQr: 'Régénérer QR',
    roleAdmin: 'Directeur (Admin)',
    roleReception: 'Réceptionniste'
  },
  ar: {
    dir: 'rtl',
    instituteName: 'المعهد الدولي لتعليم اللغات',
    location: 'الشلف، الجزائر',
    dashboard: 'لوحة القيادة',
    students: 'الطلبة',
    teachers: 'الأساتذة',
    groups: 'الأفواج',
    attendance: 'الحضور والغياب',
    payments: 'المدفوعات',
    sessions: 'الحصص',
    reports: 'التقارير المالية',
    settings: 'الإعدادات',
    searchPlaceholder: 'بحث شامل: اسم الطالب، الرقم التسلسلي، رمز QR، الهاتف...',
    totalStudents: 'الطلبة المسجلون',
    activeTeachers: 'الأساتذة النشطون',
    activeGroups: 'الأفواج النشطة',
    presentToday: 'الحضور اليوم',
    absentToday: 'الغياب اليوم',
    collectedMonth: 'مداخيل هذا الشهر',
    outstandingBalances: 'المستحقات المتبقية',
    quickActions: 'إجراءات الاستقبال السريعة',
    newStudent: '+ تسجيل طالب جديد',
    qrScanAttendance: 'تسجيل الحضور بـ QR',
    recordPayment: 'تسجيل دفعة مالية',
    scheduleSession: 'برمجة حصة',
    recentActivity: 'آخر العمليات الإدارية',
    todaysSessions: 'حصص اليوم والحصص القادمة',
    studentId: 'رقم الطالب',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    guardianPhone: 'هاتف الولي',
    language: 'اللغة',
    level: 'المستوى',
    status: 'الحالة',
    actions: 'إجراءات',
    active: 'نشط',
    archived: 'مؤرشف',
    inactive: 'غير نشط',
    present: 'حاضر',
    absent: 'غائب',
    late: 'متأخر',
    excused: 'غياب مبرر',
    currency: 'دج',
    save: 'حفظ التغييرات',
    cancel: 'إلغاء',
    printCard: 'طباعة البطاقة',
    downloadPng: 'تحميل PNG',
    regenerateQr: 'تجديد رمز QR',
    roleAdmin: 'المدير (صلاحيات كاملة)',
    roleReception: 'موظف الاستقبال'
  }
};

// ============================================================================
// 2. DETERMINISTIC CRYPTOGRAPHIC-STYLE QR MATRIX RENDERER (Zero External Failure)
// ============================================================================
function generateQrMatrix(text) {
  const size = 25;
  const grid = Array.from({ length: size }, () => Array(size).fill(0));

  // Finder patterns (Top-Left, Top-Right, Bottom-Left)
  const placeFinder = (r, c) => {
    for (let i = -1; i <= 7; i++) {
      for (let j = -1; j <= 7; j++) {
        const rr = r + i;
        const cc = c + j;
        if (rr >= 0 && rr < size && cc >= 0 && cc < size) {
          if (i === -1 || i === 7 || j === -1 || j === 7) {
            grid[rr][cc] = 0;
          } else if (
            i === 0 ||
            i === 6 ||
            j === 0 ||
            j === 6 ||
            (i >= 2 && i <= 4 && j >= 2 && j <= 4)
          ) {
            grid[rr][cc] = 1;
          } else {
            grid[rr][cc] = 0;
          }
        }
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Deterministic hash stream from token
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  let seed = Math.abs(hash) || 1234567;
  const nextBit = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return (seed >>> 16) & 1;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      const onTiming = r === 6 || c === 6;
      if (!inTopLeft && !inTopRight && !inBottomLeft && !onTiming) {
        grid[r][c] = nextBit();
      }
    }
  }
  return grid;
}

const QrCodeGraphic = ({ token, size = 140, id }) => {
  const matrix = useMemo(() => generateQrMatrix(token || 'IITL-DEFAULT'), [token]);
  const cellSize = size / matrix.length;

  return (
    <svg
      id={id}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-inner"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={size} height={size} fill="#ffffff" />
      {matrix.map((row, rIdx) =>
        row.map((cell, cIdx) =>
          cell === 1 ? (
            <rect
              key={`${rIdx}-${cIdx}`}
              x={cIdx * cellSize}
              y={rIdx * cellSize}
              width={cellSize + 0.15}
              height={cellSize + 0.15}
              fill="#0f172a"
            />
          ) : null
        )
      )}
    </svg>
  );
};

// ============================================================================
// 3. REALISTIC ALGERIAN INSTITUTE SEED DATA (CHLEF, ALGERIA - DZD)
// ============================================================================
const TODAY_STR = new Date().toISOString().split('T')[0];
const CURRENT_MONTH = TODAY_STR.slice(0, 7); // e.g., "2026-12"

const INITIAL_DB = {
  settings: {
    instituteName: 'International Institute of Teaching Languages',
    instituteAddress: 'Rue Emir Abdelkader, Centre-Ville, Chlef 02000, Algérie',
    institutePhone: '+213 (0) 27 77 42 18',
    instituteEmail: 'contact@iitl-chlef.dz',
    defaultSessionsPerMonth: 4,
    defaultMonthlyFee: 4500,
    allowLateCheckInMinutes: 15,
    autoGenerateStudentId: true,
    logoEmoji: '🌐',
    customLogoUrl: ''
  },
  teachers: [
    {
      id: 'TCH-01',
      name: 'Prof. Sarah Benali',
      languages: ['English'],
      phone: '0551 42 88 19',
      email: 's.benali@iitl-chlef.dz',
      sessionRate: 2000,
      status: 'Active',
      bio: 'CELTA Certified English Instructor, 8 years experience.'
    },
    {
      id: 'TCH-02',
      name: 'M. Karim Boudiaf',
      languages: ['French'],
      phone: '0662 19 34 70',
      email: 'k.boudiaf@iitl-chlef.dz',
      sessionRate: 1800,
      status: 'Active',
      bio: 'DELF/DALF Examiner & Business French Specialist.'
    },
    {
      id: 'TCH-03',
      name: 'Frau Nadia Mansouri',
      languages: ['German'],
      phone: '0770 91 55 02',
      email: 'n.mansouri@iitl-chlef.dz',
      sessionRate: 2200,
      status: 'Active',
      bio: 'Goethe-Zertifikat Prep Instructor (A1–B2).'
    },
    {
      id: 'TCH-04',
      name: 'Sr. Tariq Khelifi',
      languages: ['Spanish', 'Arabic'],
      phone: '0558 63 11 45',
      email: 't.khelifi@iitl-chlef.dz',
      sessionRate: 1800,
      status: 'Active',
      bio: 'DELE & Classical Arabic for Non-Native Speakers.'
    }
  ],
  groups: [
    {
      id: 'GRP-ENG-B1',
      code: 'ENG-B1-A',
      name: 'English Intermediate B1 (Morning)',
      language: 'English',
      level: 'B1',
      teacherId: 'TCH-01',
      schedule: 'Sat & Tue • 09:30 - 11:30',
      sessionsPerMonth: 4,
      monthlyFee: 4500,
      status: 'Active'
    },
    {
      id: 'GRP-FRA-B2',
      code: 'FRA-B2-TCF',
      name: 'Français TCF / B2 Intensif',
      language: 'French',
      level: 'B2',
      teacherId: 'TCH-02',
      schedule: 'Sun & Wed • 14:00 - 16:00',
      sessionsPerMonth: 4,
      monthlyFee: 5000,
      status: 'Active'
    },
    {
      id: 'GRP-GER-A1',
      code: 'GER-A1-01',
      name: 'Deutsch Start A1 (Goethe Prep)',
      language: 'German',
      level: 'A1',
      teacherId: 'TCH-03',
      schedule: 'Mon & Thu • 16:30 - 18:30',
      sessionsPerMonth: 4,
      monthlyFee: 5500,
      status: 'Active'
    },
    {
      id: 'GRP-ESP-A2',
      code: 'ESP-A2-02',
      name: 'Español Elemental A2',
      language: 'Spanish',
      level: 'A2',
      teacherId: 'TCH-04',
      schedule: 'Sat • 13:30 - 16:30',
      sessionsPerMonth: 4,
      monthlyFee: 4000,
      status: 'Active'
    }
  ],
  students: [
    {
      id: 'IITL-2026-001',
      qrToken: 'IITL-QR-89A4F2C',
      fullName: 'Yasmine Zerrouki',
      dob: '2003-05-14',
      gender: 'Female',
      phone: '0554 12 78 90',
      guardianPhone: '',
      email: 'yasmine.zerrouki@gmail.com',
      address: 'Cité Bensouna, Chlef',
      preferredLanguage: 'English',
      level: 'B1',
      registrationDate: '2026-09-10',
      status: 'Active',
      groupIds: ['GRP-ENG-B1', 'GRP-FRA-B2'],
      notes: 'Preparing for IELTS & TCF Canada.',
      photoColor: 'from-emerald-500 to-teal-700'
    },
    {
      id: 'IITL-2026-002',
      qrToken: 'IITL-QR-31D7E9B',
      fullName: 'Mohamed Amine Belkacem',
      dob: '2001-11-22',
      gender: 'Male',
      phone: '0661 84 22 10',
      guardianPhone: '',
      email: 'm.belkacem@univ-chlef.dz',
      address: 'Hay Salam, Chlef',
      preferredLanguage: 'German',
      level: 'A1',
      registrationDate: '2026-09-15',
      status: 'Active',
      groupIds: ['GRP-GER-A1'],
      notes: 'Engineering student at Hassiba Benbouali University.',
      photoColor: 'from-blue-600 to-indigo-800'
    },
    {
      id: 'IITL-2026-003',
      qrToken: 'IITL-QR-55C1A8D',
      fullName: 'Ines Djebbar',
      dob: '2008-03-08',
      gender: 'Female',
      phone: '0772 39 04 51',
      guardianPhone: '0550 98 11 23',
      email: 'djebbar.family@gmail.com',
      address: 'Oued Fodda, Chlef',
      preferredLanguage: 'French',
      level: 'B2',
      registrationDate: '2026-10-01',
      status: 'Active',
      groupIds: ['GRP-FRA-B2'],
      notes: 'High school student. Guardian requested SMS updates.',
      photoColor: 'from-amber-500 to-orange-700'
    },
    {
      id: 'IITL-2026-004',
      qrToken: 'IITL-QR-72F0B4E',
      fullName: 'Abdelkader Rahmani',
      dob: '1999-07-19',
      gender: 'Male',
      phone: '0559 40 67 12',
      guardianPhone: '',
      email: 'kader.rahmani@yahoo.fr',
      address: 'Ténès, Chlef',
      preferredLanguage: 'English',
      level: 'B1',
      registrationDate: '2026-10-05',
      status: 'Active',
      groupIds: ['GRP-ENG-B1'],
      notes: 'Works in maritime logistics in Ténès.',
      photoColor: 'from-purple-600 to-violet-800'
    },
    {
      id: 'IITL-2026-005',
      qrToken: 'IITL-QR-19E6C3A',
      fullName: 'Meriem Ouali',
      dob: '2005-01-30',
      gender: 'Female',
      phone: '0671 25 89 34',
      guardianPhone: '0661 11 44 88',
      email: 'meriem.ouali@gmail.com',
      address: 'Chettia, Chlef',
      preferredLanguage: 'Spanish',
      level: 'A2',
      registrationDate: '2026-10-12',
      status: 'Active',
      groupIds: ['GRP-ESP-A2', 'GRP-ENG-B1'],
      notes: 'Enrolled in both Spanish A2 and English B1.',
      photoColor: 'from-rose-500 to-pink-700'
    },
    {
      id: 'IITL-2026-006',
      qrToken: 'IITL-QR-94B2D1F',
      fullName: 'Sofiane Meziane',
      dob: '2002-09-11',
      gender: 'Male',
      phone: '0791 08 52 77',
      guardianPhone: '',
      email: 'sofiane.mez@gmail.com',
      address: 'Boukadir, Chlef',
      preferredLanguage: 'German',
      level: 'A1',
      registrationDate: '2026-11-02',
      status: 'Active',
      groupIds: ['GRP-GER-A1'],
      notes: 'Partial payment agreed for first month.',
      photoColor: 'from-cyan-600 to-sky-800'
    }
  ],
  sessions: [
    {
      id: 'SES-101',
      groupId: 'GRP-ENG-B1',
      title: 'Session 1: Present Perfect & Fluency',
      date: TODAY_STR,
      startTime: '09:30',
      endTime: '11:30',
      status: 'Completed'
    },
    {
      id: 'SES-102',
      groupId: 'GRP-FRA-B2',
      title: 'Séance 1: Compréhension Orale TCF',
      date: TODAY_STR,
      startTime: '14:00',
      endTime: '16:00',
      status: 'Upcoming'
    },
    {
      id: 'SES-103',
      groupId: 'GRP-GER-A1',
      title: 'Sitzung 1: Aussprache & Begrüßung',
      date: TODAY_STR,
      startTime: '16:30',
      endTime: '18:30',
      status: 'Upcoming'
    },
    {
      id: 'SES-104',
      groupId: 'GRP-ESP-A2',
      title: 'Sesión 1: Pretérito Indefinido',
      date: TODAY_STR,
      startTime: '13:30',
      endTime: '16:30',
      status: 'Upcoming'
    },
    {
      id: 'SES-105',
      groupId: 'GRP-ENG-B1',
      title: 'Session 2: Business Vocabulary & Listening',
      date: '2026-12-17',
      startTime: '09:30',
      endTime: '11:30',
      status: 'Upcoming'
    }
  ],
  attendance: [
    {
      id: 'ATT-001',
      studentId: 'IITL-2026-001',
      groupId: 'GRP-ENG-B1',
      sessionId: 'SES-101',
      date: TODAY_STR,
      status: 'Present',
      method: 'QR Scan',
      timestamp: '09:24'
    },
    {
      id: 'ATT-002',
      studentId: 'IITL-2026-004',
      groupId: 'GRP-ENG-B1',
      sessionId: 'SES-101',
      date: TODAY_STR,
      status: 'Present',
      method: 'QR Scan',
      timestamp: '09:28'
    },
    {
      id: 'ATT-003',
      studentId: 'IITL-2026-005',
      groupId: 'GRP-ENG-B1',
      sessionId: 'SES-101',
      date: TODAY_STR,
      status: 'Absent',
      method: 'Manual',
      timestamp: '09:45'
    }
  ],
  payments: [
    {
      id: 'PAY-2026-1001',
      studentId: 'IITL-2026-001',
      groupId: 'GRP-ENG-B1',
      month: CURRENT_MONTH,
      totalDue: 4500,
      amountPaid: 4500,
      sessionsTotal: 4,
      sessionsCovered: 4,
      date: TODAY_STR,
      method: 'Cash (Espèces)',
      note: 'Full monthly tuition settled.'
    },
    {
      id: 'PAY-2026-1002',
      studentId: 'IITL-2026-001',
      groupId: 'GRP-FRA-B2',
      month: CURRENT_MONTH,
      totalDue: 5000,
      amountPaid: 2500,
      sessionsTotal: 4,
      sessionsCovered: 2,
      date: TODAY_STR,
      method: 'Cash (Espèces)',
      note: '1st installment (2 sessions covered).'
    },
    {
      id: 'PAY-2026-1003',
      studentId: 'IITL-2026-002',
      groupId: 'GRP-GER-A1',
      month: CURRENT_MONTH,
      totalDue: 5500,
      amountPaid: 5500,
      sessionsTotal: 4,
      sessionsCovered: 4,
      date: TODAY_STR,
      method: 'CIB / BaridiMob',
      note: 'Paid via BaridiMob transfer.'
    },
    {
      id: 'PAY-2026-1004',
      studentId: 'IITL-2026-003',
      groupId: 'GRP-FRA-B2',
      month: CURRENT_MONTH,
      totalDue: 5000,
      amountPaid: 5000,
      sessionsTotal: 4,
      sessionsCovered: 4,
      date: TODAY_STR,
      method: 'Cash (Espèces)',
      note: 'Paid by parent.'
    },
    {
      id: 'PAY-2026-1005',
      studentId: 'IITL-2026-006',
      groupId: 'GRP-GER-A1',
      month: CURRENT_MONTH,
      totalDue: 5500,
      amountPaid: 2750,
      sessionsTotal: 4,
      sessionsCovered: 2,
      date: TODAY_STR,
      method: 'Cash (Espèces)',
      note: '50% deposit paid at reception.'
    }
  ],
  activityLogs: [
    {
      id: 'LOG-1',
      time: '09:28',
      action: 'QR Attendance Check-In',
      detail: 'Abdelkader Rahmani (IITL-2026-004) scanned into ENG-B1-A',
      type: 'attendance'
    },
    {
      id: 'LOG-2',
      time: '09:24',
      action: 'QR Attendance Check-In',
      detail: 'Yasmine Zerrouki (IITL-2026-001) scanned into ENG-B1-A',
      type: 'attendance'
    },
    {
      id: 'LOG-3',
      time: '09:05',
      action: 'Tuition Payment Recorded',
      detail: 'Mohamed Amine Belkacem paid 5,500 DZD for GER-A1-01',
      type: 'payment'
    },
    {
      id: 'LOG-4',
      time: '08:50',
      action: 'Student Enrolled',
      detail: 'Sofiane Meziane (IITL-2026-006) assigned to GER-A1-01',
      type: 'student'
    }
  ]
};

const STORAGE_KEY = 'IITL_CHLEF_ERP_V1';

// Helper formatting
const formatDZD = (num) => {
  return new Intl.NumberFormat('fr-DZ').format(Number(num) || 0) + ' DZD';
};

const generateSecureQrToken = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = 'IITL-QR-';
  for (let i = 0; i < 7; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Persistent Database State
  const [db, setDb] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load DB from localStorage', e);
    }
    return INITIAL_DB;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      console.error('Failed to persist DB', e);
    }
  }, [db]);

  // UI Navigation & Global Controls
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState('en');
  const [role, setRole] = useState('admin'); // 'admin' | 'reception'
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState(null);

  // Selected Entities & Modals
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [qrCardStudentId, setQrCardStudentId] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);

  const [receiptPayment, setReceiptPayment] = useState(null);
  const [preselectedPaymentStudentId, setPreselectedPaymentStudentId] = useState('');

  const t = TRANSLATIONS[lang];

  // Apply RTL direction cleanly on container
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3600);
  };

  const logActivity = (action, detail, type = 'system') => {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    setDb((prev) => ({
      ...prev,
      activityLogs: [
        {
          id: 'LOG-' + Date.now() + Math.random().toString(36).slice(2, 5),
          time,
          action,
          detail,
          type
        },
        ...prev.activityLogs.slice(0, 49)
      ]
    }));
  };

  // ============================================================================
  // 5. REAL-TIME COMPUTED KPIs & RELATIONAL SELECTORS
  // ============================================================================
  const kpis = useMemo(() => {
    const activeStudents = db.students.filter((s) => s.status === 'Active');
    const activeTeachers = db.teachers.filter((tch) => tch.status === 'Active');
    const activeGroups = db.groups.filter((g) => g.status === 'Active');

    const todaysAttendance = db.attendance.filter((a) => a.date === TODAY_STR);
    const presentToday = todaysAttendance.filter(
      (a) => a.status === 'Present' || a.status === 'Late'
    ).length;
    const absentToday = todaysAttendance.filter((a) => a.status === 'Absent').length;

    const monthlyPayments = db.payments.filter((p) => p.month === CURRENT_MONTH);
    const collectedThisMonth = monthlyPayments.reduce((sum, p) => sum + Number(p.amountPaid), 0);

    // Calculate total expected fees for active enrollments in CURRENT_MONTH vs paid
    let expectedTotal = 0;
    activeStudents.forEach((stu) => {
      stu.groupIds.forEach((gId) => {
        const grp = db.groups.find((g) => g.id === gId);
        if (grp && grp.status === 'Active') {
          expectedTotal += Number(grp.monthlyFee);
        }
      });
    });

    const outstandingBalances = Math.max(0, expectedTotal - collectedThisMonth);

    return {
      totalStudents: activeStudents.length,
      activeTeachers: activeTeachers.length,
      activeGroups: activeGroups.length,
      presentToday,
      absentToday,
      collectedThisMonth,
      outstandingBalances
    };
  }, [db]);

  // Global Universal Search Results
  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return null;
    const students = db.students.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.qrToken.toLowerCase().includes(q) ||
        s.phone.replace(/\s+/g, '').includes(q.replace(/\s+/g, ''))
    );
    const teachers = db.teachers.filter(
      (tch) =>
        tch.name.toLowerCase().includes(q) ||
        tch.languages.some((l) => l.toLowerCase().includes(q)) ||
        tch.phone.includes(q)
    );
    const groups = db.groups.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.code.toLowerCase().includes(q) ||
        g.language.toLowerCase().includes(q)
    );
    return { students, teachers, groups };
  }, [globalSearch, db]);

  // ============================================================================
  // 6. STUDENT CRUD + QR CODE GENERATION / REGENERATION
  // ============================================================================
  const handleSaveStudent = (formData) => {
    if (editingStudent) {
      setDb((prev) => ({
        ...prev,
        students: prev.students.map((s) =>
          s.id === editingStudent.id ? { ...s, ...formData } : s
        )
      }));
      logActivity('Student Updated', `Updated profile for ${formData.fullName} (${editingStudent.id})`, 'student');
      notify(`Updated student ${formData.fullName}`);
      setShowStudentModal(false);
      setEditingStudent(null);
    } else {
      const nextNum = String(db.students.length + 1).padStart(3, '0');
      const newId = formData.id || `IITL-2026-${nextNum}`;
      const newQrToken = generateSecureQrToken();
      const colors = [
        'from-emerald-500 to-teal-700',
        'from-blue-600 to-indigo-800',
        'from-amber-500 to-orange-700',
        'from-purple-600 to-violet-800',
        'from-rose-500 to-pink-700'
      ];
      const newStudent = {
        ...formData,
        id: newId,
        qrToken: newQrToken,
        status: 'Active',
        photoColor: colors[db.students.length % colors.length]
      };
      setDb((prev) => ({
        ...prev,
        students: [newStudent, ...prev.students]
      }));
      logActivity(
        'New Student Registered',
        `${newStudent.fullName} (${newId}) registered with QR ${newQrToken}`,
        'student'
      );
      notify(`Registered ${newStudent.fullName} & generated QR ID card!`);
      setShowStudentModal(false);
      setEditingStudent(null);
      // Immediately display generated QR ID Card per requirement
      setQrCardStudentId(newId);
    }
  };

  const handleRegenerateQr = (studentId) => {
    const student = db.students.find((s) => s.id === studentId);
    if (!student) return;
    const oldToken = student.qrToken;
    const newToken = generateSecureQrToken();
    setDb((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId ? { ...s, qrToken: newToken } : s
      )
    }));
    logActivity(
      'QR Token Regenerated (Security)',
      `${student.fullName}: invalidated ${oldToken} → issued ${newToken}`,
      'security'
    );
    notify('New QR Token generated! Previous QR code is now invalid.', 'warning');
  };

  const handleArchiveOrDeleteStudent = (studentId, hardDelete = false) => {
    const stu = db.students.find((s) => s.id === studentId);
    if (!stu) return;
    if (hardDelete && role !== 'admin') {
      notify('Only Director (Admin) can permanently delete student records.', 'error');
      return;
    }
    if (hardDelete) {
      setDb((prev) => ({
        ...prev,
        students: prev.students.filter((s) => s.id !== studentId)
      }));
      logActivity('Student Deleted', `Removed ${stu.fullName} (${studentId})`, 'student');
      notify(`Student ${stu.fullName} permanently deleted.`);
      if (selectedStudentId === studentId) setSelectedStudentId(null);
    } else {
      const nextStatus = stu.status === 'Active' ? 'Archived' : 'Active';
      setDb((prev) => ({
        ...prev,
        students: prev.students.map((s) =>
          s.id === studentId ? { ...s, status: nextStatus } : s
        )
      }));
      logActivity('Student Status Changed', `${stu.fullName} set to ${nextStatus}`, 'student');
      notify(`${stu.fullName} marked as ${nextStatus}.`);
    }
  };

  // ============================================================================
  // 7. ATTENDANCE RECORDING (DUPLICATE PREVENTION ENFORCED)
  // ============================================================================
  const recordAttendance = ({ studentId, groupId, sessionId, status, method = 'Manual' }) => {
    const student = db.students.find((s) => s.id === studentId);
    const group = db.groups.find((g) => g.id === groupId);
    const session = db.sessions.find((ses) => ses.id === sessionId);
    if (!student || !group || !session) return { ok: false, reason: 'Invalid selection' };

    const existingIdx = db.attendance.findIndex(
      (a) => a.studentId === studentId && a.groupId === groupId && a.sessionId === sessionId
    );

    const nowTime = new Date().toTimeString().slice(0, 5);

    if (existingIdx !== -1) {
      // Update existing record if manual override, or block duplicate QR scan
      if (method === 'QR Scan') {
        notify(
          `Duplicate prevented: ${student.fullName} is already marked ${db.attendance[existingIdx].status} for this session.`,
          'warning'
        );
        return { ok: false, reason: 'Duplicate prevented' };
      } else {
        const updated = [...db.attendance];
        updated[existingIdx] = {
          ...updated[existingIdx],
          status,
          timestamp: nowTime
        };
        setDb((prev) => ({ ...prev, attendance: updated }));
        logActivity(
          'Attendance Updated',
          `${student.fullName} → ${status} (${group.code})`,
          'attendance'
        );
        return { ok: true };
      }
    }

    const newRecord = {
      id: 'ATT-' + Date.now() + Math.random().toString(36).slice(2, 5),
      studentId,
      groupId,
      sessionId,
      date: session.date || TODAY_STR,
      status,
      method,
      timestamp: nowTime
    };

    setDb((prev) => ({
      ...prev,
      attendance: [newRecord, ...prev.attendance]
    }));

    logActivity(
      `Attendance (${method})`,
      `${student.fullName} marked ${status} in ${group.code}`,
      'attendance'
    );
    notify(`${student.fullName} marked ${status} (${group.code})`);
    return { ok: true };
  };

  // ============================================================================
  // 8. PAYMENT RECORDING & BALANCE CALCULATION
  // ============================================================================
  const handleRecordPayment = (paymentPayload) => {
    const student = db.students.find((s) => s.id === paymentPayload.studentId);
    const group = db.groups.find((g) => g.id === paymentPayload.groupId);
    if (!student || !group) return;

    const newPayment = {
      id: 'PAY-2026-' + String(1000 + db.payments.length + 1),
      ...paymentPayload,
      date: TODAY_STR
    };

    setDb((prev) => ({
      ...prev,
      payments: [newPayment, ...prev.payments]
    }));

    logActivity(
      'Payment Collected',
      `${student.fullName} paid ${formatDZD(newPayment.amountPaid)} for ${group.code} (${newPayment.month})`,
      'payment'
    );
    notify(`Payment ${newPayment.id} recorded (${formatDZD(newPayment.amountPaid)})`);
    setReceiptPayment(newPayment);
  };

  // ============================================================================
  // 9. NAVIGATION ITEMS
  // ============================================================================
  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'students', label: t.students, icon: Users, badge: kpis.totalStudents },
    { id: 'teachers', label: t.teachers, icon: GraduationCap, badge: kpis.activeTeachers },
    { id: 'groups', label: t.groups, icon: Layers, badge: kpis.activeGroups },
    { id: 'attendance', label: t.attendance, icon: QrCode },
    { id: 'payments', label: t.payments, icon: CreditCard },
    { id: 'sessions', label: t.sessions, icon: Calendar },
    { id: 'reports', label: t.reports, icon: BarChart3 },
    { id: 'settings', label: t.settings, icon: Settings }
  ];

  // ============================================================================
  // 10. RENDER SHELL
  // ============================================================================
  return (
    <div
      dir={t.dir}
      className="min-h-screen bg-slate-50 text-slate-800 flex flex-col lg:flex-row font-sans selection:bg-emerald-600 selection:text-white"
    >
      {/* Toast Notification Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md animate-bounce">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-rose-900 text-white border-rose-700'
                : toast.type === 'warning'
                ? 'bg-amber-900 text-white border-amber-700'
                : 'bg-slate-900 text-white border-emerald-500/40'
            }`}
          >
            {toast.type === 'error' ? (
              <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
            ) : toast.type === 'warning' ? (
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full lg:w-72 bg-slate-900 text-slate-100 flex flex-col shrink-0 border-b lg:border-b-0 lg:border-e border-slate-800 print:hidden">
        {/* Institute Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-2xl shadow-lg shadow-emerald-950/50 shrink-0">
            {db.settings.logoEmoji || '🌐'}
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-sm leading-tight text-white truncate">
              {t.instituteName}
            </h1>
            <p className="text-xs text-emerald-400 flex items-center gap-1 mt-0.5 font-medium">
              <MapPin className="w-3 h-3 shrink-0" />
              <span>{t.location}</span>
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id !== 'groups') setSelectedGroupId(null);
                }}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  active
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      active
                        ? 'bg-emerald-700/80 text-white'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Active Role & Quick QR Scanner Trigger */}
        <div className="p-4 border-t border-slate-800/80 hidden lg:block space-y-3">
          <button
            onClick={() => setActiveTab('attendance')}
            className="w-full py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <ScanLine className="w-4 h-4" />
            <span>{t.qrScanAttendance}</span>
          </button>

          <div className="bg-slate-800/70 rounded-xl p-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-slate-400">Active Role</p>
                <p className="font-semibold text-white">
                  {role === 'admin' ? t.roleAdmin : t.roleReception}
                </p>
              </div>
            </div>
            <button
              onClick={() => setRole(role === 'admin' ? 'reception' : 'admin')}
              className="px-2 py-1 bg-slate-700 hover:bg-slate-600 rounded text-[11px] font-medium text-slate-200"
              title="Switch Role"
            >
              Switch
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER WITH UNIVERSAL SEARCH & LANGUAGE SWITCHER */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30 print:hidden">
          {/* Universal Search Bar */}
          <div className="relative flex-1 min-w-[260px] max-w-2xl">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full ps-10 pe-9 py-2 bg-slate-100/90 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-emerald-500 rounded-xl text-sm outline-none transition-all"
            />
            {globalSearch && (
              <button
                onClick={() => setGlobalSearch('')}
                className="absolute top-1/2 -translate-y-1/2 end-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Instant Universal Search Dropdown */}
            {searchResults && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 max-h-[420px] overflow-y-auto">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 flex justify-between">
                  <span>Universal Search Results</span>
                  <span>
                    {searchResults.students.length +
                      searchResults.teachers.length +
                      searchResults.groups.length}{' '}
                    matches
                  </span>
                </div>

                {searchResults.students.length === 0 &&
                searchResults.teachers.length === 0 &&
                searchResults.groups.length === 0 ? (
                  <div className="p-6 text-center text-sm text-slate-500">
                    No matching students, QR tokens, teachers, or groups found.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {searchResults.students.map((stu) => (
                      <div
                        key={stu.id}
                        className="p-3 hover:bg-emerald-50/60 flex items-center justify-between gap-3 cursor-pointer"
                        onClick={() => {
                          setSelectedStudentId(stu.id);
                          setGlobalSearch('');
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${stu.photoColor} text-white font-bold text-xs flex items-center justify-center`}
                          >
                            {stu.fullName.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{stu.fullName}</p>
                            <p className="text-xs text-slate-500">
                              {stu.id} • <span className="font-mono text-emerald-700">{stu.qrToken}</span> • {stu.phone}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setQrCardStudentId(stu.id);
                              setGlobalSearch('');
                            }}
                            className="p-1.5 text-slate-600 hover:bg-slate-200 rounded-lg"
                            title="View QR ID Card"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreselectedPaymentStudentId(stu.id);
                              setActiveTab('payments');
                              setGlobalSearch('');
                            }}
                            className="p-1.5 text-emerald-700 hover:bg-emerald-100 rounded-lg"
                            title="Record Payment"
                          >
                            <CreditCard className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {searchResults.groups.map((grp) => (
                      <div
                        key={grp.id}
                        className="p-3 hover:bg-blue-50/60 flex items-center justify-between cursor-pointer"
                        onClick={() => {
                          setSelectedGroupId(grp.id);
                          setActiveTab('groups');
                          setGlobalSearch('');
                        }}
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Group: {grp.name} ({grp.code})
                          </p>
                          <p className="text-xs text-slate-500">
                            {grp.language} • Level {grp.level} • {grp.schedule}
                          </p>
                        </div>
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-lg font-medium">
                          Open Group
                        </span>
                      </div>
                    ))}

                    {searchResults.teachers.map((tch) => (
                      <div
                        key={tch.id}
                        className="p-3 hover:bg-purple-50/60 flex items-center justify-between cursor-pointer"
                        onClick={() => {
                          setActiveTab('teachers');
                          setGlobalSearch('');
                        }}
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Teacher: {tch.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {tch.languages.join(', ')} • {tch.phone}
                          </p>
                        </div>
                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-lg font-medium">
                          Teacher
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Header Controls: Multilingual Switcher & Date */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
              <CalendarDays className="w-3.5 h-3.5 text-emerald-600" />
              <span>{TODAY_STR}</span>
            </div>

            {/* Language Switcher (EN / FR / AR RTL) */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/70">
              {[
                { code: 'en', label: 'EN' },
                { code: 'fr', label: 'FR' },
                { code: 'ar', label: 'عربي' }
              ].map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLang(item.code)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    lang === item.code
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* DYNAMIC MODULE VIEWPORT */}
        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardModule
              db={db}
              kpis={kpis}
              t={t}
              onNewStudent={() => {
                setEditingStudent(null);
                setShowStudentModal(true);
              }}
              onNavigate={setActiveTab}
              onOpenStudent={(id) => setSelectedStudentId(id)}
              onOpenGroup={(id) => {
                setSelectedGroupId(id);
                setActiveTab('groups');
              }}
            />
          )}

          {activeTab === 'students' && (
            <StudentsModule
              db={db}
              t={t}
              role={role}
              onAddStudent={() => {
                setEditingStudent(null);
                setShowStudentModal(true);
              }}
              onEditStudent={(stu) => {
                setEditingStudent(stu);
                setShowStudentModal(true);
              }}
              onViewProfile={(id) => setSelectedStudentId(id)}
              onViewQrCard={(id) => setQrCardStudentId(id)}
              onArchiveOrDelete={handleArchiveOrDeleteStudent}
              onQuickPay={(id) => {
                setPreselectedPaymentStudentId(id);
                setActiveTab('payments');
              }}
            />
          )}

          {activeTab === 'teachers' && (
            <TeachersModule
              db={db}
              t={t}
              role={role}
              onAddTeacher={() => {
                setEditingTeacher(null);
                setShowTeacherModal(true);
              }}
              onEditTeacher={(tch) => {
                setEditingTeacher(tch);
                setShowTeacherModal(true);
              }}
              onDeleteTeacher={(id) => {
                if (role !== 'admin') {
                  notify('Only Admin can delete teachers.', 'error');
                  return;
                }
                setDb((prev) => ({
                  ...prev,
                  teachers: prev.teachers.filter((tch) => tch.id !== id)
                }));
                logActivity('Teacher Removed', `Removed teacher ${id}`, 'teacher');
                notify('Teacher removed');
              }}
            />
          )}

          {activeTab === 'groups' && (
            <GroupsModule
              db={db}
              setDb={setDb}
              t={t}
              role={role}
              selectedGroupId={selectedGroupId}
              setSelectedGroupId={setSelectedGroupId}
              onOpenCreateGroup={() => {
                setEditingGroup(null);
                setShowGroupModal(true);
              }}
              onOpenEditGroup={(grp) => {
                setEditingGroup(grp);
                setShowGroupModal(true);
              }}
              recordAttendance={recordAttendance}
              logActivity={logActivity}
              notify={notify}
              onOpenStudent={(id) => setSelectedStudentId(id)}
            />
          )}

          {activeTab === 'attendance' && (
            <AttendanceModule
              db={db}
              t={t}
              recordAttendance={recordAttendance}
              notify={notify}
            />
          )}

          {activeTab === 'payments' && (
            <PaymentsModule
              db={db}
              setDb={setDb}
              t={t}
              role={role}
              preselectedStudentId={preselectedPaymentStudentId}
              onClearPreselected={() => setPreselectedPaymentStudentId('')}
              onRecordPayment={handleRecordPayment}
              onViewReceipt={(pay) => setReceiptPayment(pay)}
              logActivity={logActivity}
              notify={notify}
            />
          )}

          {activeTab === 'sessions' && (
            <SessionsModule
              db={db}
              setDb={setDb}
              t={t}
              logActivity={logActivity}
              notify={notify}
            />
          )}

          {activeTab === 'reports' && <FinancialReportsModule db={db} t={t} notify={notify} />}

          {activeTab === 'settings' && (
            <SettingsModule
              db={db}
              setDb={setDb}
              t={t}
              lang={lang}
              setLang={setLang}
              role={role}
              setRole={setRole}
              logActivity={logActivity}
              notify={notify}
            />
          )}
        </main>
      </div>

      {/* ========================================================================
          MODALS & DRAWERS (Student Registration, QR ID Card, Profile, Receipt)
      ======================================================================== */}
      {showStudentModal && (
        <StudentFormModal
          db={db}
          editingStudent={editingStudent}
          onClose={() => {
            setShowStudentModal(false);
            setEditingStudent(null);
          }}
          onSave={handleSaveStudent}
        />
      )}

      {qrCardStudentId && (
        <QrIdCardModal
          db={db}
          studentId={qrCardStudentId}
          t={t}
          onClose={() => setQrCardStudentId(null)}
          onRegenerate={() => handleRegenerateQr(qrCardStudentId)}
        />
      )}

      {selectedStudentId && (
        <StudentProfileDrawer
          db={db}
          studentId={selectedStudentId}
          t={t}
          onClose={() => setSelectedStudentId(null)}
          onOpenQrCard={(id) => setQrCardStudentId(id)}
          onEdit={(stu) => {
            setSelectedStudentId(null);
            setEditingStudent(stu);
            setShowStudentModal(true);
          }}
          onQuickPay={(id) => {
            setSelectedStudentId(null);
            setPreselectedPaymentStudentId(id);
            setActiveTab('payments');
          }}
        />
      )}

      {showGroupModal && (
        <GroupFormModal
          db={db}
          editingGroup={editingGroup}
          onClose={() => {
            setShowGroupModal(false);
            setEditingGroup(null);
          }}
          onSave={(grpData) => {
            if (editingGroup) {
              setDb((prev) => ({
                ...prev,
                groups: prev.groups.map((g) =>
                  g.id === editingGroup.id ? { ...g, ...grpData } : g
                )
              }));
              logActivity('Group Updated', `Updated ${grpData.name} (${grpData.code})`, 'group');
              notify('Group updated successfully');
            } else {
              const newGrp = {
                ...grpData,
                id: 'GRP-' + Date.now().toString(36).toUpperCase()
              };
              setDb((prev) => ({ ...prev, groups: [...prev.groups, newGrp] }));
              logActivity('Group Created', `Created group ${newGrp.name} (${newGrp.code})`, 'group');
              notify('New group created');
            }
            setShowGroupModal(false);
            setEditingGroup(null);
          }}
        />
      )}

      {showTeacherModal && (
        <TeacherFormModal
          editingTeacher={editingTeacher}
          onClose={() => {
            setShowTeacherModal(false);
            setEditingTeacher(null);
          }}
          onSave={(tchData) => {
            if (editingTeacher) {
              setDb((prev) => ({
                ...prev,
                teachers: prev.teachers.map((tch) =>
                  tch.id === editingTeacher.id ? { ...tch, ...tchData } : tch
                )
              }));
              logActivity('Teacher Updated', `Updated ${tchData.name}`, 'teacher');
              notify('Teacher updated');
            } else {
              const newTch = {
                ...tchData,
                id: 'TCH-' + String(db.teachers.length + 1).padStart(2, '0')
              };
              setDb((prev) => ({ ...prev, teachers: [...prev.teachers, newTch] }));
              logActivity('Teacher Added', `Added instructor ${newTch.name}`, 'teacher');
              notify('Teacher added');
            }
            setShowTeacherModal(false);
            setEditingTeacher(null);
          }}
        />
      )}

      {receiptPayment && (
        <PaymentReceiptModal
          db={db}
          payment={receiptPayment}
          onClose={() => setReceiptPayment(null)}
        />
      )}
    </div>
  );
}

// ============================================================================
// MODULE 1: EXECUTIVE & RECEPTION DASHBOARD
// ============================================================================
function DashboardModule({ db, kpis, t, onNewStudent, onNavigate, onOpenStudent, onOpenGroup }) {
  const statCards = [
    {
      label: t.totalStudents,
      value: kpis.totalStudents,
      icon: Users,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      sub: 'Active enrollments'
    },
    {
      label: t.activeTeachers,
      value: kpis.activeTeachers,
      icon: GraduationCap,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      sub: 'Certified instructors'
    },
    {
      label: t.activeGroups,
      value: kpis.activeGroups,
      icon: Layers,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      sub: 'EN, FR, DE, ES, AR'
    },
    {
      label: t.presentToday,
      value: kpis.presentToday,
      icon: CheckCircle2,
      color: 'text-teal-600',
      bg: 'bg-teal-50',
      sub: `Absent today: ${kpis.absentToday}`
    },
    {
      label: t.collectedMonth,
      value: formatDZD(kpis.collectedThisMonth),
      icon: DollarSign,
      color: 'text-emerald-700',
      bg: 'bg-emerald-100/70',
      sub: `Period: ${CURRENT_MONTH}`
    },
    {
      label: t.outstandingBalances,
      value: formatDZD(kpis.outstandingBalances),
      icon: AlertCircle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      sub: 'Pending monthly dues'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Reception & Administration Hub
          </span>
          <h2 className="text-2xl font-bold text-slate-900">{t.instituteName}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{db.settings.instituteAddress}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={onNewStudent}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>{t.newStudent}</span>
          </button>
          <button
            onClick={() => onNavigate('attendance')}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition-all"
          >
            <QrCode className="w-4 h-4 text-emerald-400" />
            <span>{t.qrScanAttendance}</span>
          </button>
          <button
            onClick={() => onNavigate('payments')}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition-all"
          >
            <CreditCard className="w-4 h-4" />
            <span>{t.recordPayment}</span>
          </button>
          <button
            onClick={() => onNavigate('sessions')}
            className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all"
          >
            <Calendar className="w-4 h-4 text-slate-500" />
            <span>{t.scheduleSession}</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-start justify-between hover:border-emerald-200 transition-all"
            >
              <div>
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1.5">{card.value}</p>
                <p className="text-xs text-slate-400 mt-1">{card.sub}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Lower Grid: Today's Sessions & Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's & Upcoming Sessions */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-600" />
              <span>{t.todaysSessions}</span>
            </h3>
            <button
              onClick={() => onNavigate('sessions')}
              className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
            >
              <span>Manage All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {db.sessions.slice(0, 5).map((ses) => {
              const grp = db.groups.find((g) => g.id === ses.groupId);
              const tch = db.teachers.find((t) => t.id === grp?.teacherId);
              const enrolledCount = db.students.filter(
                (s) => s.status === 'Active' && s.groupIds.includes(ses.groupId)
              ).length;
              const presentCount = db.attendance.filter(
                (a) => a.sessionId === ses.id && (a.status === 'Present' || a.status === 'Late')
              ).length;

              return (
                <div
                  key={ses.id}
                  className="p-4 hover:bg-slate-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs font-bold bg-slate-900 text-white rounded-md">
                        {grp?.code || ses.groupId}
                      </span>
                      <span className="font-semibold text-sm text-slate-900">{ses.title}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {ses.date} • {ses.startTime} - {ses.endTime} • Instructor:{' '}
                      <span className="font-medium text-slate-700">{tch?.name || 'TBA'}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-end">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          ses.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ses.status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {ses.status}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Attendance: {presentCount}/{enrolledCount}
                      </p>
                    </div>
                    {grp && (
                      <button
                        onClick={() => onOpenGroup(grp.id)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 rounded-lg text-xs font-semibold transition-colors"
                      >
                        Roster
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Administrative Activity Feed */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-blue-600" />
              <span>{t.recentActivity}</span>
            </h3>
            <span className="text-[11px] font-semibold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full">
              Live Log
            </span>
          </div>
          <div className="p-4 space-y-3.5 max-h-[380px] overflow-y-auto flex-1">
            {db.activityLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 text-xs">
                <span className="font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded shrink-0 mt-0.5">
                  {log.time}
                </span>
                <div>
                  <p className="font-semibold text-slate-800">{log.action}</p>
                  <p className="text-slate-500 mt-0.5 leading-relaxed">{log.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 2: STUDENT MANAGEMENT & QR ID CARD SYSTEM
// ============================================================================
function StudentsModule({
  db,
  t,
  role,
  onAddStudent,
  onEditStudent,
  onViewProfile,
  onViewQrCard,
  onArchiveOrDelete,
  onQuickPay
}) {
  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('All');
  const [groupFilter, setGroupFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('Active');

  const filteredStudents = useMemo(() => {
    return db.students.filter((stu) => {
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        stu.fullName.toLowerCase().includes(q) ||
        stu.id.toLowerCase().includes(q) ||
        stu.qrToken.toLowerCase().includes(q) ||
        stu.phone.replace(/\s+/g, '').includes(q.replace(/\s+/g, ''));
      const matchesLang = langFilter === 'All' || stu.preferredLanguage === langFilter;
      const matchesGroup = groupFilter === 'All' || stu.groupIds.includes(groupFilter);
      const matchesStatus = statusFilter === 'All' || stu.status === statusFilter;
      return matchesQuery && matchesLang && matchesGroup && matchesStatus;
    });
  }, [db.students, search, langFilter, groupFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.students}</h2>
          <p className="text-sm text-slate-500">
            Manage student profiles, group enrollments, and secure QR identification cards.
          </p>
        </div>
        <button
          onClick={onAddStudent}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t.newStudent}</span>
        </button>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Name, ID, Phone, or QR Token..."
            className="w-full ps-9 pe-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-emerald-500"
          />
        </div>

        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-emerald-500"
        >
          <option value="All">All Languages</option>
          <option value="English">English</option>
          <option value="French">French</option>
          <option value="German">German</option>
          <option value="Spanish">Spanish</option>
          <option value="Arabic">Arabic</option>
        </select>

        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-emerald-500"
        >
          <option value="All">All Groups</option>
          {db.groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.code} - {g.name}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-emerald-500"
        >
          <option value="Active">Active Students</option>
          <option value="Archived">Archived Students</option>
          <option value="All">All Statuses</option>
        </select>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                <th className="py-3.5 px-4 text-start">Student & ID</th>
                <th className="py-3.5 px-4 text-start">Contact</th>
                <th className="py-3.5 px-4 text-start">Language & Level</th>
                <th className="py-3.5 px-4 text-start">Enrolled Groups</th>
                <th className="py-3.5 px-4 text-start">QR Token</th>
                <th className="py-3.5 px-4 text-start">Status</th>
                <th className="py-3.5 px-4 text-end">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    No students match the current filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((stu) => (
                  <tr key={stu.id} className="hover:bg-slate-50/90 transition-colors">
                    <td className="py-3.5 px-4">
                      <div
                        onClick={() => onViewProfile(stu.id)}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stu.photoColor} text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          {stu.fullName
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                            {stu.fullName}
                          </p>
                          <p className="text-xs font-mono text-slate-500">{stu.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-slate-800 font-medium">{stu.phone}</p>
                      {stu.guardianPhone && (
                        <p className="text-xs text-slate-400">Guardian: {stu.guardianPhone}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-800">{stu.preferredLanguage}</span>
                      <span className="ms-2 px-2 py-0.5 text-xs font-bold bg-indigo-50 text-indigo-700 rounded-md">
                        {stu.level}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {stu.groupIds.length === 0 ? (
                          <span className="text-xs text-slate-400 italic">Unassigned</span>
                        ) : (
                          stu.groupIds.map((gId) => {
                            const grp = db.groups.find((g) => g.id === gId);
                            return (
                              <span
                                key={gId}
                                className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-semibold"
                              >
                                {grp?.code || gId}
                              </span>
                            );
                          })
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => onViewQrCard(stu.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg font-mono text-xs font-semibold transition-colors"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>{stu.qrToken}</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          stu.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {stu.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-end">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => onViewProfile(stu.id)}
                          className="p-2 text-slate-600 hover:bg-slate-200/70 rounded-lg"
                          title="Open Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onViewQrCard(stu.id)}
                          className="p-2 text-emerald-700 hover:bg-emerald-50 rounded-lg"
                          title="QR ID Card"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onQuickPay(stu.id)}
                          className="p-2 text-blue-700 hover:bg-blue-50 rounded-lg"
                          title="Record Payment"
                        >
                          <CreditCard className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEditStudent(stu)}
                          className="p-2 text-slate-600 hover:bg-slate-200/70 rounded-lg"
                          title="Edit Student"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onArchiveOrDelete(stu.id, false)}
                          className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"
                          title={stu.status === 'Active' ? 'Archive Student' : 'Restore Student'}
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        {role === 'admin' && (
                          <button
                            onClick={() => onArchiveOrDelete(stu.id, true)}
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                            title="Delete Permanently"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STUDENT REGISTRATION / EDIT MODAL
// ============================================================================
function StudentFormModal({ db, editingStudent, onClose, onSave }) {
  const autoId = `IITL-2026-${String(db.students.length + 1).padStart(3, '0')}`;
  const [form, setForm] = useState({
    id: editingStudent?.id || autoId,
    fullName: editingStudent?.fullName || '',
    dob: editingStudent?.dob || '2004-01-01',
    gender: editingStudent?.gender || 'Female',
    phone: editingStudent?.phone || '',
    guardianPhone: editingStudent?.guardianPhone || '',
    email: editingStudent?.email || '',
    address: editingStudent?.address || 'Chlef, Algeria',
    preferredLanguage: editingStudent?.preferredLanguage || 'English',
    level: editingStudent?.level || 'A1',
    registrationDate: editingStudent?.registrationDate || TODAY_STR,
    groupIds: editingStudent?.groupIds || [],
    notes: editingStudent?.notes || ''
  });

  const toggleGroup = (gId) => {
    setForm((prev) => ({
      ...prev,
      groupIds: prev.groupIds.includes(gId)
        ? prev.groupIds.filter((id) => id !== gId)
        : [...prev.groupIds, gId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) return;
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">
              {editingStudent ? 'Edit Student Record' : 'New Student Registration'}
            </h3>
            <p className="text-xs text-emerald-400">
              {editingStudent
                ? `Student ID: ${editingStudent.id}`
                : 'A secure QR Identification Card will be generated automatically upon saving.'}
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Student ID (Auto-Generated)
              </label>
              <input
                type="text"
                value={form.id}
                readOnly
                className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm font-mono text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="e.g., Amina Belhadj"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Date of Birth</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Gender (Optional)</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="0550 XX XX XX"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Guardian Phone (If Minor)
              </label>
              <input
                type="tel"
                value={form.guardianPhone}
                onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                placeholder="0661 XX XX XX"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="student@email.dz"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Address (Chlef District)
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Hay Bensouna, Chlef"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Preferred Language
              </label>
              <select
                value={form.preferredLanguage}
                onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              >
                <option value="English">English</option>
                <option value="French">French</option>
                <option value="German">German</option>
                <option value="Spanish">Spanish</option>
                <option value="Arabic">Arabic</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Language Level</label>
              <select
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
              >
                {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Multi-Group Enrollment Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Assign to Groups (Multiple allowed)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {db.groups.map((grp) => {
                const selected = form.groupIds.includes(grp.id);
                return (
                  <button
                    type="button"
                    key={grp.id}
                    onClick={() => toggleGroup(grp.id)}
                    className={`p-2.5 rounded-xl border text-start text-xs flex items-center justify-between transition-all ${
                      selected
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>
                      {grp.code} • {grp.name}
                    </span>
                    {selected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Additional Notes</label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Exam goals, schedule preferences, medical/guardian notes..."
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-sm"
            >
              {editingStudent ? 'Save Student Changes' : 'Register & Generate QR Card'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// PRINTABLE & DOWNLOADABLE QR STUDENT ID CARD MODAL
// ============================================================================
function QrIdCardModal({ db, studentId, t, onClose, onRegenerate }) {
  const student = db.students.find((s) => s.id === studentId);
  if (!student) return null;

  const handleDownloadPng = () => {
    const svgEl = document.getElementById('student-qr-svg');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    canvas.width = 480;
    canvas.height = 300;

    img.onload = () => {
      // Draw full branded ID card onto canvas for crisp PNG download
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 480, 72);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(0, 72, 480, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 78, 480, 222);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('INTERNATIONAL INSTITUTE OF TEACHING LANGUAGES', 20, 32);
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '12px sans-serif';
      ctx.fillText('CHLEF, ALGERIA • OFFICIAL STUDENT ID CARD', 20, 52);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(student.fullName, 20, 118);

      ctx.fillStyle = '#475569';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`ID: ${student.id}`, 20, 146);
      ctx.fillText(`Language: ${student.preferredLanguage} (${student.level})`, 20, 172);
      ctx.fillText(`Token: ${student.qrToken}`, 20, 198);
      ctx.font = '11px sans-serif';
      ctx.fillText('Scan at reception for attendance & billing', 20, 265);

      ctx.drawImage(img, 325, 102, 130, 130);

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${student.id}_QR_Card.png`;
      link.href = pngUrl;
      link.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between print:hidden">
          <span className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <QrCode className="w-4 h-4 text-emerald-600" />
            Student Identification & QR Pass
          </span>
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable ID Card Surface */}
        <div className="p-6">
          <div className="rounded-2xl overflow-hidden border-2 border-slate-900 shadow-xl bg-white">
            {/* Card Header */}
            <div className="bg-slate-900 text-white p-4 border-b-4 border-emerald-500 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{db.settings.logoEmoji}</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-white">
                    {db.settings.instituteName}
                  </h4>
                  <p className="text-[11px] text-emerald-400 font-semibold">
                    Chlef, Algeria • Official Student Pass
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded uppercase">
                {student.status}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-5 flex items-center justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${student.photoColor} text-white font-extrabold text-base flex items-center justify-center shadow`}
                  >
                    {student.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 leading-tight">
                      {student.fullName}
                    </h3>
                    <p className="text-xs font-mono font-bold text-emerald-700">{student.id}</p>
                  </div>
                </div>

                <div className="pt-1 space-y-1 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">Track:</span>{' '}
                    {student.preferredLanguage} • Level {student.level}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Registered:</span>{' '}
                    {student.registrationDate}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    Token: <strong className="text-slate-800">{student.qrToken}</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center shrink-0">
                <QrCodeGraphic id="student-qr-svg" token={student.qrToken} size={124} />
                <span className="text-[10px] font-mono text-slate-400 mt-1">
                  SECURE ID TOKEN
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              Privacy Protected: QR code stores only an encrypted identification reference, never personal phone or financial data.
            </span>
          </p>
        </div>

        {/* Card Action Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <button
            onClick={onRegenerate}
            className="px-3 py-2 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.regenerateQr}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPng}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadPng}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.printCard}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STUDENT COMPREHENSIVE PROFILE DRAWER
// ============================================================================
function StudentProfileDrawer({
  db,
  studentId,
  t,
  onClose,
  onOpenQrCard,
  onEdit,
  onQuickPay
}) {
  const [tab, setTab] = useState('overview');
  const student = db.students.find((s) => s.id === studentId);
  if (!student) return null;

  const studentAttendance = db.attendance.filter((a) => a.studentId === student.id);
  const studentPayments = db.payments.filter((p) => p.studentId === student.id);
  const presentCount = studentAttendance.filter(
    (a) => a.status === 'Present' || a.status === 'Late'
  ).length;
  const attendanceRate =
    studentAttendance.length > 0
      ? Math.round((presentCount / studentAttendance.length) * 100)
      : 100;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex justify-end">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col overflow-hidden animate-slide-left">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${student.photoColor} text-white font-extrabold text-xl flex items-center justify-center shadow-lg`}
            >
              {student.fullName
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold">{student.fullName}</h3>
                <span className="px-2 py-0.5 text-xs bg-emerald-600 rounded-full font-semibold">
                  {student.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono mt-1">
                {student.id} • QR: {student.qrToken}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-6 border-b border-slate-200 flex gap-6 bg-slate-50">
          {[
            { id: 'overview', label: 'Personal & Groups' },
            { id: 'attendance', label: `Attendance (${studentAttendance.length})` },
            { id: 'payments', label: `Payments (${studentPayments.length})` }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`py-3 text-xs font-bold border-b-2 transition-colors ${
                tab === item.id
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500">Attendance Rate</p>
                  <p className="text-xl font-extrabold text-emerald-700 mt-1">{attendanceRate}%</p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500">Enrolled Groups</p>
                  <p className="text-xl font-extrabold text-slate-900 mt-1">
                    {student.groupIds.length}
                  </p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500">Total Paid</p>
                  <p className="text-xl font-extrabold text-blue-700 mt-1">
                    {formatDZD(
                      studentPayments.reduce((acc, p) => acc + Number(p.amountPaid), 0)
                    )}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 text-sm">
                <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2">
                  Personal & Contact Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-xs text-slate-400 block">Phone Number</span>
                    <span className="font-semibold">{student.phone}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Guardian Phone</span>
                    <span className="font-semibold">{student.guardianPhone || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Email</span>
                    <span className="font-semibold">{student.email || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Address</span>
                    <span className="font-semibold">{student.address || 'Chlef'}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Date of Birth</span>
                    <span className="font-semibold">{student.dob}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Primary Language & Level</span>
                    <span className="font-semibold">
                      {student.preferredLanguage} ({student.level})
                    </span>
                  </div>
                </div>
                {student.notes && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-xs text-slate-400 block">Administrative Notes</span>
                    <p className="text-slate-700 text-xs mt-1">{student.notes}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-sm text-slate-900">Assigned Study Groups</h4>
                {student.groupIds.map((gId) => {
                  const grp = db.groups.find((g) => g.id === gId);
                  if (!grp) return null;
                  return (
                    <div
                      key={gId}
                      className="p-3.5 bg-emerald-50/60 border border-emerald-200 rounded-xl flex items-center justify-between"
                    >
                      <div>
                        <p className="font-bold text-sm text-slate-900">
                          {grp.name} ({grp.code})
                        </p>
                        <p className="text-xs text-slate-600">
                          {grp.schedule} • Fee: {formatDZD(grp.monthlyFee)}/mo
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-white text-emerald-800 text-xs font-bold rounded-lg border border-emerald-200">
                        {grp.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'attendance' && (
            <div className="space-y-3">
              {studentAttendance.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">
                  No attendance records recorded yet.
                </p>
              ) : (
                studentAttendance.map((att) => {
                  const grp = db.groups.find((g) => g.id === att.groupId);
                  const ses = db.sessions.find((s) => s.id === att.sessionId);
                  return (
                    <div
                      key={att.id}
                      className="p-3.5 border border-slate-200 rounded-xl flex items-center justify-between"
                    >
                      <div>
                        <p className="font-bold text-sm text-slate-900">
                          {grp?.name || att.groupId}
                        </p>
                        <p className="text-xs text-slate-500">
                          {ses?.title || att.sessionId} • {att.date} at {att.timestamp} ({att.method})
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          att.status === 'Present'
                            ? 'bg-emerald-100 text-emerald-800'
                            : att.status === 'Late'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {att.status}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'payments' && (
            <div className="space-y-3">
              {studentPayments.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">
                  No payments recorded for this student yet.
                </p>
              ) : (
                studentPayments.map((pay) => {
                  const grp = db.groups.find((g) => g.id === pay.groupId);
                  const remaining = Math.max(0, pay.totalDue - pay.amountPaid);
                  return (
                    <div
                      key={pay.id}
                      className="p-4 border border-slate-200 rounded-xl flex items-center justify-between"
                    >
                      <div>
                        <p className="font-bold text-sm text-slate-900">
                          {grp?.name || pay.groupId} • Month: {pay.month}
                        </p>
                        <p className="text-xs text-slate-500">
                          Receipt: {pay.id} • Covered: {pay.sessionsCovered}/{pay.sessionsTotal}{' '}
                          sessions
                        </p>
                      </div>
                      <div className="text-end">
                        <p className="font-extrabold text-sm text-emerald-700">
                          {formatDZD(pay.amountPaid)}
                        </p>
                        {remaining > 0 ? (
                          <span className="text-xs font-semibold text-amber-600">
                            Remaining: {formatDZD(remaining)}
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-emerald-600">Paid in Full</span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-between gap-2">
          <button
            onClick={() => onOpenQrCard(student.id)}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold flex items-center gap-2"
          >
            <QrCode className="w-4 h-4 text-emerald-400" />
            <span>QR ID Card</span>
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(student)}
              className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold"
            >
              Edit Profile
            </button>
            <button
              onClick={() => onQuickPay(student.id)}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold"
            >
              + Record Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 3: TEACHER MANAGEMENT
// ============================================================================
function TeachersModule({ db, t, role, onAddTeacher, onEditTeacher, onDeleteTeacher }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.teachers}</h2>
          <p className="text-sm text-slate-500">
            Manage language instructors, assigned groups, teaching schedules, and enrolled student loads.
          </p>
        </div>
        <button
          onClick={onAddTeacher}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add Teacher</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {db.teachers.map((tch) => {
          const assignedGroups = db.groups.filter((g) => g.teacherId === tch.id);
          const totalStudents = db.students.filter(
            (s) =>
              s.status === 'Active' &&
              s.groupIds.some((gId) => assignedGroups.some((ag) => ag.id === gId))
          ).length;

          return (
            <div
              key={tch.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-emerald-400 font-bold text-lg flex items-center justify-center">
                      {tch.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{tch.name}</h3>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {tch.languages.map((l) => (
                          <span
                            key={l}
                            className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-xs font-bold"
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditTeacher(tch)}
                      className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {role === 'admin' && (
                      <button
                        onClick={() => onDeleteTeacher(tch.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-500 mt-3">{tch.bio}</p>

                <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{tch.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{tch.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Rate/Session:</span>{' '}
                    <strong>{formatDZD(tch.sessionRate)}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Active Students:</span>{' '}
                    <strong>{totalStudents}</strong>
                  </div>
                </div>
              </div>

              {/* Assigned Groups & Schedule */}
              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-bold text-slate-700 mb-2">
                  Assigned Groups & Teaching Schedule ({assignedGroups.length})
                </p>
                {assignedGroups.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No groups assigned yet.</p>
                ) : (
                  <div className="space-y-1.5">
                    {assignedGroups.map((g) => (
                      <div
                        key={g.id}
                        className="px-3 py-2 bg-slate-50 rounded-lg flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-slate-800">
                          {g.code} ({g.name})
                        </span>
                        <span className="text-slate-500">{g.schedule}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TeacherFormModal({ editingTeacher, onClose, onSave }) {
  const [form, setForm] = useState({
    name: editingTeacher?.name || '',
    languages: editingTeacher?.languages?.join(', ') || 'English',
    phone: editingTeacher?.phone || '',
    email: editingTeacher?.email || '',
    sessionRate: editingTeacher?.sessionRate || 2000,
    status: editingTeacher?.status || 'Active',
    bio: editingTeacher?.bio || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      ...form,
      languages: form.languages
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      sessionRate: Number(form.sessionRate) || 1800
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center">
          <h3 className="font-bold">{editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Prof. Rachid Hamidi"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Languages (comma separated)
              </label>
              <input
                type="text"
                value={form.languages}
                onChange={(e) => setForm({ ...form, languages: e.target.value })}
                placeholder="English, French"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Session Rate (DZD)
              </label>
              <input
                type="number"
                value={form.sessionRate}
                onChange={(e) => setForm({ ...form, sessionRate: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Qualifications / Bio</label>
            <textarea
              rows={2}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-xl"
            >
              Save Teacher
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 4: GROUP MANAGEMENT & DEDICATED GROUP WORKSPACE
// ============================================================================
function GroupsModule({
  db,
  setDb,
  t,
  role,
  selectedGroupId,
  setSelectedGroupId,
  onOpenCreateGroup,
  onOpenEditGroup,
  recordAttendance,
  logActivity,
  notify,
  onOpenStudent
}) {
  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('All');

  // If a specific group is opened, render its Dedicated Management Workspace
  const activeGroup = db.groups.find((g) => g.id === selectedGroupId);
  if (activeGroup) {
    return (
      <GroupWorkspaceView
        db={db}
        setDb={setDb}
        group={activeGroup}
        onBack={() => setSelectedGroupId(null)}
        recordAttendance={recordAttendance}
        logActivity={logActivity}
        notify={notify}
        onOpenStudent={onOpenStudent}
      />
    );
  }

  const filteredGroups = db.groups.filter((g) => {
    const q = search.toLowerCase();
    const matchesQ =
      !q || g.name.toLowerCase().includes(q) || g.code.toLowerCase().includes(q);
    const matchesL = langFilter === 'All' || g.language === langFilter;
    return matchesQ && matchesL;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.groups}</h2>
          <p className="text-sm text-slate-500">
            Click any group card to open its dedicated roster, attendance sheet, payment status, and sessions.
          </p>
        </div>
        <button
          onClick={onOpenCreateGroup}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Create Group</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search group name or code..."
            className="w-full ps-9 pe-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
          />
        </div>
        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
        >
          <option value="All">All Languages</option>
          <option value="English">English</option>
          <option value="French">French</option>
          <option value="German">German</option>
          <option value="Spanish">Spanish</option>
          <option value="Arabic">Arabic</option>
        </select>
      </div>

      {/* Group Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredGroups.map((grp) => {
          const teacher = db.teachers.find((tch) => tch.id === grp.teacherId);
          const enrolled = db.students.filter(
            (s) => s.status === 'Active' && s.groupIds.includes(grp.id)
          );

          return (
            <div
              key={grp.id}
              onClick={() => setSelectedGroupId(grp.id)}
              className="bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all p-5 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-slate-900 text-white font-mono text-xs font-bold rounded-lg">
                    {grp.code}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        grp.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {grp.status}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenEditGroup(grp);
                      }}
                      className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {grp.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {grp.language} • Level <strong>{grp.level}</strong> • {grp.sessionsPerMonth}{' '}
                  sessions/mo
                </p>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl">
                  <p>
                    <span className="text-slate-400">Instructor:</span>{' '}
                    <strong className="text-slate-800">{teacher?.name || 'Unassigned'}</strong>
                  </p>
                  <p>
                    <span className="text-slate-400">Schedule:</span> {grp.schedule}
                  </p>
                  <p>
                    <span className="text-slate-400">Monthly Fee:</span>{' '}
                    <strong className="text-emerald-700">{formatDZD(grp.monthlyFee)}</strong>
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">
                  {enrolled.length} Enrolled Students
                </span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  Open Workspace <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// DEDICATED GROUP WORKSPACE PAGE
// ============================================================================
function GroupWorkspaceView({
  db,
  setDb,
  group,
  onBack,
  recordAttendance,
  logActivity,
  notify,
  onOpenStudent
}) {
  const teacher = db.teachers.find((t) => t.id === group.teacherId);
  const enrolledStudents = db.students.filter(
    (s) => s.status === 'Active' && s.groupIds.includes(group.id)
  );
  const availableStudents = db.students.filter(
    (s) => s.status === 'Active' && !s.groupIds.includes(group.id)
  );
  const groupSessions = db.sessions.filter((ses) => ses.groupId === group.id);

  const [selectedSessionId, setSelectedSessionId] = useState(
    groupSessions[0]?.id || ''
  );
  const [studentToEnroll, setStudentToEnroll] = useState('');

  const handleEnrollStudent = () => {
    if (!studentToEnroll) return;
    setDb((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentToEnroll ? { ...s, groupIds: [...s.groupIds, group.id] } : s
      )
    }));
    const stu = db.students.find((s) => s.id === studentToEnroll);
    logActivity('Student Added to Group', `${stu?.fullName} added to ${group.code}`, 'group');
    notify(`Added ${stu?.fullName} to ${group.code}`);
    setStudentToEnroll('');
  };

  const handleRemoveStudent = (studentId) => {
    setDb((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId
          ? { ...s, groupIds: s.groupIds.filter((id) => id !== group.id) }
          : s
      )
    }));
    notify('Student removed from group');
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <button
          onClick={onBack}
          className="text-xs font-bold text-slate-500 hover:text-emerald-700 flex items-center gap-1 mb-3"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Groups</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 bg-slate-900 text-white font-mono text-xs font-bold rounded-lg">
                {group.code}
              </span>
              <h2 className="text-2xl font-bold text-slate-900">{group.name}</h2>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Teacher: <strong>{teacher?.name}</strong> • {group.schedule} •{' '}
              {group.sessionsPerMonth} sessions/month • Fee: {formatDZD(group.monthlyFee)}
            </p>
          </div>

          {/* Add Student to Group Quick Selector */}
          <div className="flex items-center gap-2">
            <select
              value={studentToEnroll}
              onChange={(e) => setStudentToEnroll(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium min-w-[200px]"
            >
              <option value="">+ Enroll existing student...</option>
              {availableStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.fullName} ({s.id})
                </option>
              ))}
            </select>
            <button
              onClick={handleEnrollStudent}
              disabled={!studentToEnroll}
              className="px-4 py-2 bg-emerald-600 disabled:opacity-40 text-white rounded-xl text-xs font-semibold"
            >
              Enroll
            </button>
          </div>
        </div>
      </div>

      {/* Session Selector for Quick Manual Attendance inside Group */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50/60">
          <div>
            <h3 className="font-bold text-slate-900">
              Enrolled Students Roster, Attendance & Payment Status ({enrolledStudents.length})
            </h3>
            <p className="text-xs text-slate-500">
              Select a session to mark attendance directly for enrolled students.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Active Session:</span>
            <select
              value={selectedSessionId}
              onChange={(e) => setSelectedSessionId(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold"
            >
              {groupSessions.length === 0 ? (
                <option value="">No sessions scheduled</option>
              ) : (
                groupSessions.map((ses) => (
                  <option key={ses.id} value={ses.id}>
                    {ses.date} — {ses.title}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                <th className="py-3 px-4 text-start">Student</th>
                <th className="py-3 px-4 text-start">Month Payment ({CURRENT_MONTH})</th>
                <th className="py-3 px-4 text-start">Session Attendance</th>
                <th className="py-3 px-4 text-end">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {enrolledStudents.map((stu) => {
                // Payment status for CURRENT_MONTH in this group
                const groupPays = db.payments.filter(
                  (p) =>
                    p.studentId === stu.id &&
                    p.groupId === group.id &&
                    p.month === CURRENT_MONTH
                );
                const paidSum = groupPays.reduce((acc, p) => acc + Number(p.amountPaid), 0);
                const balance = Math.max(0, group.monthlyFee - paidSum);

                // Attendance for selectedSessionId
                const attRecord = db.attendance.find(
                  (a) =>
                    a.studentId === stu.id &&
                    a.groupId === group.id &&
                    a.sessionId === selectedSessionId
                );

                return (
                  <tr key={stu.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => onOpenStudent(stu.id)}
                        className="font-bold text-slate-900 hover:text-emerald-700 text-start"
                      >
                        {stu.fullName}
                      </button>
                      <p className="text-xs font-mono text-slate-500">{stu.id}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      {balance === 0 ? (
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                          Paid ({formatDZD(paidSum)})
                        </span>
                      ) : paidSum > 0 ? (
                        <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold">
                          Partial • Due: {formatDZD(balance)}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold">
                          Unpaid ({formatDZD(group.monthlyFee)})
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {!selectedSessionId ? (
                        <span className="text-xs text-slate-400">Create a session first</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {['Present', 'Late', 'Absent', 'Excused'].map((st) => {
                            const active = attRecord?.status === st;
                            return (
                              <button
                                key={st}
                                onClick={() =>
                                  recordAttendance({
                                    studentId: stu.id,
                                    groupId: group.id,
                                    sessionId: selectedSessionId,
                                    status: st,
                                    method: 'Manual'
                                  })
                                }
                                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                                  active
                                    ? st === 'Present'
                                      ? 'bg-emerald-600 text-white border-emerald-600'
                                      : st === 'Late'
                                      ? 'bg-amber-500 text-white border-amber-500'
                                      : st === 'Absent'
                                      ? 'bg-rose-600 text-white border-rose-600'
                                      : 'bg-blue-600 text-white border-blue-600'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                {st}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-end">
                      <button
                        onClick={() => handleRemoveStudent(stu.id)}
                        className="text-xs text-rose-600 hover:underline font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function GroupFormModal({ db, editingGroup, onClose, onSave }) {
  const [form, setForm] = useState({
    code: editingGroup?.code || 'ENG-A1-NEW',
    name: editingGroup?.name || '',
    language: editingGroup?.language || 'English',
    level: editingGroup?.level || 'A1',
    teacherId: editingGroup?.teacherId || db.teachers[0]?.id || '',
    schedule: editingGroup?.schedule || 'Sat & Tue • 10:00 - 12:00',
    sessionsPerMonth: editingGroup?.sessionsPerMonth || db.settings.defaultSessionsPerMonth,
    monthlyFee: editingGroup?.monthlyFee || db.settings.defaultMonthlyFee,
    status: editingGroup?.status || 'Active'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      ...form,
      sessionsPerMonth: Number(form.sessionsPerMonth) || 4,
      monthlyFee: Number(form.monthlyFee) || 4500
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center">
          <h3 className="font-bold">{editingGroup ? 'Edit Group' : 'Create Study Group'}</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Group Code *</label>
              <input
                required
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Group Name *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., English Conversation B2"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Language</label>
              <select
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              >
                {['English', 'French', 'German', 'Spanish', 'Arabic'].map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Level</label>
              <select
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              >
                {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sessions/Mo</label>
              <input
                type="number"
                min={1}
                max={30}
                value={form.sessionsPerMonth}
                onChange={(e) => setForm({ ...form, sessionsPerMonth: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Assigned Teacher</label>
              <select
                value={form.teacherId}
                onChange={(e) => setForm({ ...form, teacherId: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              >
                {db.teachers.map((tch) => (
                  <option key={tch.id} value={tch.id}>
                    {tch.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Monthly Fee (DZD)
              </label>
              <input
                type="number"
                value={form.monthlyFee}
                onChange={(e) => setForm({ ...form, monthlyFee: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Weekly Schedule</label>
            <input
              type="text"
              value={form.schedule}
              onChange={(e) => setForm({ ...form, schedule: e.target.value })}
              placeholder="Sun & Wed • 14:00 - 16:00"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-xl"
            >
              Save Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 5: ATTENDANCE MANAGEMENT (DUAL MODE: QR SCANNER + MANUAL ROSTER)
// ============================================================================
function AttendanceModule({ db, t, recordAttendance, notify }) {
  const [mode, setMode] = useState('qr'); // 'qr' | 'manual' | 'history'

  // Method A: QR Scanner States
  const [qrInput, setQrInput] = useState('');
  const [scannedStudent, setScannedStudent] = useState(null);
  const [selectedQrGroupId, setSelectedQrGroupId] = useState('');
  const [selectedQrSessionId, setSelectedQrSessionId] = useState('');

  // Method B: Manual Group Roster States
  const [manualGroupId, setManualGroupId] = useState(db.groups[0]?.id || '');
  const manualGroupSessions = db.sessions.filter((s) => s.groupId === manualGroupId);
  const [manualSessionId, setManualSessionId] = useState(manualGroupSessions[0]?.id || '');

  useEffect(() => {
    const firstSes = db.sessions.find((s) => s.groupId === manualGroupId);
    setManualSessionId(firstSes?.id || '');
  }, [manualGroupId, db.sessions]);

  // History Filters
  const [histGroupFilter, setHistGroupFilter] = useState('All');
  const [histTeacherFilter, setHistTeacherFilter] = useState('All');

  const handleLookupQr = (tokenOrId) => {
    const clean = tokenOrId.trim().toLowerCase();
    if (!clean) return;
    const found = db.students.find(
      (s) =>
        s.qrToken.toLowerCase() === clean ||
        s.id.toLowerCase() === clean
    );
    if (!found) {
      notify('Invalid or revoked QR Token / Student ID.', 'error');
      setScannedStudent(null);
      return;
    }
    if (found.status !== 'Active') {
      notify(`Student ${found.fullName} is currently Archived.`, 'warning');
    }
    setScannedStudent(found);
    const defaultGrp = found.groupIds[0] || '';
    setSelectedQrGroupId(defaultGrp);
    const defaultSes = db.sessions.find((ses) => ses.groupId === defaultGrp);
    setSelectedQrSessionId(defaultSes?.id || '');
  };

  const handleConfirmQrCheckIn = () => {
    if (!scannedStudent || !selectedQrGroupId || !selectedQrSessionId) {
      notify('Please select both Group and Session before checking in.', 'warning');
      return;
    }
    const res = recordAttendance({
      studentId: scannedStudent.id,
      groupId: selectedQrGroupId,
      sessionId: selectedQrSessionId,
      status: 'Present',
      method: 'QR Scan'
    });
    if (res.ok) {
      setQrInput('');
    }
  };

  const manualStudents = db.students.filter(
    (s) => s.status === 'Active' && s.groupIds.includes(manualGroupId)
  );

  const handleMarkAllPresent = () => {
    if (!manualSessionId) return;
    manualStudents.forEach((stu) => {
      recordAttendance({
        studentId: stu.id,
        groupId: manualGroupId,
        sessionId: manualSessionId,
        status: 'Present',
        method: 'Manual'
      });
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.attendance}</h2>
          <p className="text-sm text-slate-500">
            Fast QR badge check-in at reception or full group roster attendance tracking.
          </p>
        </div>

        <div className="inline-flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs self-start">
          <button
            onClick={() => setMode('qr')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              mode === 'qr'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ScanLine className="w-4 h-4" />
            <span>Method A: QR Scan</span>
          </button>
          <button
            onClick={() => setMode('manual')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              mode === 'manual'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Method B: Group Roster</span>
          </button>
          <button
            onClick={() => setMode('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              mode === 'history'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Attendance Logs ({db.attendance.length})</span>
          </button>
        </div>
      </div>

      {/* METHOD A: QR SCANNER WORKSPACE */}
      {mode === 'qr' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Scanner Input & Quick Student Pass Simulator */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Reception QR Badge Scanner</h3>
                <p className="text-xs text-slate-500">
                  Use a handheld USB/webcam QR scanner or click a demo student badge below to simulate an instant scan.
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLookupQr(qrInput);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                autoFocus
                value={qrInput}
                onChange={(e) => setQrInput(e.target.value)}
                placeholder="Scan QR Token (e.g., IITL-QR-89A4F2C) or Student ID..."
                className="flex-1 px-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 rounded-xl text-sm font-mono outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl"
              >
                Identify
              </button>
            </form>

            {/* Instant One-Click QR Badge Simulator for Reception Testing */}
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                Quick-Test Student QR Passes (Click to Simulate Scan):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {db.students
                  .filter((s) => s.status === 'Active')
                  .map((stu) => (
                    <button
                      key={stu.id}
                      type="button"
                      onClick={() => {
                        setQrInput(stu.qrToken);
                        handleLookupQr(stu.qrToken);
                      }}
                      className="p-2.5 bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 rounded-xl text-start flex items-center justify-between transition-all"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{stu.fullName}</p>
                        <p className="text-[11px] font-mono text-emerald-700">{stu.qrToken}</p>
                      </div>
                      <ScanLine className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* Right: Identified Student Card & 1-Click Check-in */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
            {!scannedStudent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                <ScanLine className="w-14 h-14 mb-3 text-slate-300" />
                <p className="font-semibold text-slate-600">Awaiting Student QR Scan</p>
                <p className="text-xs max-w-xs mt-1">
                  Scan a student card on the left to verify enrollment and mark attendance in one click.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${scannedStudent.photoColor} text-white font-extrabold text-xl flex items-center justify-center shadow`}
                  >
                    {scannedStudent.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase px-2 py-0.5 bg-emerald-600 text-white rounded-full">
                      Verified Student
                    </span>
                    <h4 className="text-xl font-extrabold text-slate-900 mt-1">
                      {scannedStudent.fullName}
                    </h4>
                    <p className="text-xs font-mono text-slate-600">
                      {scannedStudent.id} • {scannedStudent.preferredLanguage} ({scannedStudent.level})
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      1. Select Enrolled Group
                    </label>
                    <select
                      value={selectedQrGroupId}
                      onChange={(e) => {
                        setSelectedQrGroupId(e.target.value);
                        const ses = db.sessions.find((s) => s.groupId === e.target.value);
                        setSelectedQrSessionId(ses?.id || '');
                      }}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold"
                    >
                      {scannedStudent.groupIds.map((gId) => {
                        const grp = db.groups.find((g) => g.id === gId);
                        return (
                          <option key={gId} value={gId}>
                            {grp?.code} — {grp?.name} ({grp?.schedule})
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      2. Select Session
                    </label>
                    <select
                      value={selectedQrSessionId}
                      onChange={(e) => setSelectedQrSessionId(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold"
                    >
                      {db.sessions
                        .filter((s) => s.groupId === selectedQrGroupId)
                        .map((ses) => (
                          <option key={ses.id} value={ses.id}>
                            {ses.date} ({ses.startTime}) — {ses.title}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleConfirmQrCheckIn}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Confirm & Mark Present</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* METHOD B: MANUAL GROUP ROSTER ATTENDANCE */}
      {mode === 'manual' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Select Group
                </label>
                <select
                  value={manualGroupId}
                  onChange={(e) => setManualGroupId(e.target.value)}
                  className="px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm font-semibold"
                >
                  {db.groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.code} — {g.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Select Session
                </label>
                <select
                  value={manualSessionId}
                  onChange={(e) => setManualSessionId(e.target.value)}
                  className="px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm font-semibold"
                >
                  {manualGroupSessions.map((ses) => (
                    <option key={ses.id} value={ses.id}>
                      {ses.date} • {ses.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleMarkAllPresent}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark All Present</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {manualStudents.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No active students enrolled in this group.
              </div>
            ) : (
              manualStudents.map((stu) => {
                const record = db.attendance.find(
                  (a) =>
                    a.studentId === stu.id &&
                    a.groupId === manualGroupId &&
                    a.sessionId === manualSessionId
                );

                return (
                  <div
                    key={stu.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stu.photoColor} text-white font-bold text-xs flex items-center justify-center`}
                      >
                        {stu.fullName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-900">{stu.fullName}</p>
                        <p className="text-xs font-mono text-slate-500">
                          {stu.id} • {stu.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {['Present', 'Late', 'Absent', 'Excused'].map((statusOption) => {
                        const active = record?.status === statusOption;
                        return (
                          <button
                            key={statusOption}
                            onClick={() =>
                              recordAttendance({
                                studentId: stu.id,
                                groupId: manualGroupId,
                                sessionId: manualSessionId,
                                status: statusOption,
                                method: 'Manual'
                              })
                            }
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                              active
                                ? statusOption === 'Present'
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                  : statusOption === 'Late'
                                  ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                                  : statusOption === 'Absent'
                                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                                  : 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {statusOption}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ATTENDANCE HISTORY & FILTERS */}
      {mode === 'history' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-wrap gap-3 bg-slate-50">
            <select
              value={histGroupFilter}
              onChange={(e) => setHistGroupFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold"
            >
              <option value="All">All Groups</option>
              {db.groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.code} - {g.name}
                </option>
              ))}
            </select>
            <select
              value={histTeacherFilter}
              onChange={(e) => setHistTeacherFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold"
            >
              <option value="All">All Teachers</option>
              {db.teachers.map((tch) => (
                <option key={tch.id} value={tch.id}>
                  {tch.name}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                  <th className="py-3 px-4 text-start">Date & Time</th>
                  <th className="py-3 px-4 text-start">Student</th>
                  <th className="py-3 px-4 text-start">Group</th>
                  <th className="py-3 px-4 text-start">Session</th>
                  <th className="py-3 px-4 text-start">Method</th>
                  <th className="py-3 px-4 text-end">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {db.attendance
                  .filter((att) => {
                    const grp = db.groups.find((g) => g.id === att.groupId);
                    const matchG = histGroupFilter === 'All' || att.groupId === histGroupFilter;
                    const matchT =
                      histTeacherFilter === 'All' || grp?.teacherId === histTeacherFilter;
                    return matchG && matchT;
                  })
                  .map((att) => {
                    const stu = db.students.find((s) => s.id === att.studentId);
                    const grp = db.groups.find((g) => g.id === att.groupId);
                    const ses = db.sessions.find((s) => s.id === att.sessionId);
                    return (
                      <tr key={att.id}>
                        <td className="py-3 px-4 text-xs font-mono text-slate-600">
                          {att.date} • {att.timestamp}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {stu?.fullName || att.studentId}
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold">{grp?.code}</td>
                        <td className="py-3 px-4 text-xs text-slate-600">{ses?.title}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-medium">
                            {att.method}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-end">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              att.status === 'Present'
                                ? 'bg-emerald-100 text-emerald-800'
                                : att.status === 'Late'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {att.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 6: PAYMENT MANAGEMENT & RECEIPTS
// ============================================================================
function PaymentsModule({
  db,
  setDb,
  t,
  role,
  preselectedStudentId,
  onClearPreselected,
  onRecordPayment,
  onViewReceipt,
  logActivity,
  notify
}) {
  const [lookupQuery, setLookupQuery] = useState(preselectedStudentId || '');
  const [selectedStudent, setSelectedStudent] = useState(() =>
    preselectedStudentId
      ? db.students.find((s) => s.id === preselectedStudentId) || null
      : null
  );
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [paymentMonth, setPaymentMonth] = useState(CURRENT_MONTH);
  const [amountPaid, setAmountPaid] = useState('');
  const [sessionsCovered, setSessionsCovered] = useState(4);
  const [method, setMethod] = useState('Cash (Espèces)');
  const [note, setNote] = useState('');
  const [filterView, setFilterView] = useState('all'); // 'all' | 'unpaid'

  useEffect(() => {
    if (preselectedStudentId) {
      const stu = db.students.find((s) => s.id === preselectedStudentId);
      if (stu) {
        setSelectedStudent(stu);
        setLookupQuery(stu.id);
        const firstGrp = stu.groupIds[0] || '';
        setSelectedGroupId(firstGrp);
        const grp = db.groups.find((g) => g.id === firstGrp);
        if (grp) {
          setAmountPaid(String(grp.monthlyFee));
          setSessionsCovered(grp.sessionsPerMonth);
        }
      }
      onClearPreselected();
    }
  }, [preselectedStudentId]);

  const handleFindStudent = (qText) => {
    const q = qText.trim().toLowerCase();
    const stu = db.students.find(
      (s) =>
        s.id.toLowerCase() === q ||
        s.qrToken.toLowerCase() === q ||
        s.fullName.toLowerCase().includes(q)
    );
    if (!stu) {
      notify('No student matched that QR Token, ID, or Name.', 'error');
      return;
    }
    setSelectedStudent(stu);
    const firstGrp = stu.groupIds[0] || '';
    setSelectedGroupId(firstGrp);
    const grp = db.groups.find((g) => g.id === firstGrp);
    if (grp) {
      setAmountPaid(String(grp.monthlyFee));
      setSessionsCovered(grp.sessionsPerMonth);
    }
  };

  const activeGroup = db.groups.find((g) => g.id === selectedGroupId);

  // Existing payments for this student + group + month
  const existingPaidForMonth = useMemo(() => {
    if (!selectedStudent || !selectedGroupId) return 0;
    return db.payments
      .filter(
        (p) =>
          p.studentId === selectedStudent.id &&
          p.groupId === selectedGroupId &&
          p.month === paymentMonth
      )
      .reduce((sum, p) => sum + Number(p.amountPaid), 0);
  }, [db.payments, selectedStudent, selectedGroupId, paymentMonth]);

  const totalDue = activeGroup ? Number(activeGroup.monthlyFee) : 0;
  const remainingBefore = Math.max(0, totalDue - existingPaidForMonth);
  const remainingAfter = Math.max(0, remainingBefore - (Number(amountPaid) || 0));

  const handleSubmitPayment = (e) => {
    e.preventDefault();
    if (!selectedStudent || !activeGroup || Number(amountPaid) <= 0) return;

    onRecordPayment({
      studentId: selectedStudent.id,
      groupId: activeGroup.id,
      month: paymentMonth,
      totalDue: remainingBefore > 0 ? remainingBefore : totalDue,
      amountPaid: Number(amountPaid),
      sessionsTotal: activeGroup.sessionsPerMonth,
      sessionsCovered: Number(sessionsCovered),
      method,
      note
    });
    setAmountPaid('');
    setNote('');
  };

  // Compute Unpaid / Partially Paid Student Enrollments for CURRENT_MONTH
  const unpaidEnrollments = useMemo(() => {
    const list = [];
    db.students
      .filter((s) => s.status === 'Active')
      .forEach((stu) => {
        stu.groupIds.forEach((gId) => {
          const grp = db.groups.find((g) => g.id === gId);
          if (!grp) return;
          const paid = db.payments
            .filter(
              (p) =>
                p.studentId === stu.id && p.groupId === grp.id && p.month === CURRENT_MONTH
            )
            .reduce((sum, p) => sum + Number(p.amountPaid), 0);
          if (paid < grp.monthlyFee) {
            list.push({
              student: stu,
              group: grp,
              paid,
              remaining: grp.monthlyFee - paid
            });
          }
        });
      });
    return list;
  }, [db]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.payments}</h2>
          <p className="text-sm text-slate-500">
            Scan student QR or enter ID to process tuition payments, partial installments, and printable receipts.
          </p>
        </div>

        <div className="flex bg-white p-1 rounded-xl border border-slate-200 self-start">
          <button
            onClick={() => setFilterView('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
              filterView === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            Payment Desk & History
          </button>
          <button
            onClick={() => setFilterView('unpaid')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
              filterView === 'unpaid' ? 'bg-amber-600 text-white' : 'text-amber-700'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Unpaid / Partial ({unpaidEnrollments.length})</span>
          </button>
        </div>
      </div>

      {filterView === 'unpaid' ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 bg-amber-50/60">
            <h3 className="font-bold text-amber-950">
              Students with Unpaid or Partially Paid Balances ({CURRENT_MONTH})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                  <th className="py-3 px-4 text-start">Student</th>
                  <th className="py-3 px-4 text-start">Group</th>
                  <th className="py-3 px-4 text-start">Monthly Fee</th>
                  <th className="py-3 px-4 text-start">Paid</th>
                  <th className="py-3 px-4 text-start">Remaining</th>
                  <th className="py-3 px-4 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {unpaidEnrollments.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {item.student.fullName}{' '}
                      <span className="text-xs font-mono text-slate-400">({item.student.id})</span>
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold">{item.group.name}</td>
                    <td className="py-3 px-4">{formatDZD(item.group.monthlyFee)}</td>
                    <td className="py-3 px-4 text-emerald-700 font-semibold">
                      {formatDZD(item.paid)}
                    </td>
                    <td className="py-3 px-4 text-rose-600 font-bold">
                      {formatDZD(item.remaining)}
                    </td>
                    <td className="py-3 px-4 text-end">
                      <button
                        onClick={() => {
                          setSelectedStudent(item.student);
                          setSelectedGroupId(item.group.id);
                          setAmountPaid(String(item.remaining));
                          setSessionsCovered(
                            Math.max(
                              1,
                              Math.round(
                                (item.remaining / item.group.monthlyFee) *
                                  item.group.sessionsPerMonth
                              )
                            )
                          );
                          setFilterView('all');
                        }}
                        className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold"
                      >
                        Settle Balance
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Streamlined Payment Terminal */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-5">
            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              <span>New Tuition Payment</span>
            </h3>

            {/* Step 1: Lookup Student via QR or ID */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleFindStudent(lookupQuery);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={lookupQuery}
                onChange={(e) => setLookupQuery(e.target.value)}
                placeholder="Scan QR Token, Student ID, or Name..."
                className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold"
              >
                Load
              </button>
            </form>

            {selectedStudent && (
              <form onSubmit={handleSubmitPayment} className="space-y-4 pt-2 border-t border-slate-100">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-slate-900">{selectedStudent.fullName}</p>
                    <p className="text-xs font-mono text-emerald-800">{selectedStudent.id}</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 bg-white rounded-md text-slate-700">
                    {selectedStudent.groupIds.length} Groups
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Select Group *
                  </label>
                  <select
                    value={selectedGroupId}
                    onChange={(e) => {
                      setSelectedGroupId(e.target.value);
                      const grp = db.groups.find((g) => g.id === e.target.value);
                      if (grp) {
                        setAmountPaid(String(grp.monthlyFee));
                        setSessionsCovered(grp.sessionsPerMonth);
                      }
                    }}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-semibold"
                  >
                    {selectedStudent.groupIds.map((gId) => {
                      const grp = db.groups.find((g) => g.id === gId);
                      return (
                        <option key={gId} value={gId}>
                          {grp?.code} — {grp?.name} ({formatDZD(grp?.monthlyFee)})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Payment Month
                    </label>
                    <input
                      type="month"
                      value={paymentMonth}
                      onChange={(e) => setPaymentMonth(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Sessions Covered
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={sessionsCovered}
                      onChange={(e) => setSessionsCovered(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Amount Paid (DZD) *
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={amountPaid}
                      onChange={(e) => setAmountPaid(e.target.value)}
                      className="w-full px-3 py-2 border-2 border-emerald-500 rounded-xl text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Payment Method
                    </label>
                    <select
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
                    >
                      <option value="Cash (Espèces)">Cash (Espèces)</option>
                      <option value="CIB / Edahabia">CIB / Edahabia</option>
                      <option value="BaridiMob">BaridiMob</option>
                    </select>
                  </div>
                </div>

                {/* Live Auto-Calculated Summary Box */}
                <div className="p-3.5 bg-slate-900 text-white rounded-xl space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Monthly Group Tuition:</span>
                    <span className="font-bold">{formatDZD(totalDue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Already Paid ({paymentMonth}):</span>
                    <span className="text-emerald-400 font-bold">
                      {formatDZD(existingPaidForMonth)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-slate-700 text-sm">
                    <span className="text-slate-300">Remaining Balance After:</span>
                    <span
                      className={`font-extrabold ${
                        remainingAfter > 0 ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {formatDZD(remainingAfter)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md"
                >
                  Save Payment & Print Receipt
                </button>
              </form>
            )}
          </div>

          {/* Right: Recent Transactions Ledger */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Recent Payment Transactions</h3>
              <span className="text-xs text-slate-500">{db.payments.length} total receipts</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                    <th className="py-3 px-4 text-start">Receipt</th>
                    <th className="py-3 px-4 text-start">Student</th>
                    <th className="py-3 px-4 text-start">Group / Month</th>
                    <th className="py-3 px-4 text-start">Amount</th>
                    <th className="py-3 px-4 text-end">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {db.payments.map((pay) => {
                    const stu = db.students.find((s) => s.id === pay.studentId);
                    const grp = db.groups.find((g) => g.id === pay.groupId);
                    const bal = Math.max(0, pay.totalDue - pay.amountPaid);
                    return (
                      <tr key={pay.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs text-slate-600">{pay.id}</td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {stu?.fullName || pay.studentId}
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <span className="font-semibold">{grp?.code}</span> • {pay.month}
                          <span className="block text-slate-400">
                            {pay.sessionsCovered}/{pay.sessionsTotal} sessions
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-extrabold text-emerald-700">
                            {formatDZD(pay.amountPaid)}
                          </span>
                          {bal > 0 && (
                            <span className="block text-[11px] text-amber-600 font-semibold">
                              Due: {formatDZD(bal)}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-end">
                          <button
                            onClick={() => onViewReceipt(pay)}
                            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold inline-flex items-center gap-1"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Receipt</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PRINTABLE PAYMENT RECEIPT MODAL
// ============================================================================
function PaymentReceiptModal({ db, payment, onClose }) {
  const student = db.students.find((s) => s.id === payment.studentId);
  const group = db.groups.find((g) => g.id === payment.groupId);
  const balance = Math.max(0, payment.totalDue - payment.amountPaid);

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div className="p-6 space-y-4">
          <div className="text-center border-b border-dashed border-slate-300 pb-4">
            <span className="text-3xl">{db.settings.logoEmoji}</span>
            <h3 className="font-extrabold text-base text-slate-900 mt-1">
              {db.settings.instituteName}
            </h3>
            <p className="text-xs text-slate-500">{db.settings.instituteAddress}</p>
            <p className="text-xs text-slate-500">{db.settings.institutePhone}</p>
            <span className="inline-block mt-2 px-3 py-0.5 bg-slate-900 text-white text-xs font-mono font-bold rounded">
              OFFICIAL TUITION RECEIPT • {payment.id}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Date Issued:</span>
              <span className="font-bold text-slate-900">{payment.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Student Name:</span>
              <span className="font-bold text-slate-900">{student?.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Student ID:</span>
              <span className="font-mono font-bold text-slate-900">{student?.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Group & Language:</span>
              <span className="font-bold text-slate-900">
                {group?.name} ({group?.code})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Billing Month:</span>
              <span className="font-bold text-slate-900">{payment.month}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Sessions Covered:</span>
              <span className="font-bold text-slate-900">
                {payment.sessionsCovered} / {payment.sessionsTotal} sessions
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Method:</span>
              <span className="font-bold text-slate-900">{payment.method}</span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Amount Paid:</span>
              <span className="font-extrabold text-emerald-700">
                {formatDZD(payment.amountPaid)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Remaining Balance:</span>
              <span className="font-bold text-slate-900">{formatDZD(balance)}</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>Administration Stamp & Signature</span>
            <span className="px-2 py-1 border border-emerald-600 text-emerald-700 font-bold rounded rotate-[-4deg]">
              VERIFIED • IITL CHLEF
            </span>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-slate-100 border-t border-slate-200 flex justify-end gap-2 print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 7: SESSION MANAGEMENT (CONFIGURABLE SESSIONS & SCHEDULING)
// ============================================================================
function SessionsModule({ db, setDb, t, logActivity, notify }) {
  const [groupId, setGroupId] = useState(db.groups[0]?.id || '');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(TODAY_STR);
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('12:00');

  const handleAddSession = (e) => {
    e.preventDefault();
    if (!groupId || !title.trim()) return;
    const newSes = {
      id: 'SES-' + Date.now().toString(36).toUpperCase(),
      groupId,
      title,
      date,
      startTime,
      endTime,
      status: 'Upcoming'
    };
    setDb((prev) => ({
      ...prev,
      sessions: [newSes, ...prev.sessions]
    }));
    const grp = db.groups.find((g) => g.id === groupId);
    logActivity('Session Scheduled', `${title} (${grp?.code}) on ${date}`, 'session');
    notify('Session scheduled successfully');
    setTitle('');
  };

  const updateSessionStatus = (sesId, status) => {
    setDb((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === sesId ? { ...s, status } : s))
    }));
    notify(`Session marked as ${status}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">{t.sessions}</h2>
        <p className="text-sm text-slate-500">
          Schedule, reschedule, or cancel individual group sessions. Historical payments remain protected when default monthly sessions change.
        </p>
      </div>

      {/* Add Session Form */}
      <form
        onSubmit={handleAddSession}
        className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
      >
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1">Group</label>
          <select
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
          >
            {db.groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.code} — {g.name}
              </option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1">Session Topic / Title</label>
          <input
            required
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Session 3: Grammar & Speaking"
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl h-[38px]"
        >
          + Add Session
        </button>
      </form>

      {/* Sessions Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                <th className="py-3 px-4 text-start">Group</th>
                <th className="py-3 px-4 text-start">Session Title</th>
                <th className="py-3 px-4 text-start">Date & Time</th>
                <th className="py-3 px-4 text-start">Status</th>
                <th className="py-3 px-4 text-end">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {db.sessions.map((ses) => {
                const grp = db.groups.find((g) => g.id === ses.groupId);
                return (
                  <tr key={ses.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-mono font-bold text-xs">{grp?.code}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{ses.title}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      {ses.date} • {ses.startTime} - {ses.endTime}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          ses.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ses.status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {ses.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-end space-x-1.5">
                      <button
                        onClick={() => updateSessionStatus(ses.id, 'Completed')}
                        className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-semibold"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => updateSessionStatus(ses.id, 'Cancelled')}
                        className="px-2.5 py-1 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 8: FINANCIAL REPORTS & CSV / PDF EXPORT
// ============================================================================
function FinancialReportsModule({ db, t, notify }) {
  const dailyRevenue = db.payments
    .filter((p) => p.date === TODAY_STR)
    .reduce((sum, p) => sum + Number(p.amountPaid), 0);
  const monthlyRevenue = db.payments
    .filter((p) => p.month === CURRENT_MONTH)
    .reduce((sum, p) => sum + Number(p.amountPaid), 0);
  const totalRevenue = db.payments.reduce((sum, p) => sum + Number(p.amountPaid), 0);

  const revenueByGroup = db.groups.map((grp) => {
    const sum = db.payments
      .filter((p) => p.groupId === grp.id)
      .reduce((acc, p) => acc + Number(p.amountPaid), 0);
    return { group: grp, revenue: sum };
  });

  const maxGroupRev = Math.max(...revenueByGroup.map((r) => r.revenue), 1);

  const handleExportCsv = () => {
    const headers = ['Receipt ID,Date,Student ID,Student Name,Group,Month,Amount Paid (DZD),Sessions Covered,Method'];
    const rows = db.payments.map((p) => {
      const stu = db.students.find((s) => s.id === p.studentId);
      const grp = db.groups.find((g) => g.id === p.groupId);
      return `${p.id},${p.date},${p.studentId},"${stu?.fullName || ''}",${grp?.code || p.groupId},${p.month},${p.amountPaid},${p.sessionsCovered},"${p.method}"`;
    });
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `IITL_Chlef_Financial_Report_${TODAY_STR}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify('Excel / CSV Financial Report exported!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{t.reports}</h2>
          <p className="text-sm text-slate-500">
            Revenue analytics by period and language group with one-click Excel/CSV and PDF export.
          </p>
        </div>

        <div className="flex gap-2 print:hidden">
          <button
            onClick={handleExportCsv}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export Excel (CSV)</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-400">Daily Revenue ({TODAY_STR})</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{formatDZD(dailyRevenue)}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-400">
            Monthly Revenue ({CURRENT_MONTH})
          </p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">
            {formatDZD(monthlyRevenue)}
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-400">Cumulative Collected</p>
          <p className="text-2xl font-extrabold text-blue-700 mt-1">{formatDZD(totalRevenue)}</p>
        </div>
      </div>

      {/* Revenue Breakdown by Group Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900">Revenue Breakdown by Study Group</h3>
        <div className="space-y-4">
          {revenueByGroup.map(({ group, revenue }) => {
            const pct = Math.round((revenue / maxGroupRev) * 100);
            return (
              <div key={group.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-800">
                    {group.code} — {group.name} ({group.language})
                  </span>
                  <span className="text-emerald-700">{formatDZD(revenue)}</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 10: SETTINGS, MULTILINGUAL, BACKUP & SECURITY
// ============================================================================
function SettingsModule({ db, setDb, t, lang, setLang, role, setRole, logActivity, notify }) {
  const [form, setForm] = useState(db.settings);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setDb((prev) => ({
      ...prev,
      settings: {
        ...form,
        defaultSessionsPerMonth: Number(form.defaultSessionsPerMonth) || 4,
        defaultMonthlyFee: Number(form.defaultMonthlyFee) || 4500
      }
    }));
    logActivity('System Settings Updated', 'Institute branding and defaults updated', 'system');
    notify('Institute settings saved!');
  };

  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(db, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `IITL_Chlef_Full_Backup_${TODAY_STR}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify('Full JSON database backup downloaded!');
  };

  const handleRestoreBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        if (parsed.students && parsed.groups && parsed.payments) {
          setDb(parsed);
          notify('Database restored successfully from backup!');
        } else {
          notify('Invalid backup JSON structure.', 'error');
        }
      } catch {
        notify('Failed to parse JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDemo = () => {
    setDb(INITIAL_DB);
    notify('Demo data restored to initial Chlef institute state.');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">{t.settings}</h2>
        <p className="text-sm text-slate-500">
          Configure institute branding, language & RTL layout, session defaults, role permissions, and JSON backups.
        </p>
      </div>

      <form
        onSubmit={handleSaveSettings}
        className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-5"
      >
        <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-2">
          Institute Branding & Academic Defaults
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Institute Name</label>
            <input
              type="text"
              value={form.instituteName}
              onChange={(e) => setForm({ ...form, instituteName: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Address (Chlef)</label>
            <input
              type="text"
              value={form.instituteAddress}
              onChange={(e) => setForm({ ...form, instituteAddress: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
            <input
              type="text"
              value={form.institutePhone}
              onChange={(e) => setForm({ ...form, institutePhone: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Brand Emblem</label>
            <select
              value={form.logoEmoji}
              onChange={(e) => setForm({ ...form, logoEmoji: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            >
              <option value="🌐">🌐 Global Languages</option>
              <option value="🎓">🎓 Academic Cap</option>
              <option value="🏛️">🏛️ Classical Institute</option>
              <option value="📚">📚 Multilingual Library</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Default Sessions per Month
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={form.defaultSessionsPerMonth}
              onChange={(e) => setForm({ ...form, defaultSessionsPerMonth: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Default Monthly Fee (DZD)
            </label>
            <input
              type="number"
              value={form.defaultMonthlyFee}
              onChange={(e) => setForm({ ...form, defaultMonthlyFee: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold"
          >
            {t.save}
          </button>
        </div>
      </form>

      {/* Language & Role Access Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-600" />
            <span>Interface Language & RTL Layout</span>
          </h3>
          <p className="text-xs text-slate-500">
            Switch seamlessly between English, French, and Arabic (with full right-to-left interface orientation).
          </p>
          <div className="flex gap-2 pt-2">
            {[
              { code: 'en', label: 'English (LTR)' },
              { code: 'fr', label: 'Français (LTR)' },
              { code: 'ar', label: 'العربية (RTL)' }
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                  lang === l.code
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <span>Role-Based Access Control</span>
          </h3>
          <p className="text-xs text-slate-500">
            Receptionists can register students, scan QR codes, and record payments. Only Directors can permanently delete records.
          </p>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => setRole('admin')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                role === 'admin'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Director (Full Admin)
            </button>
            <button
              onClick={() => setRole('reception')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                role === 'reception'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Reception Staff
            </button>
          </div>
        </div>
      </div>

      {/* Data Backup & Recovery */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900">Database Backup, Restore & Reset</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportBackup}
            className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Full JSON Backup</span>
          </button>

          <label className="px-4 py-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer hover:bg-emerald-100">
            <Upload className="w-4 h-4" />
            <span>Restore from JSON File</span>
            <input type="file" accept=".json" onChange={handleRestoreBackup} className="hidden" />
          </label>

          <button
            onClick={handleResetDemo}
            className="px-4 py-2.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-rose-100"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Seed Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}