import { useEffect, useState } from 'react'

function Card({ label, value, sub, accent, icon }) {
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    if (typeof value !== 'number') return
    const target = value
    const step = Math.ceil(target / 30)
    let current = 0
    const id = setInterval(() => {
      current = Math.min(current + step, target)
      setDisplayed(current)
      if (current >= target) clearInterval(id)
    }, 30)
    return () => clearInterval(id)
  }, [value])

  return (
    <div style={{ ...styles.card, borderTopColor: accent }}>
      <div style={styles.cardIcon}>{icon}</div>
      <div style={styles.label}>{label}</div>
      <div style={{ ...styles.value, color: accent }}>
        {typeof value === 'number' ? displayed.toLocaleString() : value || '—'}
      </div>
      <div style={styles.sub}>{sub}</div>
      <div style={{ ...styles.accentBar, background: accent }} />
    </div>
  )
}

export default function MetricCards({ stats }) {
  return (
    <div style={styles.grid}>
      <Card
        label="TOTAL THREATS"
        value={stats?.total_threats || 0}
        sub="All time detections"
        accent="#ff3c5f"
        icon="⚠"
      />
      <Card
        label="HIGH SEVERITY"
        value={stats?.high || 0}
        sub="Requires immediate action"
        accent="#ff3c5f"
        icon="🔴"
      />
      <Card
        label="MEDIUM SEVERITY"
        value={stats?.medium || 0}
        sub="Monitor closely"
        accent="#ffb84d"
        icon="🟡"
      />
      <Card
        label="LOW SEVERITY"
        value={stats?.low || 0}
        sub="Informational alerts"
        accent="#4daaff"
        icon="🔵"
      />
      <Card
        label="ATTACK TYPES"
        value={stats?.attack_distribution?.length || 0}
        sub="Distinct threat categories"
        accent="#00ff9d"
        icon="◈"
      />
    </div>
  )
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: 10,
  },
  card: {
    background: '#0d1221',
    border: '0.5px solid #1e2d42',
    borderTop: '2px solid',
    borderRadius: 8,
    padding: '14px 16px',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'default',
    transition: 'border-color 0.2s',
  },
  cardIcon: {
    fontSize: 16,
    marginBottom: 6,
    opacity: 0.8,
  },
  label: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    color: '#4a6080',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  value: {
    fontSize: 30,
    fontWeight: 700,
    lineHeight: 1,
    fontFamily: "'Exo 2', sans-serif",
    marginBottom: 4,
  },
  sub: {
    fontSize: 10,
    color: '#3a5070',
  },
  accentBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    opacity: 0.3,
  },
}
