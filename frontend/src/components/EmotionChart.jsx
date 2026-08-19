import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const EMOTION_COLORS = {
  anger: "#e05252",
  fear: "#e0813a",
  disgust: "#a78bfa",
  sadness: "#6b9fd4",
  joy: "#52b788",
  surprise: "#e8c547",
  neutral: "#7a7875",
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0];
    return (
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        padding: "0.5rem 0.75rem",
        fontFamily: "var(--font-mono)",
        fontSize: "0.72rem",
        color: "var(--text)",
      }}>
        <div style={{ color: EMOTION_COLORS[name] || "var(--accent)" }}>{name}</div>
        <div>{value}%</div>
      </div>
    );
  }
  return null;
};

export default function EmotionChart({ emotions }) {
  const data = emotions.map((e) => ({
    name: e.label.toLowerCase(),
    value: e.score,
  }));

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "6px",
      padding: "1.25rem",
    }}>
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        color: "var(--text-muted)",
        letterSpacing: "0.08em",
        marginBottom: "1rem",
      }}>
        EMOTION BREAKDOWN
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
          <XAxis
            dataKey="name"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 10, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontFamily: "var(--font-mono)", fontSize: 10, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="value" radius={[3, 3, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={EMOTION_COLORS[entry.name] || "var(--accent)"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}