import { useMemo } from 'react'

const SEV_ORDER = { HIGH: 0, MEDIUM: 1, LOW: 2 }
const SEV_COLOR = { HIGH: '#ff3c5f', MEDIUM: '#ffb84d', LOW: '#4daaff' }

export default function SuspiciousIPs({ alerts }) {
  const ipMap = useMemo(() => {
    const map = {}
    alerts.forEach(a => {
      if (!a.source_ip) return
      if (!map[a.source_ip]) {
        map[a.source_ip] = {
          ip: a.source_ip,
          count: 0,
          severity: a.severity,
          attackTypes: new Set(),
          maxConf: 0,
          lastSeen: a.timestamp,
        }
      }
      const entry = map[a.source_ip]
      entry.count++
      entry.attackTypes.add(a.attack_type)
      if (a.confidence > entry.maxConf) entry.maxConf = a.confidence
      if ((SEV_ORDER[a.severity] ?? 99) < (SEV_ORDER[entry.severity] ?? 99)) {
        entry.severity = a.severity
      }
      if (a.timestamp > entry.lastSeen) entry.lastSeen = a.timestamp
    })
    return Object.values(map)
      .sort((a, b) => (SEV_ORDER[a.severity] ?? 99) - (SEV_ORDER[b.severity] ?? 99))
      .slice(0, 15)
  }, [alerts])

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <span style={styles.title}>⚡ SUSPICIOUS IPs</span>
        <span style={styles.badge}>{ipMap.length} FLAGGED</span>
      </div>

      <div style={styles.tableHead}>
        <span>IP ADDRESS</span>
        <span>ATTACK TYPE</span>
        <span>HITS</span>
        <span>SCORE</span>
        <span>SEV</span>
      </div>

      <div style={styles.list}>
        {ipMap.length === 0 ? (
          <div style={styles.empty}>No suspicious IPs detected</div>
        ) : (
          ipMap.map((entry, i) => {
            const col = SEV_COLOR[entry.severity] || '#5a7090'
            const types = [...entry.attackTypes].slice(0, 2).join(', ')
            return (
              <div key={entry.ip} style={{
                ...styles.row,
                animationDelay: `${i * 0.04}s`,
                borderLeft: `2px solid ${col}30`,
              }}>
                <span style={styles.ipAddr}>{entry.ip}</span>
                <span style={styles.attackType} title={[...entry.attackTypes].join(', ')}>
                  {types}{entry.attackTypes.size > 2 ? ` +${entry.attackTypes.size - 2}` : ''}
                </span>
                <span style={{ color: col, fontFamily: "'Share Tech Mono', monospace", fontSize: 12 }}>
                  {entry.count}
                </span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: col }}>
                  {entry.maxConf.toFixed(0)}%
                </span>
                <span style={{
                  fontSize: 9,
                  fontFamily: "'Share Tech Mono', monospace",
                  padding: '2px 5px',
                  borderRadius: 2,
                  background: `${col}18`,
                  color: col,
                  border: `0.5px solid ${col}40`,
                }}>
                  {entry.severity}
                </span>
              </div>
            )
          })
        )}
      </div>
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
    color: '#ff3c5f',
    background: 'rgba(255,60,95,0.1)',
    border: '0.5px solid rgba(255,60,95,0.25)',
    borderRadius: 3,
    padding: '2px 7px',
  },
  tableHead: {
    display: 'grid',
    gridTemplateColumns: '140px 1fr 50px 60px 60px',
    gap: 8,
    padding: '6px 14px',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    color: '#2a4060',
    letterSpacing: 1,
    borderBottom: '0.5px solid #1a2535',
    background: '#090d18',
  },
  list: {
    maxHeight: 280,
    overflowY: 'auto',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '140px 1fr 50px 60px 60px',
    gap: 8,
    padding: '8px 14px',
    borderBottom: '0.5px solid #0f1826',
    alignItems: 'center',
    fontSize: 11,
  },
  ipAddr: {
    fontFamily: "'Share Tech Mono', monospace",
    color: '#4daaff',
    fontSize: 11,
  },
  attackType: {
    color: '#7a9ab8',
    fontSize: 11,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  empty: {
    padding: '30px 20px',
    textAlign: 'center',
    color: '#2a4060',
    fontSize: 12,
    fontFamily: "'Share Tech Mono', monospace",
  },
}
