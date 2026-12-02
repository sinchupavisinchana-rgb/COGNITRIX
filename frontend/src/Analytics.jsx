
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from "recharts";

import {
  Activity,
  FileText,
  BrainCircuit,
  Network,
  Search,
  TrendingUp
} from "lucide-react";

import "./Analytics.css";

const COLORS = ["#36d6b0", "#56a9d9", "#a78bfa"];

function Metric({ icon: Icon, title, value, description }) {
  return (
    <div className="analytics-metric">
      <div className="analytics-metric-top">
        <span>{title}</span>
        <Icon size={19} />
      </div>
      <strong>{value}</strong>
      <small>{description}</small>
    </div>
  );
}

export default function Analytics({
  documentCount = 0,
  analysis = null,
  graph = null,
  searchCount = 0
}) {
  const entityCount = analysis?.entity_count || 0;
  const conceptCount = analysis?.concept_count || 0;
  const relationshipCount = graph?.statistics?.total_relationships || 0;
  const nodeCount = graph?.statistics?.total_nodes || 0;

  const distribution = [
    { name: "Entities", value: entityCount },
    { name: "Concepts", value: conceptCount },
    { name: "Relationships", value: relationshipCount }
  ].filter(item => item.value > 0);

  const concepts = (analysis?.concepts || [])
    .slice(0, 8)
    .map(item => ({
      name: item.concept,
      importance: Number((item.importance * 100).toFixed(2))
    }));

  const activity = [
    { name: "Documents", total: documentCount },
    { name: "Searches", total: searchCount },
    { name: "Entities", total: entityCount },
    { name: "Concepts", total: conceptCount },
    { name: "Graph Nodes", total: nodeCount }
  ];

  const totalKnowledge = entityCount + conceptCount + relationshipCount;

  return (
    <div className="analytics-page">
      <div className="analytics-intro">
        <div>
          <span className="analytics-eyebrow">
            <Activity size={15} /> KNOWLEDGE INTELLIGENCE
          </span>
          <h2>Analytics Overview</h2>
          <p>Understand your documents, discovered concepts and knowledge relationships.</p>
        </div>
        <div className="analytics-live">
          <span /> LIVE SESSION DATA
        </div>
      </div>

      <div className="analytics-metrics">
        <Metric
          icon={FileText}
          title="Documents"
          value={documentCount}
          description="Uploaded this session"
        />
        <Metric
          icon={BrainCircuit}
          title="Entities"
          value={entityCount}
          description="Recognized entities"
        />
        <Metric
          icon={Network}
          title="Relationships"
          value={relationshipCount}
          description="Graph connections"
        />
        <Metric
          icon={Search}
          title="Searches"
          value={searchCount}
          description="Searches this session"
        />
      </div>

      <div className="analytics-chart-grid">
        <section className="analytics-panel activity-panel">
          <div className="analytics-panel-heading">
            <div>
              <span>WORKSPACE PERFORMANCE</span>
              <h3>Knowledge activity</h3>
            </div>
            <TrendingUp size={20} />
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activity}>
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#36d6b0" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#36d6b0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#29414c" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="name" stroke="#91a6af" tick={{ fontSize: 10 }} />
                <YAxis stroke="#91a6af" allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{
                    background: "#102630",
                    border: "1px solid #34545c",
                    borderRadius: 9,
                    color: "#e8f1f4"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#36d6b0"
                  strokeWidth={3}
                  fill="url(#activityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-note">Current session totals, not historical daily activity.</p>
        </section>

        <section className="analytics-panel distribution-panel">
          <div className="analytics-panel-heading">
            <div>
              <span>KNOWLEDGE STRUCTURE</span>
              <h3>Knowledge distribution</h3>
            </div>
            <BrainCircuit size={20} />
          </div>

          {distribution.length > 0 ? (
            <>
              <div className="chart-container donut-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={95}
                      paddingAngle={4}
                    >
                      {distribution.map((item, index) => (
                        <Cell key={item.name} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#102630",
                        border: "1px solid #34545c",
                        borderRadius: 9,
                        color: "#e8f1f4"
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center">
                  <strong>{totalKnowledge}</strong>
                  <span>DISCOVERED</span>
                </div>
              </div>
              <div className="distribution-legend">
                {distribution.map((item, index) => (
                  <div key={item.name}>
                    <span>
                      <i style={{ background: COLORS[index % COLORS.length] }} />
                      {item.name}
                    </span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="analytics-empty">
              <BrainCircuit size={30} />
              <strong>No knowledge data yet</strong>
              <span>Upload and analyze a document to see its distribution.</span>
            </div>
          )}
        </section>
      </div>

      <section className="analytics-panel concepts-panel">
        <div className="analytics-panel-heading">
          <div>
            <span>AI DISCOVERY INSIGHTS</span>
            <h3>Top discovered concepts</h3>
          </div>
          <BrainCircuit size={20} />
        </div>

        {concepts.length > 0 ? (
          <div className="concept-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={concepts} layout="vertical" margin={{ left: 15, right: 25 }}>
                <CartesianGrid stroke="#29414c" strokeDasharray="4 4" horizontal={false} />
                <XAxis type="number" stroke="#91a6af" tick={{ fontSize: 10 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={115}
                  stroke="#91a6af"
                  tick={{ fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "#102630",
                    border: "1px solid #34545c",
                    borderRadius: 9,
                    color: "#e8f1f4"
                  }}
                  formatter={(value) => [`${value}%`, "Importance"]}
                />
                <Bar dataKey="importance" fill="#36d6b0" radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="analytics-empty">
            <TrendingUp size={30} />
            <strong>Concept insights will appear here</strong>
            <span>Analyze an uploaded document to discover and rank its important concepts.</span>
          </div>
        )}
      </section>

      <div className="analytics-footer">
        <Activity size={15} />
        Analytics are calculated from the data currently available in this browser session.
      </div>
    </div>
  );
}
