//import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  Search, 
  Phone, 
  Mail, 
  Briefcase, 
  Award,
  X,
  CheckCircle,
  AlertTriangle,
  MapPin,
  ClipboardList,
  Edit2,
  Eye,
  ArrowLeft,
  Calendar,
  Clock,
  Trophy,
  Filter,
  ChevronDown,
  Home,
  Zap,
  CheckSquare,
  Square,
  PlusCircle,
  AlignLeft,
  AlertCircle,
  TrendingUp,
  Download,
  MoreHorizontal,
  Activity,
  LayoutDashboard,
  PieChart,
  LogOut,
  Settings,
  Bell,
  Save,
  RefreshCw,
  Shield,
  Globe,
  Lock,
  ArrowRight,
  Pencil,
  User,
  Star,
  Target,
  Heart
} from 'lucide-react';


const SimpleAreaChart = ({ data, height = 200, color = "#6366f1" }) => {
  const padding = 20;
  const width = 600;
  const maxVal = Math.max(...data.map(d => d.value)) * 1.2;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
    const y = height - ((d.value / maxVal) * (height - padding * 2)) - padding;
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <div className="w-full h-full overflow-hidden">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={padding} y1={height - padding - (t * (height - 2 * padding))} x2={width - padding} y2={height - padding - (t * (height - 2 * padding))} stroke="#e2e8f0" strokeDasharray="4 4" />
        ))}
        <polygon points={areaPoints} fill={color} fillOpacity="0.1" />
        <polyline points={points} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
          const y = height - ((d.value / maxVal) * (height - padding * 2)) - padding;
          return (
            <g key={i} className="group">
              <circle cx={x} cy={y} r="4" fill="white" stroke={color} strokeWidth="2" className="group-hover:r-6 transition-all" />
              <rect x={x - 20} y={y - 35} width="40" height="25" rx="4" fill="#1e293b" className="opacity-0 group-hover:opacity-100 transition-opacity" />
              <text x={x} y={y - 18} textAnchor="middle" fill="white" fontSize="10" className="opacity-0 group-hover:opacity-100 transition-opacity">{d.value}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const SimpleDonutChart = ({ data, size = 160 }) => {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  let cumulativeAngle = 0;
  const center = size / 2;
  const radius = (size / 2) - 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {data.map((item, i) => {
          const strokeDasharray = `${(item.value / total) * circumference} ${circumference}`;
          const strokeDashoffset = -cumulativeAngle;
          cumulativeAngle += (item.value / total) * circumference;
          return (
            <circle key={i} cx={center} cy={center} r={radius} fill="none" stroke={item.color} strokeWidth="25" strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} className="hover:opacity-80 transition-opacity cursor-pointer" />
          );
        })}
      </svg>
      <div className="absolute text-center">
        <span className="block text-2xl font-bold text-slate-800">{total}</span>
        <span className="text-[10px] text-slate-400 uppercase tracking-wider">Total</span>
      </div>
    </div>
  );
};

// --- UI COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 ${className}`}>
    {children}
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-100",
    OnLeave: "bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-100",
    Inactive: "bg-slate-50 text-slate-600 border-slate-200 ring-1 ring-slate-100",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status] || styles.Inactive}`}>
      {status || "Unknown"}
    </span>
  );
};

const PriorityBadge = ({ priority }) => {
  const styles = {
    High: "bg-rose-50 text-rose-700 border-rose-200",
    Medium: "bg-amber-50 text-amber-700 border-amber-200",
    Low: "bg-blue-50 text-blue-700 border-blue-200",
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border ${styles[priority] || styles.Medium}`}>
      {priority}
    </span>
  );
};

const ProfessionalStatCard = ({ title, value, trend, trendLabel, icon: Icon, colorClass }) => (
  <Card className="p-5 hover:shadow-md transition-all duration-300 group">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
        <Icon className={`w-5 h-5 ${colorClass.replace('bg-', 'text-')}`} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-xs border-t border-slate-50 pt-3">
      <span className={`flex items-center font-bold ${trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
        {trend.startsWith('+') ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingUp className="w-3 h-3 mr-1 transform rotate-180" />}
        {trend}
      </span>
      <span className="text-slate-400 ml-2">{trendLabel}</span>
    </div>
  </Card>
);

const SettingsToggle = ({ label, description, enabled, onToggle }) => (
  <div className="flex items-center justify-between py-4">
    <div>
      <h4 className="text-sm font-medium text-slate-900">{label}</h4>
      <p className="text-xs text-slate-500 mt-0.5">{description}</p>
    </div>
    <button 
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </div>
);

export default function App() {
  // --- STATE ---
  
  // Authentication State
  // 'currentUser' will store { role: 'admin' | 'volunteer', id: ... }
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [loginError, setLoginError] = useState("");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  // App Settings State
  const [appSettings, setAppSettings] = useState(() => {
    const saved = localStorage.getItem('appSettings');
    return saved ? JSON.parse(saved) : {
      adminName: "Admin User",
      adminEmail: "admin@volunteer.org",
      notifications: { email: true, push: false, weeklyReport: true },
      theme: "light"
    };
  });

  const [volunteers, setVolunteers] = useState(() => {
    try {
      const saved = localStorage.getItem('volunteerData');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter(item => item && typeof item === 'object');
      }
    } catch (e) { console.error(e); }
    
    return [
      { 
        id: 1, 
        name: "Alice Johnson", 
        email: "alice@example.com", 
        phone: "(555) 123-4567", 
        role: "Event Coordinator", 
        status: "Active", 
        joinedDate: "2023-10-15",
        hours: 120, 
        isAssigned: true, 
        currentTask: "Registration Desk", 
        location: "Main Hall", 
        taskPriority: "High", 
        taskDate: "2023-11-25", 
        skills: "Leadership, Planning",
        interests: "Community, Education",
        availability: "Weekends, Evenings",
        address: "123 Maple Ave, Springfield, IL",
        emergencyContact: "John Johnson - (555) 987-6543"
      },
      { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "(555) 987-6543", role: "Logistics", status: "Active", hours: 45, isAssigned: false, currentTask: "", location: "", skills: "Driving, Lifting", availability: "Weekdays", interests: "Logistics", address: "456 Oak St", emergencyContact: "Sarah Smith - (555) 111-2222" },
      { id: 3, name: "Carol Williams", email: "carol@example.com", phone: "(555) 456-7890", role: "Outreach", status: "Active", hours: 89, isAssigned: true, currentTask: "Flyer Distro", location: "Town Square", taskPriority: "Medium", taskDate: "2023-11-26", skills: "Social Media", availability: "Flexible", interests: "Marketing", address: "789 Pine Ln", emergencyContact: "Mike Williams - (555) 333-4444" },
      { id: 4, name: "David Chen", email: "david@example.com", role: "Tech Support", status: "OnLeave", hours: 150, isAssigned: false, skills: "IT, Networking", interests: "Technology", address: "321 Elm St", emergencyContact: "Anna Chen - (555) 444-5555" },
      { id: 5, name: "Eva Martinez", email: "eva@example.com", role: "Event Coordinator", status: "Active", hours: 210, isAssigned: false, skills: "Management", interests: "Events", address: "654 Birch Rd", emergencyContact: "Luis Martinez - (555) 666-7777" },
    ];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [view, setView] = useState("dashboard"); 
  const [selectedVolunteer, setSelectedVolunteer] = useState(null); 
  
  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [isEditingTask, setIsEditingTask] = useState(false); 
  
  // Form States
  const [assignmentForm, setAssignmentForm] = useState({ taskName: "", location: "", date: "", startTime: "", endTime: "", priority: "Medium", description: "" });
  const [selectedForAssignment, setSelectedForAssignment] = useState([]);
  const [originalTaskMembers, setOriginalTaskMembers] = useState([]); 
  
  const [formData, setFormData] = useState({ 
    id: null, name: "", email: "", phone: "", status: "Active", role: "General Volunteer",
    joinedDate: new Date().toISOString().split('T')[0], hours: 0, 
    skills: "", interests: "", availability: "", 
    address: "", emergencyContact: "", 
    isAssigned: false, currentTask: "", location: "", taskDate: "", taskTime: "", taskPriority: "Medium", taskDescription: "" 
  });

  useEffect(() => { localStorage.setItem('volunteerData', JSON.stringify(volunteers)); }, [volunteers]);
  useEffect(() => { localStorage.setItem('appSettings', JSON.stringify(appSettings)); }, [appSettings]);
  
  // Persist Login
  useEffect(() => { 
    if(currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser)); 
    else localStorage.removeItem('currentUser');
  }, [currentUser]);

  // --- AUTHENTICATION HANDLERS ---

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");

    // 1. Admin Login Check
    if (loginForm.email === "admin@volunteer.org" && loginForm.password === "admin123") {
      setCurrentUser({ role: 'admin', name: 'Admin User' });
      return;
    }

    // 2. Volunteer Login Check
    const volunteer = volunteers.find(v => v.email.toLowerCase() === loginForm.email.toLowerCase());
    if (volunteer) {
      // For demo purposes, any volunteer password is '123456'
      if (loginForm.password === "123456") {
        setCurrentUser({ role: 'volunteer', id: volunteer.id, name: volunteer.name });
        return;
      }
    }

    setLoginError("Invalid credentials.");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginForm({ email: "", password: "" });
    setView('dashboard'); 
  };

  // --- APP HANDLERS ---
  const handleInputChange = (e) => { const { name, value, type, checked } = e.target; setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value })); };
  const openAddModal = () => { 
    setIsEditing(false); 
    setFormData({ 
      id: null, name: "", email: "", phone: "", status: "Active", role: "General Volunteer",
      joinedDate: new Date().toISOString().split('T')[0], hours: 0, 
      skills: "", interests: "", availability: "", 
      address: "", emergencyContact: "", 
      isAssigned: false, currentTask: "", location: "", taskDate: "", taskTime: "", taskPriority: "Medium", taskDescription: "" 
    }); 
    setShowModal(true); 
  };
  const openEditModal = (v) => { setIsEditing(true); setFormData({ ...v }); setShowModal(true); };
  const handleViewProfile = (v) => { setSelectedVolunteer(v); setView('profile'); };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setVolunteers(volunteers.map(v => v.id === formData.id ? { ...formData } : v));
      if (selectedVolunteer && selectedVolunteer.id === formData.id) setSelectedVolunteer({ ...formData });
    } else {
      setVolunteers([{ ...formData, id: Date.now() }, ...volunteers]);
    }
    setShowModal(false);
  };

  const confirmDelete = () => {
    if (deleteId) {
      setVolunteers(volunteers.filter(v => v.id !== deleteId));
      setDeleteId(null);
      if (view === 'profile' && selectedVolunteer?.id === deleteId) setView('list');
    }
  };

  const openCreateTaskModal = () => { setIsEditingTask(false); setAssignmentForm({ taskName: "", location: "", date: new Date().toISOString().split('T')[0], startTime: "", endTime: "", priority: "Medium", description: "" }); setSelectedForAssignment([]); setOriginalTaskMembers([]); setShowAssignmentModal(true); };
  const openEditTaskModal = (task) => { setIsEditingTask(true); let start = "", end = ""; if (task.time && task.time.includes("-")) { const parts = task.time.split("-"); start = parts[0].trim(); end = parts[1].trim(); } else { start = task.time || ""; } setAssignmentForm({ taskName: task.taskName, location: task.location, date: task.date || "", startTime: start, endTime: end, priority: task.priority || "Medium", description: task.description || "" }); const memberIds = task.members.map(m => m.id); setSelectedForAssignment(memberIds); setOriginalTaskMembers(memberIds); setShowAssignmentModal(true); };

  const handleAssignmentSubmit = (e) => {
    e.preventDefault();
    const timeRange = assignmentForm.startTime && assignmentForm.endTime ? `${assignmentForm.startTime} - ${assignmentForm.endTime}` : assignmentForm.startTime || "";
    setVolunteers(volunteers.map(v => {
      if (selectedForAssignment.includes(v.id)) {
        return { ...v, isAssigned: true, currentTask: assignmentForm.taskName, location: assignmentForm.location, taskDate: assignmentForm.date, taskTime: timeRange, taskPriority: assignmentForm.priority, taskDescription: assignmentForm.description };
      } else if (isEditingTask && originalTaskMembers.includes(v.id)) {
        return { ...v, isAssigned: false, currentTask: "", location: "", taskDate: "", taskTime: "", taskPriority: "Medium", taskDescription: "" };
      }
      return v;
    }));
    setShowAssignmentModal(false);
  };

  const isVolunteerSelectable = (v) => { if (v.status === 'Active' && !v.isAssigned) return true; if (isEditingTask && originalTaskMembers.includes(v.id)) return true; return false; };
  const updateSetting = (key, value) => setAppSettings(prev => ({ ...prev, [key]: value }));
  const toggleNotification = (key) => setAppSettings(prev => ({ ...prev, notifications: { ...prev.notifications, [key]: !prev.notifications[key] } }));
  const clearAllData = () => { if (window.confirm("Are you sure? This will remove ALL volunteer data.")) { setVolunteers([]); alert("All data cleared."); } };
  const exportData = () => { const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(volunteers)); const n = document.createElement('a'); n.setAttribute("href", dataStr); n.setAttribute("download", "volunteers.json"); document.body.appendChild(n); n.click(); n.remove(); };

  // --- DERIVED DATA ---
  const filteredVolunteers = volunteers.filter(v => {
    if (!v) return false;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = (v.name || "").toLowerCase().includes(searchLower) || (v.email || "").toLowerCase().includes(searchLower) || (v.skills || "").toLowerCase().includes(searchLower);
    const matchesStatus = statusFilter === "All Status" || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const tasksGrouped = volunteers.filter(v => v.isAssigned).reduce((acc, v) => {
    const key = `${v.currentTask}||${v.location}||${v.taskDate}`;
    if (!acc[key]) acc[key] = { taskName: v.currentTask, location: v.location, date: v.taskDate, time: v.taskTime, priority: v.taskPriority, description: v.taskDescription, members: [] };
    acc[key].members.push(v);
    return acc;
  }, {});
  const activeTasksList = Object.values(tasksGrouped);
  const roleCounts = volunteers.reduce((acc, v) => { acc[v.role] = (acc[v.role] || 0) + 1; return acc; }, {});
  const donutData = [{ name: "Event Coord.", value: roleCounts["Event Coordinator"] || 0, color: "#6366f1" }, { name: "Logistics", value: roleCounts["Logistics"] || 0, color: "#10b981" }, { name: "Outreach", value: roleCounts["Outreach"] || 0, color: "#f59e0b" }, { name: "Tech Support", value: roleCounts["Tech Support"] || 0, color: "#3b82f6" }, { name: "Others", value: (roleCounts["General Volunteer"] || 0) + (roleCounts["Admin Support"] || 0), color: "#94a3b8" }].filter(d => d.value > 0);
  const trendData = [{ label: 'Jun', value: 15 }, { label: 'Jul', value: 22 }, { label: 'Aug', value: 18 }, { label: 'Sep', value: 35 }, { label: 'Oct', value: 45 }, { label: 'Nov', value: volunteers.length }];

  // -------------------------
  // RENDER: LOGIN SCREEN
  // -------------------------
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 text-center bg-slate-900">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/50">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Volunteer<span className="text-indigo-400">Connect</span></h1>
            <p className="text-slate-400 text-sm mt-2">Portal Login</p>
          </div>
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              {loginError && <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 text-sm rounded-lg flex items-center gap-2"><AlertCircle className="w-4 h-4 flex-shrink-0" />{loginError}</div>}
              <div className="space-y-1.5"><label className="block text-xs font-bold text-slate-500 uppercase">Email Address</label><div className="relative"><Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" /><input type="email" required className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm" placeholder="user@example.com" value={loginForm.email} onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}/></div></div>
              <div className="space-y-1.5"><label className="block text-xs font-bold text-slate-500 uppercase">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" /><input type="password" required className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm" placeholder="••••••••" value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}/></div></div>
              <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 group">Sign In<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></button>
            </form>
            <div className="mt-6 text-center border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500 mb-2 font-medium">Demo Credentials:</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>Admin: <span className="font-mono bg-slate-100 px-1 rounded text-slate-600">admin@volunteer.org</span> / <span className="font-mono bg-slate-100 px-1 rounded text-slate-600">admin123</span></p>
                <p>Volunteer: <span className="font-mono bg-slate-100 px-1 rounded text-slate-600">[any volunteer email]</span> / <span className="font-mono bg-slate-100 px-1 rounded text-slate-600">123456</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------
  // RENDER: PROFESSIONAL VOLUNTEER PORTAL
  // -------------------------
  if (currentUser.role === 'volunteer') {
    // Find the specific volunteer data to show
    const myData = volunteers.find(v => v.id === currentUser.id);
    if (!myData) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading profile...</div>;

    // Volunteer Rank Logic
    const hours = parseInt(myData.hours) || 0;
    let rank = "Rookie";
    let rankColor = "text-slate-500 bg-slate-100";
    if (hours >= 50) { rank = "Dedicated"; rankColor = "text-blue-600 bg-blue-100"; }
    if (hours >= 100) { rank = "Super Star"; rankColor = "text-indigo-600 bg-indigo-100"; }
    if (hours >= 200) { rank = "Legend"; rankColor = "text-amber-600 bg-amber-100"; }

    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
        {/* Professional Navbar */}
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-600 p-1.5 rounded-lg shadow-sm">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-slate-800 tracking-tight">Volunteer<span className="text-indigo-600">Connect</span></span>
              </div>
              <div className="flex items-center gap-4">
                 <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                    <span className={`w-2 h-2 rounded-full ${myData.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                    <span className="text-xs font-medium text-slate-600">{myData.status}</span>
                 </div>
                 <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all">
                    <LogOut className="w-5 h-5" />
                 </button>
                 <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm">
                    {myData.name.charAt(0)}
                 </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           {/* Hero Welcome */}
           <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, {myData.name.split(' ')[0]}!</h1>
              <p className="text-slate-500 mt-1">Ready to make a difference today? Here is your mission brief.</p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Main Feed */}
              <div className="lg:col-span-2 space-y-6">
                 {/* MISSION CONTROL CARD */}
                 <Card className="overflow-hidden border-t-4 border-t-indigo-600 shadow-md">
                    <div className="bg-slate-50/50 p-6 border-b border-slate-100 flex justify-between items-start">
                       <div>
                          <div className="flex items-center gap-2 text-indigo-600 mb-1">
                             <Target className="w-5 h-5" />
                             <span className="text-xs font-bold uppercase tracking-wider">Current Mission</span>
                          </div>
                          <h2 className="text-xl font-bold text-slate-900">
                             {myData.isAssigned ? myData.currentTask : "No Active Assignment"}
                          </h2>
                       </div>
                       {myData.isAssigned && <PriorityBadge priority={myData.taskPriority || "Medium"} />}
                    </div>
                    <div className="p-6">
                       {myData.isAssigned ? (
                          <div className="space-y-6">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                   <MapPin className="w-5 h-5 text-indigo-500 mt-0.5" />
                                   <div>
                                      <p className="text-xs text-slate-400 uppercase font-bold">Location</p>
                                      <p className="font-medium text-slate-800">{myData.location}</p>
                                   </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                   <Clock className="w-5 h-5 text-indigo-500 mt-0.5" />
                                   <div>
                                      <p className="text-xs text-slate-400 uppercase font-bold">Schedule</p>
                                      <p className="font-medium text-slate-800">{myData.taskTime || "All Day"}</p>
                                      <p className="text-xs text-slate-500">{myData.taskDate || "Today"}</p>
                                   </div>
                                </div>
                             </div>
                             {myData.taskDescription && (
                                <div>
                                   <p className="text-sm font-bold text-slate-700 mb-2">Mission Instructions</p>
                                   <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-900 leading-relaxed">
                                      {myData.taskDescription}
                                   </div>
                                </div>
                             )}
                             <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]">
                                Check In Now
                             </button>
                          </div>
                       ) : (
                          <div className="text-center py-8">
                             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                                <ClipboardList className="w-8 h-8" />
                             </div>
                             <p className="text-slate-500">You are currently on standby.</p>
                             <p className="text-sm text-slate-400 mt-1">We will notify you when a new task is assigned.</p>
                          </div>
                       )}
                    </div>
                 </Card>

                 {/* Impact Score Card */}
                 <Card className="p-6 flex items-center justify-between bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg">
                    <div>
                       <h3 className="font-bold text-lg">Your Impact Score</h3>
                       <p className="text-emerald-100 text-sm opacity-90">You are making a real difference!</p>
                    </div>
                    <div className="text-right">
                       <span className="text-3xl font-bold block">{hours * 10}</span>
                       <span className="text-xs text-emerald-100 uppercase tracking-wider">Points</span>
                    </div>
                 </Card>
              </div>

              {/* Right Column: Personal Profile Sidebar */}
              <div className="space-y-6">
                 {/* Profile Card */}
                 <Card className="overflow-hidden">
                    <div className="bg-slate-900 p-6 text-center relative">
                       <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                       <div className="relative z-10">
                          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-slate-900 mx-auto mb-3 shadow-xl border-4 border-white/20">
                             {myData.name.charAt(0)}
                          </div>
                          <h3 className="text-white font-bold text-lg">{myData.name}</h3>
                          <p className="text-slate-400 text-sm">{myData.role}</p>
                          <div className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold ${rankColor}`}>
                             {rank}
                          </div>
                       </div>
                    </div>
                    <div className="p-6">
                       <div className="flex justify-between items-center mb-4">
                          <span className="text-sm font-medium text-slate-500">Total Contribution</span>
                          <span className="text-lg font-bold text-slate-900">{hours} Hours</span>
                       </div>
                       {/* Progress Bar to next rank */}
                       <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
                          <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${Math.min((hours % 100), 100)}%` }}></div>
                       </div>
                       <p className="text-xs text-slate-400 text-right">
                          {100 - (hours % 100)} hours to next rank
                       </p>

                       <hr className="border-slate-100 my-6" />

                       <div className="space-y-4">
                          <div>
                             <p className="text-xs font-bold text-slate-400 uppercase mb-2">About Me</p>
                             <div className="space-y-3">
                                <div>
                                   <span className="text-xs text-slate-500 block mb-1">Interests</span>
                                   <div className="flex flex-wrap gap-1">
                                      {myData.interests ? myData.interests.split(',').map((s,i) => (
                                         <span key={i} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px] font-medium border border-amber-100">{s.trim()}</span>
                                      )) : <span className="text-xs text-slate-400">None</span>}
                                   </div>
                                </div>
                                <div>
                                   <span className="text-xs text-slate-500 block mb-1">Availability</span>
                                   <span className="text-sm text-slate-700">{myData.availability || "Flexible"}</span>
                                </div>
                             </div>
                          </div>
                          
                          <div>
                             <p className="text-xs font-bold text-slate-400 uppercase mb-2">Skills</p>
                             <div className="flex flex-wrap gap-2">
                                {myData.skills ? myData.skills.split(',').map((s,i) => (
                                   <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium border border-slate-200">{s.trim()}</span>
                                )) : <span className="text-xs text-slate-400 italic">None listed</span>}
                             </div>
                          </div>
                       </div>
                    </div>
                 </Card>

                 {/* Location & Emergency Card */}
                 <div className="space-y-3">
                    {myData.address && (
                       <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                          <Home className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                          <div>
                             <p className="text-xs font-bold text-slate-500 uppercase mb-1">My Address</p>
                             <p className="text-sm text-slate-700">{myData.address}</p>
                          </div>
                       </div>
                    )}
                    {myData.emergencyContact && (
                       <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-rose-500 mt-0.5 flex-shrink-0" />
                          <div>
                             <p className="text-xs font-bold text-rose-700 uppercase mb-1">Emergency Contact</p>
                             <p className="text-sm text-rose-900 font-medium">{myData.emergencyContact}</p>
                          </div>
                       </div>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  // -------------------------
  // RENDER: ADMIN PORTAL (Existing Layout)
  // -------------------------
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* PROFESSIONAL SIDEBAR NAVIGATION */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 sticky top-0 h-screen z-40 shadow-xl">
        <div className="p-6 flex items-center gap-3 text-white mb-6">
          <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-900/50">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">Volunteer<span className="text-indigo-400">Connect</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 mt-4">Main Menu</p>
          <button onClick={() => setView('dashboard')} className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${view === 'dashboard' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
            <LayoutDashboard className="w-5 h-5 mr-3" /> Dashboard
          </button>
          <button onClick={() => setView('list')} className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${view === 'list' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
            <Users className="w-5 h-5 mr-3" /> Volunteers
          </button>
          <button onClick={() => setView('assignments')} className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${view === 'assignments' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
            <ClipboardList className="w-5 h-5 mr-3" /> Task Management
          </button>
          
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 mt-8">System</p>
          <button onClick={() => setView('settings')} className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${view === 'settings' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
            <Settings className="w-5 h-5 mr-3" /> Settings
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2 mb-3">
             <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs border border-indigo-400">
               {appSettings.adminName.charAt(0)}
             </div>
             <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">{appSettings.adminName}</p>
                <p className="text-[10px] text-slate-400 truncate">{appSettings.adminEmail}</p>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-2 py-2 text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors rounded-lg hover:bg-slate-800"
          >
            <LogOut className="w-4 h-4 mr-3" /> Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Mobile Header & Search */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 md:px-8 z-30 sticky top-0">
          <div className="md:hidden flex items-center gap-2">
             <div className="bg-indigo-600 p-1.5 rounded"><Users className="w-5 h-5 text-white" /></div>
             <span className="font-bold text-slate-800">VC</span>
          </div>
          
          {/* Desktop Search */}
          <div className="hidden md:flex items-center flex-1 max-w-md ml-4">
             <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input type="text" placeholder="Quick search..." className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
             </div>
          </div>

          <div className="flex items-center gap-4">
             <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
             </button>
             {/* NEW REGISTER VOLUNTEER BUTTON - RE-ADDED HERE */}
             <button 
               onClick={openAddModal}
               className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow-md active:scale-95"
             >
               <UserPlus className="w-4 h-4" />
               New Volunteer
             </button>
             <div className="h-8 w-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-xs cursor-pointer" onClick={() => setView('settings')}>
                {appSettings.adminName.charAt(0)}
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {/* Render Views */}
          {view === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                  <p className="text-slate-500 mt-1">Real-time insights and workforce performance metrics.</p>
                </div>
                <div className="flex gap-3">
                   <button onClick={exportData} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm">
                      <Download className="w-4 h-4" /> Export Data
                   </button>
                   {/* NEW ASSIGNMENT BUTTON ONLY - REMOVED VOLUNTEER REGISTER FROM HERE */}
                   <button onClick={openCreateTaskModal} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-md shadow-indigo-200">
                      <PlusCircle className="w-4 h-4" /> New Assignment
                   </button>
                </div>
              </div>

              {/* Stat Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <ProfessionalStatCard title="Total Workforce" value={volunteers.length} trend="+12%" trendLabel="vs last month" icon={Users} colorClass="bg-blue-500 text-blue-600" />
                <ProfessionalStatCard title="Active Assignments" value={activeTasksList.length} trend="+3" trendLabel="new today" icon={ClipboardList} colorClass="bg-indigo-500 text-indigo-600" />
                <ProfessionalStatCard title="Available Staff" value={volunteers.filter(v => v.status === 'Active' && !v.isAssigned).length} trend="-5%" trendLabel="utilization rate" icon={CheckCircle} colorClass="bg-emerald-500 text-emerald-600" />
                <ProfessionalStatCard title="Total Impact Hours" value={volunteers.reduce((acc,v) => acc + (parseInt(v.hours)||0), 0)} trend="+8.5%" trendLabel="productivity" icon={Clock} colorClass="bg-amber-500 text-amber-600" />
              </div>

              {/* Advanced Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 {/* Main Trend Chart */}
                 <Card className="lg:col-span-2 p-6">
                    <div className="flex justify-between items-center mb-6">
                       <div>
                          <h3 className="text-lg font-bold text-slate-800">Volunteer Growth Trend</h3>
                          <p className="text-xs text-slate-500">New registrations over the last 6 months</p>
                       </div>
                       <select className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none cursor-pointer">
                          <option>Last 6 Months</option>
                          <option>Last Year</option>
                       </select>
                    </div>
                    <div className="h-64 w-full">
                       <SimpleAreaChart data={trendData} height={250} />
                    </div>
                 </Card>

                 {/* Donut Chart */}
                 <Card className="p-6 flex flex-col items-center justify-center">
                    <h3 className="text-lg font-bold text-slate-800 mb-2 w-full text-left">Role Distribution</h3>
                    <div className="my-4">
                       <SimpleDonutChart data={donutData} size={200} />
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full mt-4">
                       {donutData.map((d, i) => (
                          <div key={i} className="flex items-center text-xs">
                             <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: d.color }}></span>
                             <span className="text-slate-600 font-medium flex-1">{d.name}</span>
                             <span className="text-slate-400">{d.value}</span>
                          </div>
                       ))}
                    </div>
                 </Card>
              </div>

              {/* Bottom Section: Tasks & Leaderboard */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 {/* Active Tasks List */}
                 <Card className="overflow-hidden">
                    <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                       <h3 className="font-bold text-slate-800 flex items-center gap-2">
                          <Activity className="w-4 h-4 text-indigo-600" /> Ongoing Missions
                       </h3>
                       <button onClick={() => setView('assignments')} className="text-xs font-bold text-indigo-600 hover:underline">VIEW ALL</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                       {activeTasksList.slice(0, 3).map((task, idx) => (
                          <div key={idx} className="p-4 hover:bg-slate-50 transition-colors group">
                             <div className="flex justify-between mb-1">
                                <span className="font-semibold text-slate-800 text-sm">{task.taskName}</span>
                                <PriorityBadge priority={task.priority || "Medium"} />
                             </div>
                             <div className="flex items-center text-xs text-slate-500 gap-3 mb-3">
                                <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {task.location}</span>
                                <span className="flex items-center"><Users className="w-3 h-3 mr-1" /> {task.members.length} Team</span>
                             </div>
                             <div className="flex -space-x-2">
                                {task.members.slice(0, 5).map(m => (
                                   <div key={m.id} title={m.name} className="h-6 w-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-700">
                                      {m.name.charAt(0)}
                                   </div>
                                ))}
                             </div>
                          </div>
                       ))}
                       {activeTasksList.length === 0 && <div className="p-8 text-center text-slate-400 text-sm">No active missions right now.</div>}
                    </div>
                 </Card>

                 {/* Leaderboard */}
                 <Card className="overflow-hidden">
                    <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                       <h3 className="font-bold text-slate-800 flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-amber-500" /> Top Performers
                       </h3>
                    </div>
                    <div className="divide-y divide-slate-50">
                       {[...volunteers].sort((a,b) => (parseInt(b.hours)||0) - (parseInt(a.hours)||0)).slice(0, 4).map((v, index) => (
                          <div key={v.id} className="p-4 flex items-center gap-3 hover:bg-slate-50 cursor-pointer" onClick={() => handleViewProfile(v)}>
                             <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm border border-white shadow-sm">
                                   {v.name.charAt(0)}
                                </div>
                                <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm ${index === 0 ? 'bg-yellow-400 text-white' : index === 1 ? 'bg-slate-400 text-white' : index === 2 ? 'bg-orange-400 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                   {index + 1}
                                </div>
                             </div>
                             <div className="flex-1">
                                <h4 className="text-sm font-bold text-slate-800">{v.name}</h4>
                                <p className="text-xs text-slate-500">{v.role}</p>
                             </div>
                             <div className="text-right">
                                <span className="block text-sm font-bold text-indigo-600">{v.hours}h</span>
                                <span className="text-[10px] text-slate-400">Log time</span>
                             </div>
                          </div>
                       ))}
                    </div>
                 </Card>
              </div>
            </div>
          )}

          {/* LIST VIEW */}
          {view === 'list' && (
             <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-slate-900">Volunteer Directory</h2>
                   {/* ADD VOLUNTEER BUTTON FOR LIST VIEW */}
                   <button onClick={openAddModal} className="md:hidden flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm">
                      <UserPlus className="w-4 h-4" /> Add
                   </button>
                </div>
                <Card className="p-1"><div className="flex flex-col sm:flex-row"><div className="relative flex-1"><Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" /><input type="text" placeholder="Search volunteers..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-transparent border-none focus:ring-0 text-slate-800 placeholder-slate-400 focus:outline-none" /></div><div className="h-px sm:h-auto sm:w-px bg-slate-100"></div><div className="relative sm:w-64"><div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Filter className="h-4 w-4 text-slate-400" /></div><select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full pl-10 pr-10 py-4 bg-transparent border-none focus:ring-0 cursor-pointer text-slate-600 font-medium text-sm focus:outline-none"><option value="All Status">Filter Status</option><option value="Active">Active</option><option value="Inactive">Inactive</option><option value="OnLeave">On Leave</option></select><ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" /></div></div></Card>
                <Card className="overflow-hidden border-0 shadow-md">
                   <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                         <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-bold tracking-wider"><tr><th className="px-6 py-4">Name</th><th className="px-6 py-4">Role & Skills</th><th className="px-6 py-4">Status</th><th className="px-6 py-4 text-right">Action</th></tr></thead>
                         <tbody className="divide-y divide-slate-100">
                            {filteredVolunteers.map(v => (
                               <tr key={v.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => handleViewProfile(v)}>
                                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-indigo-700 font-bold text-xs border border-slate-200">{v.name.charAt(0)}</div><div><div className="font-bold text-slate-900">{v.name}</div><div className="text-xs text-slate-500">{v.email}</div></div></div></td>
                                  <td className="px-6 py-4"><div className="text-xs font-semibold text-slate-700 mb-1">{v.role}</div><div className="text-xs text-slate-400 truncate max-w-[150px]">{v.skills || "No skills"}</div></td>
                                  <td className="px-6 py-4"><StatusBadge status={v.status} /></td>
                                  <td className="px-6 py-4 text-right"><div className="flex justify-end gap-2"><button onClick={(e)=>{e.stopPropagation();handleViewProfile(v)}} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"><Eye className="w-4 h-4"/></button><button onClick={(e)=>{e.stopPropagation();openEditModal(v)}} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"><Edit2 className="w-4 h-4"/></button><button onClick={(e)=>{e.stopPropagation();setDeleteId(v.id)}} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded"><Trash2 className="w-4 h-4"/></button></div></td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </Card>
             </div>
          )}

          {/* ASSIGNMENTS VIEW */}
          {view === 'assignments' && (
             <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                   <div><h2 className="text-xl font-bold text-slate-900">Task Management</h2><p className="text-slate-500 text-sm">Orchestrate your workforce.</p></div>
                   <button onClick={openCreateTaskModal} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md"><PlusCircle className="w-4 h-4" /> Create Task</button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                   {activeTasksList.map((task, idx) => (
                      <Card key={idx} className="p-6 border-l-4 border-l-indigo-500 hover:shadow-md transition-shadow">
                         <div className="flex justify-between mb-4">
                            <div><div className="flex items-center gap-3 mb-1"><h3 className="text-lg font-bold text-slate-900">{task.taskName}</h3><PriorityBadge priority={task.priority} /></div><div className="flex items-center text-xs text-slate-500 gap-3"><span className="flex items-center"><MapPin className="w-3 h-3 mr-1"/>{task.location}</span>{task.date && <span className="flex items-center"><Calendar className="w-3 h-3 mr-1"/>{task.date}</span>}</div></div>
                            <button onClick={() => openEditTaskModal(task)} className="p-2 bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 rounded-full transition-colors" title="Manage Task & Team">
                               <Pencil className="w-4 h-4" />
                            </button>
                         </div>
                         {task.description && <div className="mb-4 text-sm text-slate-600 bg-slate-50 p-3 rounded border border-slate-100">{task.description}</div>}
                         <div><div className="text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider border-b border-slate-100 pb-1 flex justify-between"><span>Team ({task.members.length})</span></div><div className="space-y-2 max-h-40 overflow-y-auto">{task.members.map(m => (<div key={m.id} className="flex justify-between items-center p-2 hover:bg-slate-50 rounded"><div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">{m.name.charAt(0)}</div><span className="text-sm font-medium text-slate-700">{m.name}</span></div></div>))}</div></div>
                      </Card>
                   ))}
                   {activeTasksList.length === 0 && <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-300 rounded-xl bg-slate-50/50"><ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3"/><h3 className="text-slate-600 font-medium">No Active Tasks</h3><p className="text-slate-400 text-sm">Get started by creating a new assignment.</p></div>}
                </div>
             </div>
          )}

          {/* SETTINGS VIEW (No changes) */}
          {view === 'settings' && (
            <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
               <div className="mb-6">
                  <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
                  <p className="text-slate-500 text-sm mt-1">Manage your preferences and system configuration.</p>
               </div>

               <Card className="overflow-hidden">
                  <div className="p-6 border-b border-slate-100 bg-slate-50/30">
                     <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Users className="w-5 h-5 text-indigo-600" /> Profile Settings
                     </h3>
                  </div>
                  <div className="p-6 space-y-4">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                           <label className="block text-sm font-medium text-slate-700 mb-1">Admin Display Name</label>
                           <input 
                              type="text" 
                              value={appSettings.adminName}
                              onChange={(e) => updateSetting('adminName', e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                           />
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-slate-700 mb-1">Contact Email</label>
                           <input 
                              type="email" 
                              value={appSettings.adminEmail}
                              onChange={(e) => updateSetting('adminEmail', e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                           />
                        </div>
                     </div>
                  </div>
               </Card>

               <Card className="overflow-hidden">
                  <div className="p-6 border-b border-slate-100 bg-slate-50/30">
                     <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-amber-500" /> Notifications
                     </h3>
                  </div>
                  <div className="p-6 divide-y divide-slate-100">
                     <SettingsToggle 
                        label="Email Notifications" 
                        description="Receive daily digests and urgent alerts via email."
                        enabled={appSettings.notifications.email}
                        onToggle={() => toggleNotification('email')}
                     />
                     <SettingsToggle 
                        label="Browser Push Notifications" 
                        description="Get real-time updates on your desktop."
                        enabled={appSettings.notifications.push}
                        onToggle={() => toggleNotification('push')}
                     />
                     <SettingsToggle 
                        label="Weekly Performance Report" 
                        description="Automated PDF report sent every Monday."
                        enabled={appSettings.notifications.weeklyReport}
                        onToggle={() => toggleNotification('weeklyReport')}
                     />
                  </div>
               </Card>

               <Card className="overflow-hidden border-rose-100">
                  <div className="p-6 border-b border-slate-100 bg-rose-50/30">
                     <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-rose-600" /> Data Management
                     </h3>
                  </div>
                  <div className="p-6 space-y-4">
                     <div className="flex items-center justify-between">
                        <div>
                           <h4 className="text-sm font-medium text-slate-900">Export Database</h4>
                           <p className="text-xs text-slate-500 mt-0.5">Download a JSON copy of all your volunteer data.</p>
                        </div>
                        <button onClick={exportData} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2">
                           <Download className="w-4 h-4" /> Export JSON
                        </button>
                     </div>
                     <hr className="border-slate-100 my-4" />
                     <div className="flex items-center justify-between">
                        <div>
                           <h4 className="text-sm font-medium text-rose-700">Reset Application</h4>
                           <p className="text-xs text-slate-500 mt-0.5">Permanently delete all volunteers and tasks. Cannot be undone.</p>
                        </div>
                        <button onClick={clearAllData} className="px-4 py-2 bg-rose-50 border border-rose-200 text-rose-700 font-medium rounded-lg hover:bg-rose-100 flex items-center gap-2">
                           <Trash2 className="w-4 h-4" /> Clear All Data
                        </button>
                     </div>
                  </div>
               </Card>
            </div>
          )}

          {/* PROFILE VIEW */}
          {view === 'profile' && selectedVolunteer && (
             <div className="animate-in slide-in-from-right-8 duration-300 space-y-6">
                <button onClick={() => setView('list')} className="flex items-center text-slate-500 hover:text-indigo-600 font-medium mb-2 text-sm"><ArrowLeft className="w-4 h-4 mr-2"/> Back</button>
                <Card className="p-8 border-t-4 border-t-indigo-500">
                   <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                      <div className="flex items-center gap-6">
                         <div className="w-24 h-24 rounded-full bg-indigo-50 border-4 border-white shadow-lg flex items-center justify-center text-3xl font-bold text-indigo-600">{(selectedVolunteer.name || "U").charAt(0)}</div>
                         <div><div className="flex items-center gap-3 mb-2"><h1 className="text-2xl font-bold text-slate-900">{selectedVolunteer.name}</h1><StatusBadge status={selectedVolunteer.status}/></div><div className="flex gap-4 text-sm text-slate-500"><span className="flex items-center"><Briefcase className="w-4 h-4 mr-1.5"/>{selectedVolunteer.role}</span><span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5"/>Joined {selectedVolunteer.joinedDate || 'N/A'}</span></div></div>
                      </div>
                      <button onClick={() => openEditModal(selectedVolunteer)} className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50"><Edit2 className="w-4 h-4"/> Edit</button>
                   </div>
                </Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <Card className="p-6 space-y-4"><h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2"><Mail className="w-4 h-4"/> Contact</h3><div className="space-y-3"><div className="bg-slate-50 p-3 rounded border border-slate-100"><div className="text-xs text-slate-400">Email</div><div className="text-sm font-medium text-slate-800">{selectedVolunteer.email}</div></div><div className="bg-slate-50 p-3 rounded border border-slate-100"><div className="text-xs text-slate-400">Phone</div><div className="text-sm font-medium text-slate-800">{selectedVolunteer.phone}</div></div><div className="bg-slate-50 p-3 rounded border border-slate-100"><div className="text-xs text-slate-400">Emergency</div><div className="text-sm font-medium text-slate-800">{selectedVolunteer.emergencyContact || "N/A"}</div></div></div></Card>
                   <div className="md:col-span-2 grid gap-6">
                      <div className="grid grid-cols-2 gap-6">
                         <Card className="p-6"><h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 flex gap-2"><Zap className="w-4 h-4 text-amber-500"/> Expertise</h3><div className="flex flex-wrap gap-2">{selectedVolunteer.skills ? selectedVolunteer.skills.split(',').map((s,i)=>(<span key={i} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded border border-indigo-100">{s.trim()}</span>)) : "None"}</div></Card>
                         <Card className="p-6"><h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 flex gap-2"><Clock className="w-4 h-4 text-emerald-500"/> Contribution</h3><div className="text-3xl font-bold text-slate-900">{selectedVolunteer.hours}<span className="text-sm font-normal text-slate-400 ml-1">hrs</span></div><div className="text-xs text-slate-500 mt-1">Total logged time</div></Card>
                      </div>
                      <Card className="p-6"><h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">Current Mission</h3>{selectedVolunteer.isAssigned ? <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg"><div className="font-bold text-indigo-900 text-lg">{selectedVolunteer.currentTask}</div><div className="flex items-center gap-4 mt-2 text-sm text-indigo-700"><span className="flex items-center"><MapPin className="w-4 h-4 mr-1"/>{selectedVolunteer.location}</span><span className="flex items-center"><Clock className="w-4 h-4 mr-1"/>{selectedVolunteer.taskTime || "All Day"}</span></div></div> : <div className="text-slate-400 text-sm italic">No active assignment.</div>}</Card>
                   </div>
                </div>
             </div>
          )}
        </main>
      </div>

      {/* MODALS */}
      {/* Add/Edit Modal (RECONFIGURED TO MATCH IMAGE & SECTIONS) */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <div>
                 <h3 className="text-xl font-bold text-slate-800">{isEditing ? 'Edit Volunteer' : 'Add New Volunteer'}</h3>
                 <p className="text-sm text-slate-500 mt-1">Register a new volunteer in the system</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 bg-slate-50 p-2 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              
              {/* Section 1 */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 mb-2">
                  <UserPlus className="w-5 h-5" />
                  <h4 className="font-bold text-lg">Volunteer Information</h4>
                </div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Basic Information</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Full Name <span className="text-rose-500">*</span></label>
                    <input required name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Email Address <span className="text-rose-500">*</span></label>
                    <input required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="john.doe@email.com" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Phone Number <span className="text-rose-500">*</span></label>
                    <input required name="phone" value={formData.phone} onChange={handleInputChange} placeholder="(555) 123-4567" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Status</label>
                    <div className="relative">
                       <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg appearance-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all cursor-pointer">
                         <option value="Active">Active</option>
                         <option value="OnLeave">On Leave</option>
                         <option value="Inactive">Inactive</option>
                       </select>
                       <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Join Date</label>
                    <input type="date" name="joinedDate" value={formData.joinedDate} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Hours Contributed</label>
                    <input type="number" name="hours" value={formData.hours} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-800">Skills & Interests</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Skills</label>
                    <input name="skills" value={formData.skills} onChange={handleInputChange} placeholder="Teaching, Event Planning, Fundraising" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                    <p className="text-xs text-slate-400">Separate multiple skills with commas</p>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">Interests</label>
                    <input name="interests" value={formData.interests} onChange={handleInputChange} placeholder="Education, Children, Community" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                    <p className="text-xs text-slate-400">Separate multiple interests with commas</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                   <label className="text-sm font-medium text-slate-700">Availability</label>
                   <input name="availability" value={formData.availability} onChange={handleInputChange} placeholder="Weekends, Evenings, Flexible" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                </div>
              </div>

              {/* Section 3 */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-800">Additional Information</h4>
                <div className="space-y-1.5">
                   <label className="text-sm font-medium text-slate-700">Address</label>
                   <input name="address" value={formData.address} onChange={handleInputChange} placeholder="123 Main St, City, State 12345" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                </div>
                <div className="space-y-1.5">
                   <label className="text-sm font-medium text-slate-700">Emergency Contact</label>
                   <input name="emergencyContact" value={formData.emergencyContact} onChange={handleInputChange} placeholder="Jane Doe - (555) 987-6543" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="pt-4 flex gap-3 justify-end border-t border-slate-100 mt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm">
                  <UserPlus className="w-4 h-4" />
                  {isEditing ? 'Update Volunteer' : 'Add Volunteer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assignment Modal */}
      {showAssignmentModal && (
         <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
               <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                  <h3 className="font-bold text-lg text-slate-800">{isEditingTask ? 'Edit Task & Team' : 'Create New Task'}</h3>
                  <button onClick={() => setShowAssignmentModal(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200"><X className="w-4 h-4 text-slate-600"/></button>
               </div>
               <form onSubmit={handleAssignmentSubmit} className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="col-span-2"><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Task Name</label><input required value={assignmentForm.taskName} onChange={(e) => setAssignmentForm({...assignmentForm, taskName: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Morning Shift Check-in" /></div>
                     <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Location</label><input required value={assignmentForm.location} onChange={(e) => setAssignmentForm({...assignmentForm, location: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
                     <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Priority</label><select value={assignmentForm.priority} onChange={(e) => setAssignmentForm({...assignmentForm, priority: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"><option>Low</option><option>Medium</option><option>High</option></select></div>
                     <div className="col-span-2"><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description</label><textarea value={assignmentForm.description} onChange={(e) => setAssignmentForm({...assignmentForm, description: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-20"></textarea></div>
                  </div>
                  
                  <div>
                     <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase">
                           {isEditingTask ? 'Manage Team Members' : 'Select Team Members'}
                        </label>
                        <span className="text-xs text-indigo-600 font-medium">
                           {selectedForAssignment.length} Assigned
                        </span>
                     </div>
                     <div className="border border-slate-200 rounded-lg max-h-48 overflow-y-auto divide-y divide-slate-100 bg-slate-50">
                        {/* Show volunteers who are active AND either available OR already part of this task */}
                        {volunteers.filter(v => isVolunteerSelectable(v)).map(v => (
                           <label key={v.id} className={`flex items-center p-3 hover:bg-white transition-colors cursor-pointer ${selectedForAssignment.includes(v.id) ? 'bg-white' : ''}`}>
                              <input 
                                type="checkbox" 
                                checked={selectedForAssignment.includes(v.id)} 
                                onChange={() => setSelectedForAssignment(prev => prev.includes(v.id) ? prev.filter(id => id !== v.id) : [...prev, v.id])} 
                                className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" 
                              />
                              <span className="ml-3 text-sm font-medium text-slate-700 flex-1">
                                 {v.name} 
                                 <span className="text-xs text-slate-400 font-normal ml-1">({v.role})</span>
                              </span>
                              {/* Visual indicator if they were already in this task */}
                              {originalTaskMembers.includes(v.id) && (
                                 <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full ml-2">
                                    Current Member
                                 </span>
                              )}
                           </label>
                        ))}
                        {volunteers.filter(v => isVolunteerSelectable(v)).length === 0 && (
                           <div className="p-4 text-center text-sm text-slate-400">No available volunteers found.</div>
                        )}
                     </div>
                  </div>

                  <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                     <button type="button" onClick={() => setShowAssignmentModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">Cancel</button>
                     <button 
                        type="submit" 
                        disabled={selectedForAssignment.length === 0} 
                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none"
                     >
                        {isEditingTask ? 'Update Task' : 'Assign Task'}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4"><AlertTriangle className="w-6 h-6 text-rose-600"/></div>
            <h3 className="text-lg font-bold text-slate-800">Confirm Deletion</h3>
            <p className="text-slate-500 text-sm mt-2 mb-6">Are you sure you want to remove this volunteer? This action cannot be undone.</p>
            <div className="flex gap-3">
               <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50">Cancel</button>
               <button onClick={confirmDelete} className="flex-1 px-4 py-2 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700">Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
      
//     </>
//   )
// }

//export default App
