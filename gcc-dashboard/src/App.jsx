import { useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Cell, PieChart, Pie } from "recharts";

const employeeGrowth = [
  { year: "2021", count: 2920 },
  { year: "2022", count: 3128 },
  { year: "2023", count: 3287 },
  { year: "2024", count: 3258 },
];

const trainingHours = [
  { year: "2021", hours: 26 },
  { year: "2022", hours: 18 },
  { year: "2023", hours: 26 },
  { year: "2024", hours: 32 },
  { year: "2030 Goal", hours: 25 },
];

const womenData = [
  { category: "Top Mgmt", y2022: 6.9, y2023: 8.8, y2024: 5.9, goal: 25 },
  { category: "Middle Mgmt", y2022: 20.7, y2023: 23.2, y2024: 22.6, goal: 25 },
  { category: "Junior Mgmt", y2022: 10.6, y2023: 11.1, y2024: 10.4, goal: 20 },
];

const safetyData = [
  { metric: "Recordable Incidents", reduction: 35 },
  { metric: "Lost Workdays", reduction: 18 },
  { metric: "Vehicle Incidents", reduction: 33 },
  { metric: "Backing Incidents", reduction: 39 },
];

const kpis = [
  { label: "Total Employees", value: "3,258", sub: "+11.6% since 2021", icon: "👥", accent: "#0057FF" },
  { label: "Training Hrs/Employee", value: "32h", sub: "28% above 2030 goal", icon: "🎓", accent: "#00C9A7" },
  { label: "Safety Incident Reduction", value: "−35%", sub: "YoY 2024 vs 2023", icon: "🛡️", accent: "#FFB800" },
  { label: "GPTW Engagement", value: "78%", sub: "10th yr Mexico • 6th yr US", icon: "⭐", accent: "#FF6B35" },
  { label: "Community Investment", value: "$1.4M", sub: "54+ associations supported", icon: "🌱", accent: "#9B59B6" },
  { label: "New Hires 2024", value: "518", sub: "20.6% women hire rate", icon: "🚀", accent: "#E74C3C" },
];

const fvccs = [
  { label: "Leaders in FVCC", value: "475+" },
  { label: "Verifications Done", value: "13,750+" },
  { label: "Action Items ID'd", value: "1,300+" },
  { label: "2025 FVCC Target", value: "16,000+" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 8, padding: "10px 14px" }}>
        <p style={{ color: "#8ba3c7", fontSize: 12, margin: 0 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color || "#fff", fontSize: 14, margin: "2px 0", fontWeight: 600 }}>
            {p.name}: {p.value}{typeof p.value === "number" && p.name?.includes("hour") ? "h" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = ["overview", "people", "safety", "community"];

  return (
    <div style={{
      background: "#060E1A",
      minHeight: "100vh",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#E8EDF5",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D1B2A 0%, #0a2444 50%, #0D1B2A 100%)",
        borderBottom: "1px solid #1e3a5f",
        padding: "28px 40px 0",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #0057FF, #00C9A7)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff" }}>G</div>
              <span style={{ fontSize: 13, letterSpacing: 4, color: "#8ba3c7", textTransform: "uppercase" }}>GCC Group · Integrated Report 2024</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, color: "#fff", letterSpacing: -1 }}>
              Investor Intelligence Dashboard
            </h1>
            <p style={{ margin: "6px 0 0", color: "#6b8aad", fontSize: 14 }}>People · Safety · Community · Governance</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "#4a6a8a", letterSpacing: 2, textTransform: "uppercase" }}>Report Year</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#00C9A7" }}>2024</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? "#0057FF" : "transparent",
                color: activeTab === tab ? "#fff" : "#6b8aad",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px 8px 0 0",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 1,
                textTransform: "capitalize",
                transition: "all 0.2s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "32px 40px" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            {/* KPI Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
              {kpis.map((kpi, i) => (
                <div key={i} style={{
                  background: "#0D1B2A",
                  border: `1px solid ${kpi.accent}30`,
                  borderLeft: `3px solid ${kpi.accent}`,
                  borderRadius: 12,
                  padding: "20px 24px",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", top: 16, right: 20, fontSize: 28, opacity: 0.15 }}>{kpi.icon}</div>
                  <div style={{ fontSize: 11, color: "#4a6a8a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{kpi.label}</div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: kpi.accent, lineHeight: 1 }}>{kpi.value}</div>
                  <div style={{ fontSize: 12, color: "#6b8aad", marginTop: 6 }}>{kpi.sub}</div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Workforce Growth</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={employeeGrowth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                    <XAxis dataKey="year" tick={{ fill: "#4a6a8a", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4a6a8a", fontSize: 12 }} axisLine={false} tickLine={false} domain={[2800, 3400]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="count" stroke="#0057FF" strokeWidth={3} dot={{ fill: "#0057FF", r: 5 }} name="Employees" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Safety Improvements YoY 2024</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={safetyData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" horizontal={false} />
                    <XAxis type="number" tick={{ fill: "#4a6a8a", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 50]} tickFormatter={v => `${v}%`} />
                    <YAxis type="category" dataKey="metric" tick={{ fill: "#8ba3c7", fontSize: 11 }} axisLine={false} tickLine={false} width={130} />
                    <Tooltip content={<CustomTooltip />} formatter={(v) => [`${v}%`, "Reduction"]} />
                    <Bar dataKey="reduction" radius={[0, 6, 6, 0]} name="Reduction %">
                      {safetyData.map((_, i) => (
                        <Cell key={i} fill={["#00C9A7", "#0057FF", "#FFB800", "#FF6B35"][i]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Certification banner */}
            <div style={{ background: "linear-gradient(135deg, #0a1e35, #0d2a4a)", border: "1px solid #1e3a5f", borderRadius: 12, padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: "#4a6a8a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Great Place to Work®</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>Certified in Both Mexico & United States</div>
                <div style={{ fontSize: 13, color: "#6b8aad", marginTop: 4 }}>78% consolidated employee engagement · No gender satisfaction gap reported</div>
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 36, fontWeight: 700, color: "#00C9A7" }}>10th</div>
                  <div style={{ fontSize: 11, color: "#4a6a8a", textTransform: "uppercase", letterSpacing: 1 }}>Mexico</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 36, fontWeight: 700, color: "#0057FF" }}>6th</div>
                  <div style={{ fontSize: 11, color: "#4a6a8a", textTransform: "uppercase", letterSpacing: 1 }}>USA</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PEOPLE TAB */}
        {activeTab === "people" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Avg. Training Hours Per Employee</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={trainingHours}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                    <XAxis dataKey="year" tick={{ fill: "#4a6a8a", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4a6a8a", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 40]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="hours" radius={[6, 6, 0, 0]} name="hours">
                      {trainingHours.map((entry, i) => (
                        <Cell key={i} fill={entry.year === "2030 Goal" ? "#1e3a5f" : entry.year === "2024" ? "#00C9A7" : "#0057FF"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ fontSize: 12, color: "#4a6a8a", marginTop: 8 }}>2024: 32h — 28% ahead of 2030 target of 25h</div>
              </div>

              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 4px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Women in Management (%)</h3>
                <div style={{ fontSize: 12, color: "#4a6a8a", marginBottom: 16 }}>vs. 2030 target of 25%</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {womenData.map((d, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, color: "#8ba3c7" }}>{d.category}</span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: "#00C9A7" }}>{d.y2024}%</span>
                      </div>
                      <div style={{ height: 8, background: "#1e3a5f", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${(d.y2024 / 30) * 100}%`, background: "linear-gradient(90deg, #0057FF, #00C9A7)", borderRadius: 4 }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                        <span style={{ fontSize: 10, color: "#4a6a8a" }}>2022: {d.y2022}% → 2023: {d.y2023}%</span>
                        <span style={{ fontSize: 10, color: "#4a6a8a" }}>Target: {d.goal}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Programs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {[
                { title: "GCC University", stats: [["105,000+", "Training hours 2024"], ["32h", "Avg per employee"], ["83%", "Cybersecurity training uptake"]], color: "#0057FF" },
                { title: "Engineers in Training", stats: [["55", "Total participants since inception"], ["33", "Active trainees 2024"], ["16", "Promoted in 2024"]], color: "#00C9A7" },
                { title: "Cement Technical Institute", stats: [["12,924", "Training hours"], ["457", "Employees trained"], ["28h", "Avg per employee"]], color: "#FFB800" },
              ].map((prog, i) => (
                <div key={i} style={{ background: "#0D1B2A", border: `1px solid ${prog.color}30`, borderTop: `3px solid ${prog.color}`, borderRadius: 12, padding: "20px" }}>
                  <h4 style={{ margin: "0 0 16px", color: prog.color, fontSize: 14 }}>{prog.title}</h4>
                  {prog.stats.map(([val, lbl], j) => (
                    <div key={j} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>{val}</div>
                      <div style={{ fontSize: 11, color: "#4a6a8a" }}>{lbl}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SAFETY TAB */}
        {activeTab === "safety" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              {fvccs.map((f, i) => (
                <div key={i} style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "20px", textAlign: "center" }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: ["#0057FF", "#00C9A7", "#FFB800", "#FF6B35"][i] }}>{f.value}</div>
                  <div style={{ fontSize: 11, color: "#4a6a8a", marginTop: 6, textTransform: "uppercase", letterSpacing: 1 }}>{f.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>2024 Safety Reductions vs 2023</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={safetyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                    <XAxis dataKey="metric" tick={{ fill: "#4a6a8a", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4a6a8a", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                    <Tooltip content={<CustomTooltip />} formatter={(v) => [`${v}%`, "% Reduction"]} />
                    <Bar dataKey="reduction" radius={[6, 6, 0, 0]}>
                      {safetyData.map((_, i) => (
                        <Cell key={i} fill={["#00C9A7", "#0057FF", "#FFB800", "#FF6B35"][i]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Awards & Certifications 2024</h3>
                {[
                  { org: "Portland Cement Assoc.", award: "Safety Innovation Award", plant: "Tijeras Plant", color: "#0057FF" },
                  { org: "PCA", award: "Chairman's Safety Performance Award", plant: "Odessa Plant (Zero injuries)", color: "#00C9A7" },
                  { org: "NRMCA", award: "Excellence in Safety – Gold Level", plant: "22 US Ready-Mix Plants", color: "#FFB800" },
                  { org: "CANACEM", award: "Health & Safety Innovations", plant: "Samalayuca + MX Transport", color: "#FF6B35" },
                  { org: "ISO", award: "Quality, Environmental & Safety", plant: "Mexico + Pueblo + Trident", color: "#9B59B6" },
                ].map((a, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #1e3a5f" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, color: "#E8EDF5", fontWeight: 600 }}>{a.award}</div>
                      <div style={{ fontSize: 11, color: "#4a6a8a" }}>{a.org} · {a.plant}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "linear-gradient(135deg, #0a1e35, #0a2a1e)", border: "1px solid #1e3a5f", borderRadius: 12, padding: "20px 28px" }}>
              <div style={{ fontSize: 11, color: "#4a6a8a", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Driver Safety Program 2024</div>
              <div style={{ display: "flex", gap: 40 }}>
                {[["560+", "US drivers trained", "#0057FF"], ["2,000h", "Training hours US", "#00C9A7"], ["150+", "MX simulator drivers", "#FFB800"], ["$160K", "New simulator investment", "#FF6B35"], ["−33%", "Vehicle incidents", "#9B59B6"]].map(([val, lbl, col]) => (
                  <div key={lbl}>
                    <div style={{ fontSize: 26, fontWeight: 700, color: col }}>{val}</div>
                    <div style={{ fontSize: 11, color: "#4a6a8a" }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMMUNITY TAB */}
        {activeTab === "community" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              {[
                ["$1.4M", "Community investment", "#00C9A7"],
                ["932h", "Volunteer hours", "#0057FF"],
                ["54+", "Associations supported", "#FFB800"],
                ["88%", "Local hire rate", "#FF6B35"],
              ].map(([val, lbl, col]) => (
                <div key={lbl} style={{ background: "#0D1B2A", border: `1px solid ${col}30`, borderRadius: 12, padding: "24px", textAlign: "center" }}>
                  <div style={{ fontSize: 34, fontWeight: 700, color: col }}>{val}</div>
                  <div style={{ fontSize: 12, color: "#6b8aad", marginTop: 6 }}>{lbl}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Community Impact Areas</h3>
                {[
                  { area: "Children & Vulnerable Groups", items: ["200 children supported", "75,555 meals served", "131 reached satisfactory education", "186 winter coats donated"], color: "#0057FF" },
                  { area: "Education & Scholarships", items: ["9 scholarships granted", "30 computers donated to schools", "GCC Foundation college tuition program"], color: "#00C9A7" },
                  { area: "Sustainable Development", items: ["4 parks rehabilitated (Chihuahua)", "Tree planting programs", "Peregrine Falcon habitat support (Trident)"], color: "#FFB800" },
                ].map((item, i) => (
                  <div key={i} style={{ marginBottom: 16, paddingLeft: 12, borderLeft: `3px solid ${item.color}` }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: item.color, marginBottom: 6 }}>{item.area}</div>
                    {item.items.map((it, j) => <div key={j} style={{ fontSize: 12, color: "#6b8aad", marginBottom: 2 }}>· {it}</div>)}
                  </div>
                ))}
              </div>

              <div style={{ background: "#0D1B2A", border: "1px solid #1e3a5f", borderRadius: 12, padding: "24px" }}>
                <h3 style={{ margin: "0 0 20px", fontSize: 15, color: "#8ba3c7", letterSpacing: 1, textTransform: "uppercase" }}>Supplier Responsibility</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 20 }}>
                  {[
                    { label: "Local Suppliers (by spend)", val: 51, color: "#00C9A7" },
                    { label: "Ethics Code Compliant", val: 100, color: "#0057FF" },
                    { label: "Procure-to-Pay Time Reduction", val: 40, color: "#FFB800" },
                  ].map((s, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, color: "#8ba3c7" }}>{s.label}</span>
                        <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.val}%</span>
                      </div>
                      <div style={{ height: 6, background: "#1e3a5f", borderRadius: 3 }}>
                        <div style={{ height: "100%", width: `${s.val}%`, background: s.color, borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#0a1e35", borderRadius: 8, padding: "14px 16px" }}>
                  <div style={{ fontSize: 12, color: "#4a6a8a", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Socially Responsible Enterprise</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: "#00C9A7" }}>19th consecutive year</div>
                  <div style={{ fontSize: 12, color: "#6b8aad", marginTop: 4 }}>Recognized in Mexico · GCC Foundation since 2006</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #1e3a5f", padding: "16px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: "#2a4a6a", letterSpacing: 1 }}>GCC INTEGRATED REPORT 2024</span>
        <span style={{ fontSize: 11, color: "#2a4a6a" }}>Data sourced from GCC 2024 Integrated Report · People Section</span>
      </div>
    </div>
  );
}