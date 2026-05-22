import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const COLORS = ['#ff3c5f', '#ffb84d', '#4daaff', '#00ff9d', '#ff6b9d', '#a78bfa', '#34d399', '#f59e0b']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div style={styles.tooltip}>
      <div style={{ color: d.payload.fill, fontSize: 12, fontWeight: 600 }}>{d.name}</div>
      <div style={{ color: '#c8d8e8', fontFamily: "'Share Tech Mono', monospace", fontSize: 11 }}>
        Count: {d.value}
      </div>
      <div style={{ color: '#5a7090', fontSize: 10 }}>
        {((d.value / d.payload.total) * 100).toFixed(1)}% of threats
      </div>
    </div>
  )
}

export default function AttackDistribution({ stats }) {
  const raw = stats?.attack_distribution || []
  const total = raw.reduce((s, d) => s + d.count, 0)

  const data = raw
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
    .map(d => ({ name: d._id || 'Unknown', value: d.count, total }))

  const empty = data.length === 0
  const placeholder = empty ? [
    { name: 'DDoS', value: 34, total: 100 },
    { name: 'Port Scan', value: 22, total: 100 },
    { name: 'Brute Force', value: 18, total: 100 },
    { name: 'SQL Inject', value: 12, total: 100 },
    { name: 'Bot', value: 8, total: 100 },
    { name: 'DNS Tunnel', value: 6, total: 100 },
  ] : data

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <span style={styles.title}>◈ ATTACK DISTRIBUTION</span>
        <span style={styles.badge}>
          {empty ? 'DEMO' : `${total} TOTAL`}
        </span>
      </div>

      <div style={{ display: 'flex', padding: '10px 14px', gap: 16 }}>
        {/* Pie chart */}
        <div style={{ width: 180, height: 200, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={placeholder}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
              >
                {placeholder.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div style={styles.legendList}>
          {placeholder.map((entry, i) => {
            const col = COLORS[i % COLORS.length]
            const pct = ((entry.value / (total || entry.total)) * 100).toFixed(1)
            return (
              <div key={entry.name} style={styles.legendRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: 2, background: col, flexShrink: 0,
                  }} />
                  <span style={styles.legendName}>{entry.name}</span>
                </div>
                <div style={styles.barWrap}>
                  <div style={{ ...styles.barFill, width: `${pct}%`, background: col }} />
                </div>
                <span style={{ ...styles.pct, color: col }}>{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>

      {empty && (
        <div style={styles.demoNote}>
          ⚠ Showing demo data — run simulate_traffic.py to see real distributions
        </div>
      )}
    </div>
  )
}

const styles = {
  panel: {
    background: '#0d1221',
    border: '0.5px solid #1e2d42',
    borderRadius: 8,
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 14px',
    borderBottom: '0.5px solid #1a2535',
  },
  title: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 11,
    color: '#5a7090',
    letterSpacing: 1.5,
  },
  badge: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    color: '#ffb84d',
    background: 'rgba(255,184,77,0.1)',
    border: '0.5px solid rgba(255,184,77,0.25)',
    borderRadius: 3,
    padding: '2px 7px',
  },
  legendList: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 6,
  },
  legendRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  legendName: {
    fontSize: 10,
    color: '#7a9ab8',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    flex: 1,
  },
  barWrap: {
    width: 50,
    height: 3,
    background: '#1a2535',
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
  pct: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    minWidth: 32,
    textAlign: 'right',
  },
  tooltip: {
    background: '#0a0e1a',
    border: '0.5px solid #1e2d42',
    borderRadius: 4,
    padding: '6px 10px',
  },
  demoNote: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    color: '#3a5070',
    padding: '6px 14px 10px',
    letterSpacing: 0.5,
  },
}
