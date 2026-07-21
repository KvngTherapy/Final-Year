import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

const DOC_TYPES = {
  finance: [
    { id: "fee_receipt",      label: "Fee Payment Receipt",      icon: "💳" },
    { id: "scholarship_cert", label: "Scholarship Certificate",  icon: "🏆" },
    { id: "bank_statement",   label: "Bank Statement",           icon: "🏦" },
  ],
  academic: [
    { id: "transcript",       label: "Official Transcript",      icon: "📜" },
    { id: "id_proof",         label: "Government ID Proof",      icon: "🪪" },
    { id: "admission_letter", label: "Admission Letter",         icon: "✉️" },
  ],
};

// ─── Shared Utilities ────────────────────────────────────────────────────────

const StatusBadge = ({ status }) => {
  const map = {
    approved:      { label: "Approved",      bg: "#0d3d2e", color: "#4ade80", dot: "#22c55e" },
    rejected:      { label: "Rejected",      bg: "#3d0d0d", color: "#f87171", dot: "#ef4444" },
    pending:       { label: "Pending",       bg: "#2d2a0d", color: "#facc15", dot: "#eab308" },
    not_submitted: { label: "Not Submitted", bg: "#1a1a2e", color: "#94a3b8", dot: "#64748b" },
  };
  const s = map[status] || map.not_submitted;
  return (
    <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.dot}33`, borderRadius: 6, padding: "3px 10px", fontSize: 11, fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
      {s.label.toUpperCase()}
    </span>
  );
};

const Toast = ({ msg, type, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, []);
  const colors = { success: "#22c55e", error: "#ef4444", info: "#60a5fa" };
  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 9999, background: "#0f1117", border: `1px solid ${colors[type] || "#334155"}`, borderLeft: `4px solid ${colors[type] || "#60a5fa"}`, borderRadius: 10, padding: "14px 20px", color: "#f1f5f9", fontFamily: "IBM Plex Mono, monospace", fontSize: 13, maxWidth: 340, boxShadow: "0 8px 32px #00000088" }}>
      {msg}
    </div>
  );
};

// ─── LANDING, SIGNIN & SIGNUP CONTROLLER ────────────────────────────────────

function AuthenticationPortal({ onLogin, initialView = "landing" }) {
  const [view, setView] = useState(initialView); // "landing" | "login" | "signup"
  
  // Auth Form States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");
  const [dept, setDept] = useState("Finance");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
    .then(async res => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid credentials.");
      onLogin(data.user, data.token);
    })
    .catch(err => {
      setError(err.message);
      setLoading(false);
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const payload = { name, email, password, role, dept: role === "student" ? null : dept };

    fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    .then(async res => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Sign up failed.");
      setSuccess("Account registered! You can now log in.");
      setView("login");
      setLoading(false);
    })
    .catch(err => {
      setError(err.message);
      setLoading(false);
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#070b14", display: "flex", flexDirection: "column", fontFamily: "'IBM Plex Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, select { outline: none; border: 1px solid #1e2a3a; transition: border-color .2s; }
        input:focus, select:focus { border-color: #38bdf8; }
      `}</style>

      {/* Main Container */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        
        {/* LANDING PAGE VIEW */}
        {view === "landing" && (
          <div style={{ maxWidth: 800, textAlign: "center", padding: "40px 20px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 30, padding: "8px 20px", marginBottom: 28 }}>
              <span style={{ fontSize: 25 }}>🎓</span>
              <span style={{ color: "#38bdf8", fontSize: 17, fontWeight: 600, letterSpacing: 2 }}> PETROLEUM TRAINING INSTITUTE  </span> 
              <span style={{ color: "#38bdf8", fontSize: 11, fontWeight: 600, letterSpacing: 2 }}> DOCUMENT VERIFICATION ENGINE</span> 
            </div>

            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "min(48px, 9vw)", color: "#f1f5f9", lineHeight: 1.1, marginBottom: 24, fontWeight: 800 }}>
              Autonomous Document <br />
              <span style={{ background: "linear-gradient(90deg, #60a5fa, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Verification Pipeline</span>
            </h1>

            <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.8, maxWidth: 560, margin: "0 auto 40px" }}>
              Secure relational system built to upload, examine, and process critical academic & financial credentials effortlessly.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
              <button onClick={() => setView("signup")} style={{ background: "linear-gradient(135deg, #1d4ed8, #0891b2)", border: "none", borderRadius: 8, padding: "14px 28px", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", letterSpacing: 1 }}>
                CREATE ACCOUNT
              </button>
              <button onClick={() => setView("login")} style={{ background: "#0f172a", border: "1px solid #1e2a3a", borderRadius: 8, padding: "14px 28px", color: "#f1f5f9", fontSize: 13, fontWeight: 600, cursor: "pointer", letterSpacing: 1 }}>
                SIGN IN
              </button>
            </div>
          </div>
        )}

        {/* LOGIN FORM VIEW */}
        {view === "login" && (
          <div style={{ width: "100%", maxWidth: 420, background: "#0d1117", border: "1px solid #1e2a3a", borderRadius: 16, padding: "40px 32px", boxShadow: "0 24px 60px #00000099" }}>
            <h2 style={{ fontFamily: "Syne, sans-serif", color: "#f1f5f9", fontSize: 24, marginBottom: 6 }}>Sign In</h2>
            <p style={{ color: "#475569", fontSize: 12, marginBottom: 28 }}>ACCESS YOUR VERIFICATION DESK</p>

            {success && <div style={{ background: "#0d3d2e", border: "1px solid #22c55e33", borderRadius: 8, padding: "10px", color: "#4ade80", fontSize: 12, marginBottom: 16 }}>{success}</div>}
            {error && <div style={{ background: "#3d0d0d", border: "1px solid #ef444433", borderRadius: 8, padding: "10px", color: "#f87171", fontSize: 12, marginBottom: 16 }}>{error}</div>}

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 2, display: "block", marginBottom: 6 }}>EMAIL ADDRESS</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 13, fontFamily: "inherit" }} placeholder="you@university.edu" />
              </div>

              <div>
                <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 2, display: "block", marginBottom: 6 }}>PASSWORD</label>
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                  style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 13, fontFamily: "inherit" }} placeholder="••••••••" />
              </div>

              <button type="submit" disabled={loading} style={{ background: "linear-gradient(135deg, #1d4ed8, #0891b2)", border: "none", borderRadius: 8, padding: "14px", color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer", letterSpacing: 2, marginTop: 10 }}>
                {loading ? "AUTHENTICATING..." : "ENTER PORTAL →"}
              </button>
            </form>

            <p style={{ color: "#475569", fontSize: 11, textAlign: "center", marginTop: 24 }}>
              Don't have an account? <span onClick={() => setView("signup")} style={{ color: "#38bdf8", cursor: "pointer" }}>Sign Up</span> or <span onClick={() => setView("landing")} style={{ color: "#64748b", cursor: "pointer" }}>Back Home</span>
            </p>
          </div>
        )}

        {/* SIGNUP FORM VIEW */}
        {view === "signup" && (
          <div style={{ width: "100%", maxWidth: 450, background: "#0d1117", border: "1px solid #1e2a3a", borderRadius: 16, padding: "40px 32px", boxShadow: "0 24px 60px #00000099" }}>
            <h2 style={{ fontFamily: "Syne, sans-serif", color: "#f1f5f9", fontSize: 24, marginBottom: 6 }}>Register</h2>
            <p style={{ color: "#475569", fontSize: 12, marginBottom: 28 }}>CREATE AN ACCOUNT TO TEST THE SYSTEM</p>

            {error && <div style={{ background: "#3d0d0d", border: "1px solid #ef444433", borderRadius: 8, padding: "10px", color: "#f87171", fontSize: 12, marginBottom: 16 }}>{error}</div>}

            <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 2, display: "block", marginBottom: 6 }}>FULL NAME</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)}
                  style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 13, fontFamily: "inherit" }} placeholder="Dr. Sarah Jenkins" />
              </div>

              <div>
                <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 2, display: "block", marginBottom: 6 }}>EMAIL ADDRESS</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 13, fontFamily: "inherit" }} placeholder="sarah@university.edu" />
              </div>

              <div>
                <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 2, display: "block", marginBottom: 6 }}>PASSWORD</label>
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                  style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 13, fontFamily: "inherit" }} placeholder="••••••••" />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 1, display: "block", marginBottom: 6 }}>ROLE</label>
                  <select value={role} onChange={e => setRole(e.target.value)}
                    style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px", color: "#fff", fontSize: 13, fontFamily: "inherit" }}>
                    <option value="student">Student</option>
                    <option value="finance">Finance Staff</option>
                    <option value="academic">Academic Staff</option>
                  </select>
                </div>

                {role !== "student" && (
                  <div>
                    <label style={{ color: "#64748b", fontSize: 10, letterSpacing: 1, display: "block", marginBottom: 6 }}>ASSIGNED DEPT</label>
                    <select value={dept} onChange={e => setDept(e.target.value)}
                      style={{ width: "100%", background: "#070b14", borderRadius: 8, padding: "12px", color: "#fff", fontSize: 13, fontFamily: "inherit" }}>
                      <option value="Finance">Finance Dept</option>
                      <option value="Academic Records">Academic Records</option>
                    </select>
                  </div>
                )}
              </div>

              <button type="submit" disabled={loading} style={{ background: "linear-gradient(135deg, #1d4ed8, #0891b2)", border: "none", borderRadius: 8, padding: "14px", color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer", letterSpacing: 2, marginTop: 10 }}>
                {loading ? "CREATING PROFILE..." : "CREATE ACCOUNT →"}
              </button>
            </form>

            <p style={{ color: "#475569", fontSize: 11, textAlign: "center", marginTop: 24 }}>
              Already registered? <span onClick={() => setView("login")} style={{ color: "#38bdf8", cursor: "pointer" }}>Sign In</span> or <span onClick={() => setView("landing")} style={{ color: "#64748b", cursor: "pointer" }}>Back Home</span>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

// ─── DYNAMIC STUDENT PORTAL ─────────────────────────────────────────────────

function StudentDashboard({ user, token, submissions, setSubmissions, notifications, onLogout }) {
  const [uploading, setUploading] = useState(null);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState("checklist");
  const [selectedFiles, setSelectedFiles] = useState({}); // Local staging for files

  const myDocs = submissions[user.id] || {};
  const myNotifs = notifications.filter(n => n.to === user.email);

  const allDocs = [...DOC_TYPES.finance, ...DOC_TYPES.academic];
  const approved = allDocs.filter(d => myDocs[d.id]?.status === "approved").length;
  const pending  = allDocs.filter(d => myDocs[d.id]?.status === "pending").length;
  const rejected = allDocs.filter(d => myDocs[d.id]?.status === "rejected").length;
  const missing  = allDocs.filter(d => !myDocs[d.id] || myDocs[d.id].status === "not_submitted").length;
  const progress = Math.round((approved / allDocs.length) * 100);

  const handleFileChange = (docId, file) => {
    setSelectedFiles(prev => ({ ...prev, [docId]: file }));
  };

  const executeUpload = (docId) => {
    const file = selectedFiles[docId];
    if (!file) return;

    setUploading(docId);
    const formData = new FormData();
    formData.append("document", file);
    formData.append("docId", docId);

    fetch(`${API_BASE}/submissions/upload`, {
      method: "POST",
      headers: { "Authorization": `Bearer ${token}` },
      body: formData
    })
    .then(async res => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      
      const subRes = await fetch(`${API_BASE}/submissions`, { headers: { "Authorization": `Bearer ${token}` } });
      setSubmissions(await subRes.json());
      
      setUploading(null);
      setSelectedFiles(prev => { const updated = { ...prev }; delete updated[docId]; return updated; });
      setToast({ msg: "Physical document saved to server disk & cataloged in MySQL!", type: "success" });
    })
    .catch(err => {
      setUploading(null);
      setToast({ msg: err.message, type: "error" });
    });
  };

  const DocRow = ({ doc, dept }) => {
    const sub = myDocs[doc.id];
    const status = sub?.status || "not_submitted";
    const selectedFile = selectedFiles[doc.id];

    return (
      <div style={{ background: "#0a0f1a", border: "1px solid #1a2234", borderRadius: 10, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
        <span style={{ fontSize: 22 }}>{doc.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{doc.label}</div>
          <div style={{ color: "#334155", fontSize: 11 }}>{dept.toUpperCase()} · {sub?.uploadedAt || "No submission history"}</div>
          {status === "rejected" && sub?.note && (
            <div style={{ color: "#f87171", fontSize: 11, marginTop: 6, background: "#2d0d0d", padding: "6px 10px", borderRadius: 6, border: "1px solid #ef444422" }}>
              ⚠ Rejection Cause: {sub.note}
            </div>
          )}
        </div>
        <StatusBadge status={status} />

        {(status === "not_submitted" || status === "rejected") && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="file" id={`file-${doc.id}`} accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => handleFileChange(doc.id, e.target.files[0])} style={{ display: "none" }} />
            <label htmlFor={`file-${doc.id}`} style={{ background: "#070b14", border: "1px solid #1e2a3a", borderRadius: 7, padding: "7px 12px", color: "#94a3b8", fontSize: 11, cursor: "pointer" }}>
              {selectedFile ? `${selectedFile.name.substring(0, 12)}...` : "Choose File"}
            </label>
            {selectedFile && (
              <button onClick={() => executeUpload(doc.id)} disabled={uploading === doc.id}
                style={{ background: "#0c2244", border: "1px solid #1d4ed8", borderRadius: 7, padding: "7px 12px", color: "#60a5fa", fontSize: 11, cursor: "pointer" }}>
                {uploading === doc.id ? "UPLOADING..." : "UPLOAD"}
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#070b14", fontFamily: "IBM Plex Mono, monospace", color: "#f1f5f9" }}>
      <header style={{ background: "#0a0f1a", borderBottom: "1px solid #1a2234", padding: "0 32px", display: "flex", alignItems: "center", height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <span style={{ fontSize: 18 }}>🎓</span>
          <span style={{ color: "#60a5fa", fontSize: 12, letterSpacing: 3, fontWeight: 600 }}>UNIVERDOC</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ color: "#64748b", fontSize: 12 }}>Student ID: {user.id} | {user.name}</div>
          <button onClick={onLogout} style={{ background: "#0d1117", border: "1px solid #1e2a3a", borderRadius: 6, padding: "6px 12px", color: "#64748b", fontSize: 11, cursor: "pointer" }}>LOGOUT</button>
        </div>
      </header>

      <div style={{ padding: "28px 32px", maxWidth: 900, margin: "0 auto" }}>
        
        {/* Real-time stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
          {[
            { label: "Approved", val: approved, color: "#22c55e", bg: "#0d3d2e" },
            { label: "Pending",  val: pending,  color: "#eab308", bg: "#2d2a0d" },
            { label: "Rejected", val: rejected, color: "#ef4444", bg: "#3d0d0d" },
            { label: "Missing",  val: missing,  color: "#64748b", bg: "#1a1a2e" },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.color}22`, borderRadius: 10, padding: "16px 20px" }}>
              <div style={{ fontSize: 28, color: s.color, fontWeight: 800 }}>{s.val}</div>
              <div style={{ color: s.color + "88", fontSize: 11, letterSpacing: 2, marginTop: 4 }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>

        {/* Progress Tracker */}
        <div style={{ background: "#0a0f1a", border: "1px solid #1a2234", borderRadius: 10, padding: "16px 20px", marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ color: "#64748b", fontSize: 11, letterSpacing: 2 }}>VERIFICATION COMPLETED</span>
            <span style={{ color: "#38bdf8", fontSize: 12, fontWeight: 600 }}>{progress}%</span>
          </div>
          <div style={{ background: "#1a2234", borderRadius: 4, height: 6 }}>
            <div style={{ width: `${progress}%`, background: "linear-gradient(90deg, #1d4ed8, #0891b2)", borderRadius: 4, height: "100%", transition: "width .8s ease" }} />
          </div>
        </div>

        {/* Action Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "#0a0f1a", border: "1px solid #1a2234", borderRadius: 10, padding: 4 }}>
          {[
            { id: "checklist",     label: "Upload Checklist" },
            { id: "notifications", label: `Inbox [${myNotifs.length}]` },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{ flex: 1, padding: "9px", background: activeTab === t.id ? "#1d4ed8" : "transparent", border: "none", borderRadius: 7, color: activeTab === t.id ? "#fff" : "#475569", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
              {t.label.toUpperCase()}
            </button>
          ))}
        </div>

        {activeTab === "checklist" && (
          <div>
            <div style={{ color: "#334155", fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>FINANCE CHECKLIST</div>
            {DOC_TYPES.finance.map(d => <DocRow key={d.id} doc={d} dept="Finance" />)}
            <div style={{ color: "#334155", fontSize: 11, letterSpacing: 2, margin: "20px 0 12px" }}>ACADEMIC CHECKLIST</div>
            {DOC_TYPES.academic.map(d => <DocRow key={d.id} doc={d} dept="Academic Records" />)}
          </div>
        )}

        {activeTab === "notifications" && (
          <div>
            {myNotifs.length === 0 ? (
              <div style={{ color: "#334155", fontSize: 12, textAlign: "center", padding: 40 }}>Inbox empty. No notifications.</div>
            ) : myNotifs.map(n => (
              <div key={n.id} style={{ background: "#0a0f1a", border: `1px solid ${n.type === "rejection" ? "#ef444433" : "#1a2234"}`, borderRadius: 10, padding: "16px 20px", marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 500 }}>{n.subject}</span>
                  <span style={{ color: "#334155", fontSize: 10 }}>{n.time}</span>
                </div>
                <p style={{ color: "#64748b", fontSize: 12 }}>{n.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  );
}

// ─── STAFF DASHBOARD ────────────────────────────────────────────────────────

function StaffDashboard({ user, token, submissions, setSubmissions, notifications, setNotifications, onLogout }) {
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("queue");
  const [rejectModal, setRejectModal] = useState(null);
  const [rejectNote, setRejectNote] = useState("");
  const [toast, setToast] = useState(null);

  const isFinance = user.role === "finance";
  const myDocTypes = isFinance ? DOC_TYPES.finance : DOC_TYPES.academic;
  const myDocIds = myDocTypes.map(d => d.id);
  const accentColor = isFinance ? "#eab308" : "#a78bfa";

  // Re-build pending queue dynamically from state loaded from MySQL Workbench
  const queue = [];
  Object.entries(submissions).forEach(([studentId, docs]) => {
    myDocIds.forEach(docId => {
      const doc = docs[docId];
      if (doc && doc.status === "pending") {
        const docType = myDocTypes.find(d => d.id === docId);
        queue.push({ studentId, docId, docType, ...doc });
      }
    });
  });

  const handleApprove = (item) => {
    fetch(`${API_BASE}/submissions/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      body: JSON.stringify({ studentId: item.studentId, docId: item.docId, status: "approved" })
    })
    .then(async res => {
      if (!res.ok) throw new Error("Processing failed");

      // Notify User
      await fetch(`${API_BASE}/notifications`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({
          to: `${item.studentId}@university.edu`, // Fallback matching ID format
          subject: `Document Approved: ${item.docType.label}`,
          body: `Your submitted ${item.docType.label} has been approved.`,
          time: new Date().toLocaleString(),
          type: "approval"
        })
      });

      setSubmissions(await (await fetch(`${API_BASE}/submissions`, { headers: { "Authorization": `Bearer ${token}` } })).json());
      setSelected(null);
      setToast({ msg: "Document marked as Approved!", type: "success" });
    })
    .catch(err => setToast({ msg: err.message, type: "error" }));
  };

  const handleReject = () => {
    if (!rejectNote.trim()) return;
    const item = rejectModal;

    fetch(`${API_BASE}/submissions/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      body: JSON.stringify({ studentId: item.studentId, docId: item.docId, status: "rejected", note: rejectNote })
    })
    .then(async res => {
      if (!res.ok) throw new Error("Rejection update failed");

      await fetch(`${API_BASE}/notifications`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({
          to: `${item.studentId}@university.edu`,
          subject: `Document Rejected: ${item.docType.label}`,
          body: `Reason: ${rejectNote}`,
          time: new Date().toLocaleString(),
          type: "rejection"
        })
      });

      setSubmissions(await (await fetch(`${API_BASE}/submissions`, { headers: { "Authorization": `Bearer ${token}` } })).json());
      setSelected(null);
      setRejectModal(null);
      setRejectNote("");
      setToast({ msg: "Document marked as Rejected.", type: "error" });
    })
    .catch(err => setToast({ msg: err.message, type: "error" }));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#070b14", fontFamily: "IBM Plex Mono, monospace", color: "#f1f5f9" }}>
      <header style={{ background: "#0a0f1a", borderBottom: "1px solid #1a2234", padding: "0 32px", display: "flex", alignItems: "center", height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <span style={{ fontSize: 18 }}>🛡️</span>
          <span style={{ color: accentColor, fontSize: 12, letterSpacing: 3, fontWeight: 600 }}>UNIVERDOC STAFF</span>
        </div>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <span style={{ color: "#64748b", fontSize: 12 }}>{user.name} ({user.dept})</span>
          <button onClick={onLogout} style={{ background: "#0d1117", border: "1px solid #1e2a3a", borderRadius: 6, padding: "6px 12px", color: "#64748b", fontSize: 11, cursor: "pointer" }}>LOGOUT</button>
        </div>
      </header>

      <div style={{ padding: "24px 32px", maxWidth: 1200, margin: "0 auto" }}>
        
        {/* Queue Display */}
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 16 }}>
          
          <div>
            <h3 style={{ fontSize: 14, color: "#64748b", letterSpacing: 2, marginBottom: 12 }}>PENDING VERIFICATION QUEUE ({queue.length})</h3>
            {queue.length === 0 ? (
              <div style={{ background: "#0a0f1a", border: "1px solid #1a2234", borderRadius: 12, padding: "48px", textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>🎉</div>
                <div style={{ color: "#22c55e", fontSize: 13 }}>Queue is clear! No dynamic documents pending review.</div>
              </div>
            ) : queue.map(item => (
              <div key={`${item.studentId}-${item.docId}`} onClick={() => setSelected(item)}
                style={{ background: selected?.docId === item.docId && selected?.studentId === item.studentId ? "#1e293b" : "#0a0f1a", border: "1px solid #1a2234", borderRadius: 10, padding: "16px 20px", marginBottom: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 24 }}>{item.docType?.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#e2e8f0", fontSize: 13 }}>{item.docType?.label}</div>
                  <div style={{ color: "#475569", fontSize: 11 }}>Uploaded: {item.uploadedAt}</div>
                </div>
                <StatusBadge status="pending" />
              </div>
            ))}
          </div>

          {/* Active Document Reviewer Column */}
          {selected && (
            <div style={{ background: "#0a0f1a", border: "1px solid #1a2234", borderRadius: 12, padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <h4 style={{ fontSize: 16, color: "#f1f5f9" }}>{selected.docType?.label}</h4>
                  <p style={{ color: "#475569", fontSize: 11 }}>Student: {selected.studentId}</p>
                </div>
                <button onClick={() => setSelected(null)} style={{ background: "transparent", border: "none", color: "#475569", cursor: "pointer" }}>✕ Close</button>
              </div>

              {/* Real File Viewer Block */}
              <div style={{ background: "#070b14", border: "1px solid #1a2234", borderRadius: 8, padding: "24px", textAlign: "center", marginBottom: 20 }}>
                <span style={{ fontSize: 40, display: "block", marginBottom: 12 }}>📄</span>
                <p style={{ color: "#60a5fa", fontSize: 12, marginBottom: 16, textDecoration: "underline" }}>File Uploaded by Student</p>
                
                {/* Clicking this link opens the physical uploaded document in a new tab */}
                <a href={selected.file} target="_blank" rel="noreferrer"
                  style={{ display: "inline-block", background: "#0c2244", border: "1px solid #1d4ed8", borderRadius: 6, padding: "8px 16px", color: "#60a5fa", fontSize: 12, textDecoration: "none", fontWeight: 600 }}>
                  OPEN PHYSICAL DOCUMENT
                </a>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <button onClick={() => handleApprove(selected)} style={{ background: "#0d3d2e", border: "1px solid #22c55e55", borderRadius: 8, padding: "12px", color: "#4ade80", cursor: "pointer" }}>APPROVE</button>
                <button onClick={() => setRejectModal(selected)} style={{ background: "#3d0d0d", border: "1px solid #ef444455", borderRadius: 8, padding: "12px", color: "#f87171", cursor: "pointer" }}>REJECT</button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Reject Modal */}
      {rejectModal && (
        <div style={{ position: "fixed", inset: 0, background: "#000000aa", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#0d1117", border: "1px solid #ef444433", borderRadius: 14, padding: "32px", width: "100%", maxWidth: 400 }}>
            <h4 style={{ color: "#fff", marginBottom: 12 }}>Provide Rejection Cause</h4>
            <textarea value={rejectNote} onChange={e => setRejectNote(e.target.value)} placeholder="Type cause (e.g., File is blurry, wrong amount)..."
              style={{ width: "100%", background: "#070b14", border: "1px solid #1e2a3a", borderRadius: 8, padding: "12px", color: "#fff", minHeight: 100, outline: "none", fontFamily: "inherit", fontSize: 12 }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
              <button onClick={() => setRejectModal(null)} style={{ background: "#161b22", border: "none", borderRadius: 8, color: "#94a3b8", cursor: "pointer" }}>Cancel</button>
              <button onClick={handleReject} disabled={!rejectNote.trim()} style={{ background: "#ef4444", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer" }}>Reject File</button>
            </div>
          </div>
        </div>
      )}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  );
}

// ─── ROOT CONTEXT ROUTER ───────────────────────────────────────────────────

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [submissions, setSubmissions] = useState({});
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (token) {
      // Pull and sync authentic MySQL Workbench table arrays
      fetch(`${API_BASE}/submissions`, { headers: { "Authorization": `Bearer ${token}` } })
        .then(res => res.json())
        .then(data => setSubmissions(data))
        .catch(err => console.error("Could not fetch submissions", err));

      fetch(`${API_BASE}/notifications`, { headers: { "Authorization": `Bearer ${token}` } })
        .then(res => res.json())
        .then(data => setNotifications(data))
        .catch(err => console.error("Could not fetch notifications", err));
    }
  }, [token]);

  const handleLogin = (u, t) => { setUser(u); setToken(t); };
  const handleLogout = () => { setUser(null); setToken(null); };

  if (!user) return <AuthenticationPortal onLogin={handleLogin} />;

  if (user.role === "student") {
    return (
      <StudentDashboard 
        user={user} 
        token={token} 
        submissions={submissions} 
        setSubmissions={setSubmissions} 
        notifications={notifications} 
        onLogout={handleLogout} 
      />
    );
  }

  return (
    <StaffDashboard 
      user={user} 
      token={token} 
      submissions={submissions} 
      setSubmissions={setSubmissions} 
      notifications={notifications} 
      setNotifications={setNotifications} 
      onLogout={handleLogout} 
    />
  );
}