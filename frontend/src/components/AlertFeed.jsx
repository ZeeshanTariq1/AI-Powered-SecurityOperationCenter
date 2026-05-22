import { useState, useRef, useEffect } from 'react'

const SEV_COLORS = {
  HIGH:   { bg: 'rgba(255,60,95,0.15)',  text: '#ff3c5f', border: 'rgba(255,60,95,0.3)' },
  MEDIUM: { bg: 'rgba(255,184,77,0.12)', text: '#ffb84d', border: 'rgba(255,184,77,0.25)' },
  LOW:    { bg: 'rgba(77,170,255,0.12)', text: '#4daaff', border: 'rgba(77,170,255,0.25)' },
  NONE:   { bg: 'rgba(90,112,144,0.1)',  text: '#5a7090', border: 'rgba(90,112,144,0.2)' },
}

function AlertItem({ alert, index }) {
  const sev = SEV_COLORS[alert.severity] || SEV_COLORS.NONE
  const ts = alert.timestamp
    ? new Date(alert.timestamp).toLocaleTimeString()
    : '--:--:--'

  return (
    <div style={{
      ...styles.item,
      animation: `slideIn 0.3s ease ${index * 0.03}s both`,
    }}>
      <div>
        <span style={{
          ...styles.sevBadge,
          background: sev.bg,
          color: sev.text,
          border: `0.5px solid ${sev.border}`,
        }}>
          {alert.severity || 'INFO'}
        </span>
      </div>
      <div style={styles.body}>
        <div style={styles.attackType}>{alert.attack_type || 'Unknown'}</div>
        <div style={styles.meta}>
          {alert.source_ip && <span style={styles.ip}>{alert.source_ip}</span>}
          {alert.destination_port && <span style={styles.dim}> → port {alert.destination_port}</span>}
          <span style={styles.time}> · {ts}</span>
        </div>
        {alert.confidence && (
          <div style={styles.confRow}>
            <div style={styles.confTrack}>
              <div style={{
                ...styles.confFill,
                width: `${alert.confidence}%`,
                background: sev.text,
              }} />
            </div>
            <span style={{ ...styles.confLabel, color: sev.text }}>{alert.confidence}%</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function AlertFeed({ alerts, severityFilter, setSeverityFilter }) {
  const listRef = useRef(null)
  const [autoScroll, setAutoScroll] = useState(true)

  useEffect(() => {
    if (autoScroll && listRef.current) {
      listRef.current.scrollTop = 0
    }
  }, [alerts, autoScroll])

  const filtered = severityFilter
    ? alerts.filter(a => a.severity === severityFilter)
    : alerts

  const sevCounts = {
    HIGH:   alerts.filter(a => a.severity === 'HIGH').length,
    MEDIUM: alerts.filter(a => a.severity === 'MEDIUM').length,
    LOW:    alerts.filter(a => a.severity === 'LOW').length,
  }

  return (
    <div style={styles.panel}>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.title}>
          <span style={styles.dot} />
          LIVE ALERT FEED
        </div>
        <span style={styles.countBadge}>{filtered.length} ALERTS</span>
      </div>

      {/* Severity filters */}
      <div style={styles.filters}>
        {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map(s => {
          const active = (s === 'ALL' && !severityFilter) || severityFilter === s
          const col = s === 'HIGH' ? '#ff3c5f' : s === 'MEDIUM' ? '#ffb84d' : s === 'LOW' ? '#4daaff' : '#5a7090'
          return (
            <button
              key={s}
              style={{
                ...styles.filterBtn,
                color: active ? col : '#3a5070',
                borderColor: active ? col : 'transparent',
                background: active ? `${col}18` : 'transparent',
              }}
              onClick={() => setSeverityFilter(s === 'ALL' ? null : s)}
            >
              {s}{s !== 'ALL' && ` (${sevCounts[s] || 0})`}
            </button>
          )
        })}
      </div>

      {/* Alert list */}
      <div
        ref={listRef}
        style={styles.list}
        onScroll={(e) => setAutoScroll(e.target.scrollTop < 10)}
      >
        {filtered.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: 28, marginBottom: 8, opacity: 0.4 }}>◎</div>
            <div style={{ color: '#3a5070', fontSize: 12 }}>No alerts detected</div>
            <div style={{ color: '#2a4060', fontSize: 10, marginTop: 4 }}>
              Run simulate_traffic.py to generate alerts
            </div>
          </div>
        ) : (
          filtered.map((alert, i) => (
            <AlertItem key={alert.alert_id || i} alert={alert} index={i} />
          ))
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
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 14px',
    borderBottom: '0.5px solid #1a2535',
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 11,
    color: '#5a7090',
    letterSpacing: 1.5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#ff3c5f',
    boxShadow: '0 0 6px #ff3c5f',
    animation: 'pulse 1.5s infinite',
  },
  countBadge: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    color: '#ff3c5f',
    background: 'rgba(255,60,95,0.1)',
    border: '0.5px solid rgba(255,60,95,0.25)',
    borderRadius: 3,
    padding: '2px 7px',
  },
  filters: {
    display: 'flex',
    gap: 4,
    padding: '6px 10px',
    borderBottom: '0.5px solid #111827',
  },
  filterBtn: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    letterSpacing: 0.5,
    padding: '3px 8px',
    borderRadius: 3,
    border: '0.5px solid',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  list: {
    overflowY: 'auto',
    maxHeight: 340,
    flex: 1,
  },
  item: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '9px 14px',
    borderBottom: '0.5px solid #0f1826',
    transition: 'background 0.15s',
  },
  sevBadge: {
    display: 'inline-block',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    padding: '2px 6px',
    borderRadius: 2,
    letterSpacing: 0.5,
    marginTop: 2,
    whiteSpace: 'nowrap',
  },
  body: {
    flex: 1,
    minWidth: 0,
  },
  attackType: {
    fontSize: 13,
    fontWeight: 600,
    color: '#c8d8e8',
    marginBottom: 2,
  },
  meta: {
    fontSize: 10,
    lineHeight: 1.4,
  },
  ip: {
    fontFamily: "'Share Tech Mono', monospace",
    color: '#4daaff',
  },
  dim: {
    color: '#3a5070',
  },
  time: {
    color: '#2a4060',
  },
  confRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  confTrack: {
    flex: 1,
    height: 2,
    background: '#1a2535',
    borderRadius: 1,
  },
  confFill: {
    height: '100%',
    borderRadius: 1,
    transition: 'width 0.4s ease',
  },
  confLabel: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    minWidth: 32,
    textAlign: 'right',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    textAlign: 'center',
  },
}
