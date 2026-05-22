import { useState, useEffect, useRef } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts'

const MAX_POINTS = 30

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={styles.tooltip}>
      <div style={styles.tooltipTitle}>T+{label}s</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, fontSize: 11, fontFamily: "'Share Tech Mono', monospace" }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  )
}

export default function TrafficChart({ logs, alerts }) {
  const [data, setData] = useState([])
  const indexRef = useRef(0)
  const prevLogsLen = useRef(0)
  const prevAlertsLen = useRef(0)

  useEffect(() => {
    // Initialize with zeros
    const initial = Array.from({ length: MAX_POINTS }, (_, i) => ({
      t: i, packets: 0, threats: 0, benign: 0
    }))
    setData(initial)
    indexRef.current = MAX_POINTS
  }, [])

  useEffect(() => {
    // Every time logs or alerts update (every 5s from App.jsx),
    // add a real data point based on actual API data
    const totalLogs = logs?.length || 0
    const totalAlerts = alerts?.length || 0

    // Calculate new flows since last tick
    const newPackets = Math.max(0, totalLogs - prevLogsLen.current)
    const newThreats = Math.max(0, totalAlerts - prevAlertsLen.current)
    const newBenign = Math.max(0, newPackets - newThreats)

    prevLogsLen.current = totalLogs
    prevAlertsLen.current = totalAlerts

    const pt = {
      t: indexRef.current++,
      packets: newPackets,
      threats: newThreats,
      benign: newBenign,
    }

    setData(prev => [...prev.slice(-MAX_POINTS + 1), pt])
  }, [logs, alerts])  // fires whenever App.jsx refreshes data

  const peakPackets = data.length ? Math.max(...data.map(d => d.packets)) : 0
  const peakThreats = data.length ? Math.max(...data.map(d => d.threats)) : 0
  const avgLoad = data.length
    ? Math.floor(data.reduce((s, d) => s + d.packets, 0) / data.length)
    : 0

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <span style={styles.title}>LIVE TRAFFIC MONITOR</span>
        <div style={styles.legend}>
          <span style={{ color: '#00ff9d' }}>━ Packets/s</span>
          <span style={{ color: '#ff3c5f' }}>━ Threats</span>
          <span style={{ color: '#4daaff' }}>━ Normal Traffic</span>
        </div>
      </div>

      <div style={styles.chartWrap}>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff9d" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00ff9d" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff3c5f" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#ff3c5f" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4daaff" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#4daaff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2535" vertical={false} />
            <XAxis dataKey="t" hide />
            <YAxis
              tick={{ fill: '#3a5070', fontSize: 9, fontFamily: 'Share Tech Mono' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="packets" name="Packets/s"
              stroke="#00ff9d" strokeWidth={1.5} fill="url(#gradGreen)"
              dot={false} isAnimationActive={false} />
            <Area type="monotone" dataKey="benign" name="Benign"
              stroke="#4daaff" strokeWidth={1} fill="url(#gradBlue)"
              dot={false} isAnimationActive={false} />
            <Area type="monotone" dataKey="threats" name="Threats"
              stroke="#ff3c5f" strokeWidth={1.5} fill="url(#gradRed)"
              dot={false} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.statsRow}>
        {[
          { label: 'Peak Packets', val: peakPackets, color: '#00ff9d' },
          { label: 'Peak Threats', val: peakThreats, color: '#ff3c5f' },
          { label: 'Avg Load',     val: avgLoad,     color: '#4daaff' },
        ].map(s => (
          <div key={s.label} style={styles.miniStat}>
            <div style={{ fontSize: 9, color: '#3a5070', fontFamily: "'Share Tech Mono', monospace", letterSpacing: 1 }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: s.color, fontFamily: "'Exo 2', sans-serif" }}>
              {s.val.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  panel: { background: '#0d1221', border: '0.5px solid #1e2d42', borderRadius: 8, overflow: 'hidden' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '0.5px solid #1a2535' },
  title: { fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: '#5a7090', letterSpacing: 1.5 },
  legend: { display: 'flex', gap: 12, fontFamily: "'Share Tech Mono', monospace", fontSize: 10 },
  chartWrap: { padding: '10px 4px 0' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderTop: '0.5px solid #1a2535', marginTop: 8 },
  miniStat: { padding: '8px 14px', borderRight: '0.5px solid #1a2535' },
  tooltip: { background: '#0a0e1a', border: '0.5px solid #1e2d42', borderRadius: 4, padding: '6px 10px' },
  tooltipTitle: { fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: '#5a7090', marginBottom: 4 },
}