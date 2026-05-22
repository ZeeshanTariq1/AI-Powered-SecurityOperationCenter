import { useState, useEffect, useCallback } from 'react'
import MetricCards from './components/MetricCards.jsx'
import AlertFeed from './components/AlertFeed.jsx'
import TrafficChart from './components/TrafficChart.jsx'
import SuspiciousIPs from './components/SuspiciousIPs.jsx'
import AttackDistribution from './components/AttackDistribution.jsx'
import LogsTable from './components/LogsTable.jsx'
import PredictForm from './components/PredictForm.jsx'
import Navbar from './components/Navbar.jsx'
import { getAlerts, getAlertStats, getLogs, healthCheck } from './api.js'

export default function App() {
  const [alerts, setAlerts] = useState([])
  const [stats, setStats] = useState(null)
  const [logs, setLogs] = useState([])
  const [activeTab, setActiveTab] = useState('dashboard')
  const [apiStatus, setApiStatus] = useState('checking')
  const [lastRefresh, setLastRefresh] = useState(null)
  const [severityFilter, setSeverityFilter] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      const [alertRes, statsRes, logsRes] = await Promise.all([
        getAlerts(100, severityFilter),
        getAlertStats(),
        getLogs(200)
      ])
      setAlerts(alertRes.data.alerts || [])
      setStats(statsRes.data)
      setLogs(logsRes.data.logs || [])
      setLastRefresh(new Date())
      setApiStatus('online')
    } catch (err) {
      console.error('Fetch error:', err)
      setApiStatus('offline')
    }
  }, [severityFilter])

  useEffect(() => {
    healthCheck()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'))
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [fetchData])

  return (
    <div style={styles.app}>
      {/* Background grid effect */}
      <div style={styles.gridBg} />

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiStatus={apiStatus}
        lastRefresh={lastRefresh}
        alertCount={stats?.total_threats || 0}
      />

      <main style={styles.main}>
        {activeTab === 'dashboard' && (
          <div style={styles.dashLayout}>
            <MetricCards stats={stats} />

            <div style={styles.row2}>
              <AlertFeed
                alerts={alerts}
                severityFilter={severityFilter}
                setSeverityFilter={setSeverityFilter}
              />
              <TrafficChart logs={logs} alerts={alerts} />
            </div>

            <div style={styles.row3}>
              <SuspiciousIPs alerts={alerts} />
              <AttackDistribution stats={stats} />
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <LogsTable logs={logs} alerts={alerts} />
        )}

        {activeTab === 'predict' && (
          <PredictForm onNewAlert={fetchData} />
        )}
      </main>
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    background: '#070b14',
    position: 'relative',
  },
  gridBg: {
    position: 'fixed',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(0,255,157,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,157,0.02) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
    pointerEvents: 'none',
    zIndex: 0,
  },
  main: {
    position: 'relative',
    zIndex: 1,
    padding: '16px',
    maxWidth: '1600px',
    margin: '0 auto',
  },
  dashLayout: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  row2: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  row3: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
}
