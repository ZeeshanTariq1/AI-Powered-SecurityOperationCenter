import { useState, useMemo } from 'react'

export default function LogsTable({ logs, alerts }) {
  const [tab, setTab] = useState('alerts')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const PAGE_SIZE = 20

  const filteredAlerts = useMemo(() => {
    if (!search) return alerts
    const q = search.toLowerCase()
    return alerts.filter(a =>
      (a.attack_type || '').toLowerCase().includes(q) ||
      (a.source_ip || '').includes(q) ||
      (a.severity || '').toLowerCase().includes(q)
    )
  }, [alerts, search])

  const filteredLogs = useMemo(() => {
    if (!search) return logs
    const q = search.toLowerCase()
    return logs.filter(l =>
      (l.prediction || '').toLowerCase().includes(q)
    )
  }, [logs, search])

  const activeData = tab === 'alerts' ? filteredAlerts : filteredLogs
  const pageData = activeData.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
  const totalPages = Math.ceil(activeData.length / PAGE_SIZE)

  const SEV_COLOR = { HIGH: '#ff3c5f', MEDIUM: '#ffb84d', LOW: '#4daaff', NONE: '#3a5070' }

  return (
    <div style={styles.wrap}>
      {/* Header */}
      <div style={styles.header}>
        <div style={{ display: 'flex', gap: 8 }}>
          {['alerts', 'logs'].map(t => (
            <button
              key={t}
              style={{
                ...styles.tabBtn,
                color: tab === t ? '#00ff9d' : '#3a5070',
                borderBottom: tab === t ? '1px solid #00ff9d' : '1px solid transparent',
              }}
              onClick={() => { setTab(t); setPage(0) }}
            >
              {t === 'alerts' ? `⚠ ALERTS (${alerts.length})` : `≡ ALL LOGS (${logs.length})`}
            </button>
          ))}
        </div>
        <input
          style={styles.search}
          placeholder="Search..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(0) }}
        />
      </div>

      {/* Table */}
      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              {tab === 'alerts' ? (
                <>
                  <th style={styles.th}>TIMESTAMP</th>
                  <th style={styles.th}>ATTACK TYPE</th>
                  <th style={styles.th}>SOURCE IP</th>
                  <th style={styles.th}>PORT</th>
                  <th style={styles.th}>SEVERITY</th>
                  <th style={styles.th}>CONFIDENCE</th>
                  <th style={styles.th}>ALERT ID</th>
                </>
              ) : (
                <>
                  <th style={styles.th}>TIMESTAMP</th>
                  <th style={styles.th}>PREDICTION</th>
                  <th style={styles.th}>DEST PORT</th>
                  <th style={styles.th}>FLOW DURATION</th>
                  <th style={styles.th}>FWD PACKETS</th>
                  <th style={styles.th}>BWD PACKETS</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={7} style={styles.empty}>
                  {search ? 'No results matching your search' : 'No data available'}
                </td>
              </tr>
            ) : pageData.map((row, i) => {
              if (tab === 'alerts') {
                const col = SEV_COLOR[row.severity] || '#3a5070'
                return (
                  <tr key={i} style={styles.tr}>
                    <td style={styles.td}>
                      <span style={styles.mono}>
                        {row.timestamp ? new Date(row.timestamp).toLocaleString() : '—'}
                      </span>
                    </td>
                    <td style={{ ...styles.td, color: '#c8d8e8', fontWeight: 600 }}>
                      {row.attack_type || '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono, color: '#4daaff' }}>
                      {row.source_ip || '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono }}>{row.destination_port || '—'}</td>
                    <td style={styles.td}>
                      <span style={{
                        fontSize: 9,
                        padding: '2px 6px',
                        borderRadius: 2,
                        background: `${col}18`,
                        color: col,
                        border: `0.5px solid ${col}40`,
                        fontFamily: "'Share Tech Mono', monospace",
                      }}>
                        {row.severity || '—'}
                      </span>
                    </td>
                    <td style={{ ...styles.td, ...styles.mono, color: col }}>
                      {row.confidence ? `${row.confidence}%` : '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono, color: '#2a4060', fontSize: 10 }}>
                      {row.alert_id ? row.alert_id.slice(0, 8) + '...' : '—'}
                    </td>
                  </tr>
                )
              } else {
                const isThreat = row.prediction && row.prediction !== 'BENIGN'
                return (
                  <tr key={i} style={styles.tr}>
                    <td style={styles.td}>
                      <span style={styles.mono}>
                        {row.timestamp ? new Date(row.timestamp).toLocaleString() : '—'}
                      </span>
                    </td>
                    <td style={{ ...styles.td, color: isThreat ? '#ff3c5f' : '#00ff9d', fontWeight: 600 }}>
                      {row.prediction || '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono }}>
                      {row.flow_data?.['Destination Port'] ?? row.flow_data?.destination_port ?? '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono }}>
                      {row.flow_data?.['Flow Duration'] ?? row.flow_data?.flow_duration ?? '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono }}>
                      {row.flow_data?.['Total Fwd Packets'] ?? row.flow_data?.total_fwd_packets ?? '—'}
                    </td>
                    <td style={{ ...styles.td, ...styles.mono }}>
                      {row.flow_data?.['Total Backward Packets'] ?? row.flow_data?.total_backward_packets ?? '—'}
                    </td>
                  </tr>
                )
              }
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            style={styles.pageBtn}
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            ← PREV
          </button>
          <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: '#4a6080' }}>
            PAGE {page + 1} / {totalPages}
          </span>
          <button
            style={styles.pageBtn}
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
          >
            NEXT →
          </button>
        </div>
      )}
    </div>
  )
}

const styles = {
  wrap: {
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
    gap: 16,
  },
  tabBtn: {
    background: 'transparent',
    border: 'none',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 11,
    letterSpacing: 1,
    cursor: 'pointer',
    padding: '4px 0',
    transition: 'color 0.15s',
  },
  search: {
    background: '#090d18',
    border: '0.5px solid #1e2d42',
    borderRadius: 4,
    padding: '5px 10px',
    color: '#c8d8e8',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 11,
    width: 200,
    outline: 'none',
  },
  tableWrap: {
    overflowX: 'auto',
    maxHeight: '60vh',
    overflowY: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 11,
  },
  thead: {
    background: '#090d18',
    position: 'sticky',
    top: 0,
    zIndex: 2,
  },
  th: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    color: '#2a4060',
    letterSpacing: 1,
    padding: '8px 12px',
    textAlign: 'left',
    borderBottom: '0.5px solid #1a2535',
    whiteSpace: 'nowrap',
  },
  tr: {
    borderBottom: '0.5px solid #0f1826',
    transition: 'background 0.1s',
  },
  td: {
    padding: '7px 12px',
    color: '#7a9ab8',
    whiteSpace: 'nowrap',
  },
  mono: {
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 10,
  },
  empty: {
    padding: '40px',
    textAlign: 'center',
    color: '#2a4060',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 11,
  },
  pagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: '10px',
    borderTop: '0.5px solid #1a2535',
  },
  pageBtn: {
    background: 'transparent',
    border: '0.5px solid #1e2d42',
    borderRadius: 4,
    padding: '4px 10px',
    color: '#5a7090',
    fontFamily: "'Share Tech Mono', monospace",
    fontSize: 9,
    cursor: 'pointer',
    letterSpacing: 1,
    transition: 'all 0.15s',
  },
}
