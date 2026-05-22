import { useState, useEffect } from 'react'

export default function Navbar({ activeTab, setActiveTab, apiStatus, lastRefresh, alertCount }) {
  const [clock, setClock] = useState('')

  useEffect(() => {
    const tick = () => setClock(new Date().toTimeString().slice(0, 8))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const tabs = [
    { id: 'dashboard', label: '◈ DASHBOARD' },
    { id: 'logs', label: '≡ LOGS & HISTORY' },
    { id: 'predict', label: '⬡ AI CLASSIFY' },
  ]

  return (
    <nav style={styles.nav}>
      {/* Left — Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}>⬡</div>
        <div>
          <div style={styles.logoText}>NEURAL-SOC</div>
          <div style={styles.logoSub}>AI Security Operations Center</div>
        </div>
      </div>

      {/* Center — Tabs */}
      <div style={styles.tabs}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            style={{
              ...styles.tab,
              ...(activeTab === tab.id ? styles.tabActive : {}),
            }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.id === 'dashboard' && alertCount > 0 && (
              <span style={styles.alertBadge}>{alertCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Right — Status */}
      <div style={styles.statusBar}>
        <div style={styles.statusItem}>
          <div style={{
            ...styles.statusDot,
            background: apiStatus === 'online' ? '#00ff9d' : apiStatus === 'offline' ? '#ff3c5f' : '#ffb84d',
            boxShadow: apiStatus === 'online' ? '0 0 6px #00ff9d' : 'none',
          }} />
          <span style={{ color: apiStatus === 'online' ? '#00ff9d' : '#ff3c5f', fontSize: 11 }}>
            {apiStatus.toUpperCase()}
          </span>
        </div>
        <div style={styles.clockBox}>{clock}</div>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 20px',
    background: 'rgba(10,14,26,0.95)',
    borderBottom: '1px solid #1a2535',
    backdropFilter: 'blur(10px)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    fontSize: 24,
    color: '#00ff9d',
    lineHeight: 1,
  },
  logoText: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 16,
    color: '#00ff9d',
    letterSpacing: 3,
    lineHeight: 1.1,
  },
  logoSub: {
    fontSize: 10,
    color: '#4a6080',
    letterSpacing: 1.5,
    marginTop: 2,
  },
  tabs: {
    display: 'flex',
    gap: 4,
  },
  tab: {
    background: 'transparent',
    border: '0.5px solid transparent',
    borderRadius: 6,
    padding: '6px 14px',
    color: '#5a7090',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 11,
    letterSpacing: 1,
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  tabActive: {
    background: 'rgba(0,255,157,0.08)',
    border: '0.5px solid rgba(0,255,157,0.3)',
    color: '#00ff9d',
  },
  alertBadge: {
    background: '#ff3c5f',
    color: '#fff',
    fontSize: 9,
    padding: '1px 5px',
    borderRadius: 10,
    fontFamily: 'Rajdhani, sans-serif',
    fontWeight: 700,
  },
  statusBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  statusItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    animation: 'none',
  },
  clockBox: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 13,
    color: '#4a6080',
    background: '#0d1221',
    border: '0.5px solid #1e2d42',
    borderRadius: 4,
    padding: '3px 8px',
  },
}
