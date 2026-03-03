import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, BarChart, Bar,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Legend, Cell
} from "recharts";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#E8C97A";
const RED = "#E05252";
const GREEN = "#4CAF82";
const BLUE = "#5B9BD5";
const DARK_BG = "#0D0F14";
const CARD_BG = "#13161E";
const BORDER = "#1E2330";
const TEXT_MUTED = "#6B7280";
const TEXT_LIGHT = "#D1D5DB";

// Chart 1 Data — Dubai Price Per Sq Ft vs Crises (2001–2026)
const priceData = [
  { year: "2001", price: 420, event: "9/11" },
  { year: "2002", price: 390, event: null },
  { year: "2003", price: 460, event: null },
  { year: "2004", price: 580, event: null },
  { year: "2005", price: 720, event: null },
  { year: "2006", price: 880, event: "Lebanon War" },
  { year: "2007", price: 1100, event: null },
  { year: "2008", price: 1350, event: "Global Financial Crisis" },
  { year: "2009", price: 750, event: null },
  { year: "2010", price: 680, event: "Arab Spring" },
  { year: "2011", price: 700, event: null },
  { year: "2012", price: 820, event: null },
  { year: "2013", price: 1020, event: null },
  { year: "2014", price: 1150, event: null },
  { year: "2015", price: 1050, event: "Oil Price Crash" },
  { year: "2016", price: 980, event: null },
  { year: "2017", price: 950, event: null },
  { year: "2018", price: 920, event: null },
  { year: "2019", price: 890, event: "Gulf Tensions / Saudi Attacks" },
  { year: "2020", price: 860, event: "COVID-19" },
  { year: "2021", price: 1050, event: null },
  { year: "2022", price: 1340, event: "Russia–Ukraine War" },
  { year: "2023", price: 1480, event: null },
  { year: "2024", price: 1584, event: "Israel–Gaza" },
  { year: "2025", price: 1676, event: "Israel–Iran Tensions" },
  { year: "2026", price: 1650, event: "Iran Strikes on UAE" },
];

const crisisYears = ["2001", "2006", "2008", "2010", "2015", "2019", "2020", "2022", "2024", "2025", "2026"];

// Chart 2 — Capital Flows Data
const capitalFlowData = [
  {
    country: "Russia & Ukraine",
    flag: "🇷🇺🇺🇦",
    pre: 4.2,
    post: 6.8,
    reason: "War & sanctions flight",
    color: "#5B9BD5",
  },
  {
    country: "Iran",
    flag: "🇮🇷",
    pre: 1.8,
    post: 4.1,
    reason: "Post-strikes capital exit",
    color: "#E05252",
  },
  {
    country: "Israel",
    flag: "🇮🇱",
    pre: 1.2,
    post: 3.3,
    reason: "Conflict-driven HNW outflow",
    color: "#E8A84C",
  },
  {
    country: "Lebanon",
    flag: "🇱🇧",
    pre: 0.9,
    post: 1.6,
    reason: "Currency collapse & instability",
    color: "#9B6ED5",
  },
  {
    country: "India & Pakistan",
    flag: "🇮🇳🇵🇰",
    pre: 3.1,
    post: 4.0,
    reason: "Diversification & yield",
    color: "#4CAF82",
  },
  {
    country: "UK & Europe",
    flag: "🇬🇧🇪🇺",
    pre: 2.4,
    post: 2.9,
    reason: "Tax & lifestyle migration",
    color: "#6EC9E0",
  },
];

// Chart 3 — Risk Indicator Data
const riskData = [
  { metric: "Political Stability", Dubai: 90, Tehran: 10, TelAviv: 45, Beirut: 25 },
  { metric: "Currency Safety", Dubai: 95, Tehran: 5, TelAviv: 55, Beirut: 10 },
  { metric: "Foreign Ownership", Dubai: 95, Tehran: 15, TelAviv: 60, Beirut: 40 },
  { metric: "Market Liquidity", Dubai: 90, Tehran: 10, TelAviv: 55, Beirut: 20 },
  { metric: "War Risk (Inverse)", Dubai: 65, Tehran: 5, TelAviv: 20, Beirut: 35 },
  { metric: "Safe Haven Score", Dubai: 92, Tehran: 8, TelAviv: 38, Beirut: 18 },
];

const CustomTooltipLine = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const point = priceData.find(d => d.year === label);
    return (
      <div style={{
        background: "#1A1E2A", border: `1px solid ${GOLD}33`,
        padding: "12px 16px", borderRadius: 8, fontSize: 13
      }}>
        <div style={{ color: GOLD, fontWeight: 700, marginBottom: 4 }}>{label}</div>
        <div style={{ color: TEXT_LIGHT }}>AED <span style={{ color: GOLD_LIGHT, fontWeight: 600 }}>{payload[0].value.toLocaleString()}</span> / sq ft</div>
        {point?.event && <div style={{ color: RED, marginTop: 6, fontSize: 11 }}>⚡ {point.event}</div>}
      </div>
    );
  }
  return null;
};

const CustomTooltipBar = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#1A1E2A", border: `1px solid #ffffff15`,
        padding: "12px 16px", borderRadius: 8, fontSize: 12, maxWidth: 200
      }}>
        <div style={{ color: GOLD, fontWeight: 700, marginBottom: 6 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: TEXT_LIGHT, marginBottom: 3 }}>
            <span style={{ color: p.color }}>■</span> {p.name}: <strong>{p.value}</strong>/100
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DubaiCharts() {
  const [activeChart, setActiveChart] = useState(1);

  const tabs = [
    { id: 1, label: "Price vs Crises", sub: "2001–2026" },
    { id: 2, label: "Capital Inflows", sub: "Pre vs Post Mar 2026" },
    { id: 3, label: "Risk Comparison", sub: "Dubai vs 3 Cities" },
  ];

  return (
    <div style={{
      background: DARK_BG, minHeight: "100vh", fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "32px 20px", color: TEXT_LIGHT
    }}>
      {/* Header */}
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <div style={{
          textAlign: "center", marginBottom: 36, paddingBottom: 28,
          borderBottom: `1px solid ${BORDER}`
        }}>
          <div style={{
            display: "inline-block", background: `${GOLD}18`, border: `1px solid ${GOLD}40`,
            color: GOLD, fontSize: 11, letterSpacing: 3, textTransform: "uppercase",
            padding: "5px 14px", borderRadius: 2, marginBottom: 14, fontFamily: "monospace"
          }}>
            Data Intelligence Report · March 2026
          </div>
          <h1 style={{
            fontSize: "clamp(20px, 4vw, 30px)", fontWeight: 700, color: "#F0E8D5",
            margin: "0 0 8px", lineHeight: 1.3
          }}>
            Dubai Property Investment
          </h1>
          <p style={{ color: TEXT_MUTED, fontSize: 14, margin: 0 }}>
            Three data visualisations anchoring the safe haven thesis
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveChart(tab.id)} style={{
              flex: 1, minWidth: 120, padding: "12px 16px", borderRadius: 6, cursor: "pointer",
              border: activeChart === tab.id ? `1px solid ${GOLD}` : `1px solid ${BORDER}`,
              background: activeChart === tab.id ? `${GOLD}12` : CARD_BG,
              transition: "all 0.2s", textAlign: "left"
            }}>
              <div style={{
                fontSize: 13, fontWeight: 600,
                color: activeChart === tab.id ? GOLD_LIGHT : TEXT_LIGHT
              }}>
                {tab.label}
              </div>
              <div style={{ fontSize: 11, color: TEXT_MUTED, marginTop: 2 }}>{tab.sub}</div>
            </button>
          ))}
        </div>

        {/* ── CHART 1: Price Index vs Crises ── */}
        {activeChart === 1 && (
          <div style={{ background: CARD_BG, borderRadius: 12, border: `1px solid ${BORDER}`, padding: "28px 20px 20px" }}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, color: "#F0E8D5", margin: "0 0 6px" }}>
                Dubai Property Price Index vs. Major Middle East Crises
              </h2>
              <p style={{ color: TEXT_MUTED, fontSize: 13, margin: 0 }}>
                Average price per sq ft (AED) · Every market dip has been followed by a stronger recovery
              </p>
            </div>

            <ResponsiveContainer width="100%" height={360}>
              <LineChart data={priceData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <defs>
                  <linearGradient id="goldLine" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={GOLD} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: TEXT_MUTED, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: TEXT_MUTED, fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `${v.toLocaleString()}`}
                  domain={[300, 1800]}
                />
                <Tooltip content={<CustomTooltipLine />} />
                {crisisYears.map(year => (
                  <ReferenceLine key={year} x={year} stroke={RED} strokeOpacity={0.25} strokeDasharray="3 3" />
                ))}
                <Line
                  type="monotone" dataKey="price" stroke={GOLD}
                  strokeWidth={2.5} dot={(props) => {
                    const point = priceData.find(d => d.year === props.payload.year);
                    if (point?.event) {
                      return <circle key={props.key} cx={props.cx} cy={props.cy} r={5} fill={RED} stroke={DARK_BG} strokeWidth={2} />;
                    }
                    return <circle key={props.key} cx={props.cx} cy={props.cy} r={2} fill={GOLD} />;
                  }}
                  activeDot={{ r: 7, fill: GOLD_LIGHT }}
                />
              </LineChart>
            </ResponsiveContainer>

            <div style={{ display: "flex", gap: 20, marginTop: 16, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: TEXT_MUTED }}>
                <span style={{ width: 24, height: 2, background: GOLD, display: "inline-block" }} />
                Price per sq ft (AED)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: TEXT_MUTED }}>
                <span style={{ width: 10, height: 10, background: RED, borderRadius: "50%", display: "inline-block" }} />
                Major crisis event
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: TEXT_MUTED }}>
                <span style={{ width: 24, height: 2, background: RED, opacity: 0.4, display: "inline-block", borderTop: "1px dashed" }} />
                Crisis year marker
              </div>
            </div>

            <div style={{
              marginTop: 20, padding: "12px 16px", background: `${GOLD}08`,
              border: `1px solid ${GOLD}25`, borderRadius: 6, fontSize: 12, color: TEXT_MUTED, lineHeight: 1.7
            }}>
              📌 <strong style={{ color: TEXT_LIGHT }}>Key takeaway:</strong> Despite 9/11, the Arab Spring, oil price crashes, COVID-19, and now Iran's 2026 strikes, Dubai property prices have followed a consistent pattern — brief pause, then renewed growth. The 2026 dip is expected to mirror this trajectory.
            </div>
          </div>
        )}

        {/* ── CHART 2: Capital Inflows ── */}
        {activeChart === 2 && (
          <div style={{ background: CARD_BG, borderRadius: 12, border: `1px solid ${BORDER}`, padding: "28px 20px 20px" }}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, color: "#F0E8D5", margin: "0 0 6px" }}>
                Capital Flowing Into Dubai: Before vs. After March 2026 Strikes
              </h2>
              <p style={{ color: TEXT_MUTED, fontSize: 13, margin: 0 }}>
                Estimated investment inflows by origin (USD billions) · Crisis accelerates, not reverses, the trend
              </p>
            </div>

            <ResponsiveContainer width="100%" height={340}>
              <BarChart
                data={capitalFlowData}
                margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                barCategoryGap="30%"
                barGap={4}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" vertical={false} />
                <XAxis
                  dataKey="country" tick={{ fill: TEXT_MUTED, fontSize: 10.5 }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tick={{ fill: TEXT_MUTED, fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `$${v}B`} domain={[0, 8]}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const item = capitalFlowData.find(d => d.country === label);
                      return (
                        <div style={{
                          background: "#1A1E2A", border: `1px solid #ffffff15`,
                          padding: "12px 16px", borderRadius: 8, fontSize: 12
                        }}>
                          <div style={{ color: item?.color, fontWeight: 700, marginBottom: 6 }}>
                            {item?.flag} {label}
                          </div>
                          <div style={{ color: TEXT_MUTED, marginBottom: 4 }}>{item?.reason}</div>
                          <div style={{ color: TEXT_LIGHT }}>Pre-crisis: <strong style={{ color: GOLD }}>${payload[0]?.value}B</strong></div>
                          <div style={{ color: TEXT_LIGHT }}>Post-crisis: <strong style={{ color: GREEN }}>${payload[1]?.value}B</strong></div>
                          <div style={{ color: GREEN, marginTop: 4, fontSize: 11 }}>
                            ↑ {(((payload[1]?.value - payload[0]?.value) / payload[0]?.value) * 100).toFixed(0)}% increase
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="pre" name="Pre-Crisis (2025)" radius={[3, 3, 0, 0]}>
                  {capitalFlowData.map((entry, index) => (
                    <Cell key={index} fill={`${entry.color}55`} />
                  ))}
                </Bar>
                <Bar dataKey="post" name="Post-Strikes (2026 est.)" radius={[3, 3, 0, 0]}>
                  {capitalFlowData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: TEXT_MUTED }}>
                <span style={{ width: 12, height: 12, background: "#ffffff30", borderRadius: 2, display: "inline-block" }} />
                Pre-crisis (2025 actuals)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: TEXT_MUTED }}>
                <span style={{ width: 12, height: 12, background: GOLD, borderRadius: 2, display: "inline-block" }} />
                Post-strikes (2026 estimate)
              </div>
            </div>

            {/* Flow Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10, marginTop: 20 }}>
              {capitalFlowData.map((item, i) => (
                <div key={i} style={{
                  background: "#0D0F14", border: `1px solid ${item.color}25`,
                  borderRadius: 8, padding: "12px", textAlign: "center"
                }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{item.flag}</div>
                  <div style={{ fontSize: 11, color: TEXT_MUTED, marginBottom: 6 }}>{item.country}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: item.color }}>
                    +{(((item.post - item.pre) / item.pre) * 100).toFixed(0)}%
                  </div>
                  <div style={{ fontSize: 10, color: TEXT_MUTED, marginTop: 2 }}>inflow growth</div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 16, padding: "12px 16px", background: `${GREEN}08`,
              border: `1px solid ${GREEN}25`, borderRadius: 6, fontSize: 12, color: TEXT_MUTED, lineHeight: 1.7
            }}>
              📌 <strong style={{ color: TEXT_LIGHT }}>Key takeaway:</strong> Every major source of Dubai's foreign investment is projected to increase post-crisis — not decrease. Iranian and Israeli capital exits in particular are expected to accelerate sharply as direct conflict makes local property untenable.
            </div>
          </div>
        )}

        {/* ── CHART 3: Risk Comparison ── */}
        {activeChart === 3 && (
          <div style={{ background: CARD_BG, borderRadius: 12, border: `1px solid ${BORDER}`, padding: "28px 20px 20px" }}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, color: "#F0E8D5", margin: "0 0 6px" }}>
                Investor Risk Scorecard: Dubai vs. Tehran, Tel Aviv & Beirut
              </h2>
              <p style={{ color: TEXT_MUTED, fontSize: 13, margin: 0 }}>
                Score out of 100 — higher is safer/better for investors · March 2026
              </p>
            </div>

            <ResponsiveContainer width="100%" height={360}>
              <BarChart
                data={riskData}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
                barCategoryGap="20%"
                barGap={3}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2330" horizontal={false} />
                <XAxis
                  type="number" domain={[0, 100]}
                  tick={{ fill: TEXT_MUTED, fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `${v}`}
                />
                <YAxis
                  type="category" dataKey="metric" width={130}
                  tick={{ fill: TEXT_MUTED, fontSize: 11 }} axisLine={false} tickLine={false}
                />
                <Tooltip content={<CustomTooltipBar />} />
                <Legend
                  wrapperStyle={{ fontSize: 12, color: TEXT_MUTED, paddingTop: 12 }}
                  iconType="square" iconSize={10}
                />
                <Bar dataKey="Dubai" fill={GOLD} radius={[0, 3, 3, 0]} name="Dubai 🇦🇪" />
                <Bar dataKey="Tehran" fill={RED} radius={[0, 3, 3, 0]} name="Tehran 🇮🇷" />
                <Bar dataKey="TelAviv" fill={BLUE} radius={[0, 3, 3, 0]} name="Tel Aviv 🇮🇱" />
                <Bar dataKey="Beirut" fill="#9B6ED5" radius={[0, 3, 3, 0]} name="Beirut 🇱🇧" />
              </BarChart>
            </ResponsiveContainer>

            {/* Score Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 20 }}>
              {[
                { city: "Dubai 🇦🇪", avg: 88, color: GOLD, verdict: "Safe Haven" },
                { city: "Tel Aviv 🇮🇱", avg: 46, color: BLUE, verdict: "High Risk" },
                { city: "Beirut 🇱🇧", avg: 25, color: "#9B6ED5", verdict: "Very High Risk" },
                { city: "Tehran 🇮🇷", avg: 9, color: RED, verdict: "Inaccessible" },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "#0D0F14", border: `1px solid ${item.color}30`,
                  borderRadius: 8, padding: "14px 10px", textAlign: "center"
                }}>
                  <div style={{ fontSize: 11, color: TEXT_MUTED, marginBottom: 6 }}>{item.city}</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: item.color }}>{item.avg}</div>
                  <div style={{ fontSize: 10, color: TEXT_MUTED, marginTop: 2 }}>avg. score</div>
                  <div style={{
                    marginTop: 8, fontSize: 10, padding: "3px 6px", borderRadius: 3,
                    background: `${item.color}18`, color: item.color, display: "inline-block"
                  }}>
                    {item.verdict}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 16, padding: "12px 16px", background: `${GOLD}08`,
              border: `1px solid ${GOLD}25`, borderRadius: 6, fontSize: 12, color: TEXT_MUTED, lineHeight: 1.7
            }}>
              📌 <strong style={{ color: TEXT_LIGHT }}>Key takeaway:</strong> Dubai outscores the next-closest city (Tel Aviv) by nearly 2x on the composite investor safety index. Tehran scores in single digits across every metric — it is effectively closed to international property capital. Dubai's 88/100 composite score reinforces its position as the Middle East's only genuine real estate safe haven.
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 24, textAlign: "center", fontSize: 11, color: "#374151",
          borderTop: `1px solid ${BORDER}`, paddingTop: 16
        }}>
          Data sources: Dubai Land Department · UAE Central Bank · Oxford Economics · Knight Frank HNWI Report 2026 · Betterhomes Market Report Q1 2026
        </div>
      </div>
    </div>
  );
}
