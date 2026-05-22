import { useState } from 'react'
import { predict } from '../api.js'

// Real rows from your exact dataset
const SAMPLE_FLOWS = {
  'Normal Traffic': {
    'Destination Port': 22, 'Flow Duration': 1266342, 'Total Fwd Packets': 41,
    'Total Length of Fwd Packets': 2664, 'Fwd Packet Length Max': 456,
    'Fwd Packet Length Min': 0, 'Fwd Packet Length Mean': 64.97560976,
    'Fwd Packet Length Std': 109.864573, 'Bwd Packet Length Max': 976,
    'Bwd Packet Length Min': 0, 'Bwd Packet Length Mean': 158.0454545,
    'Bwd Packet Length Std': 312.6752498, 'Flow Bytes/s': 7595.10464,
    'Flow Packets/s': 67.12246771, 'Flow IAT Mean': 15075.5,
    'Flow IAT Std': 104051.3997, 'Flow IAT Max': 948537, 'Flow IAT Min': 0,
    'Fwd IAT Total': 1266342, 'Fwd IAT Mean': 31658.55,
    'Fwd IAT Std': 159355.2595, 'Fwd IAT Max': 996324, 'Fwd IAT Min': 2,
    'Bwd IAT Total': 317671, 'Bwd IAT Mean': 7387.697674,
    'Bwd IAT Std': 19636.44809, 'Bwd IAT Max': 104616, 'Bwd IAT Min': 1,
    'Fwd Header Length': 1328, 'Bwd Header Length': 1424,
    'Fwd Packets/s': 32.37671972, 'Bwd Packets/s': 34.74574799,
    'Min Packet Length': 0, 'Max Packet Length': 976,
    'Packet Length Mean': 111.8372093, 'Packet Length Std': 239.6868477,
    'Packet Length Variance': 57449.78495, 'FIN Flag Count': 0,
    'PSH Flag Count': 1, 'ACK Flag Count': 0,
    'Average Packet Size': 113.1529412, 'Subflow Fwd Bytes': 2664,
    'Init_Win_bytes_forward': 29200, 'Init_Win_bytes_backward': 243,
    'act_data_pkt_fwd': 24, 'min_seg_size_forward': 32,
    'Active Mean': 0.0, 'Active Max': 0, 'Active Min': 0,
    'Idle Mean': 0.0, 'Idle Max': 0, 'Idle Min': 0,
  },

  'DDoS Attack': {
    'Destination Port': 80, 'Flow Duration': 1293792, 'Total Fwd Packets': 3,
    'Total Length of Fwd Packets': 26, 'Fwd Packet Length Max': 20,
    'Fwd Packet Length Min': 0, 'Fwd Packet Length Mean': 8.666666667,
    'Fwd Packet Length Std': 10.26320288, 'Bwd Packet Length Max': 5840,
    'Bwd Packet Length Min': 0, 'Bwd Packet Length Mean': 1658.142857,
    'Bwd Packet Length Std': 2137.29708, 'Flow Bytes/s': 8991.398927,
    'Flow Packets/s': 7.72921768, 'Flow IAT Mean': 143754.6667,
    'Flow IAT Std': 430865.8067, 'Flow IAT Max': 1292730, 'Flow IAT Min': 2,
    'Fwd IAT Total': 747, 'Fwd IAT Mean': 373.5,
    'Fwd IAT Std': 523.9661249, 'Fwd IAT Max': 744, 'Fwd IAT Min': 3,
    'Bwd IAT Total': 1293746, 'Bwd IAT Mean': 215624.3333,
    'Bwd IAT Std': 527671.9348, 'Bwd IAT Max': 1292730, 'Bwd IAT Min': 2,
    'Fwd Header Length': 72, 'Bwd Header Length': 152,
    'Fwd Packets/s': 2.318765304, 'Bwd Packets/s': 5.410452376,
    'Min Packet Length': 0, 'Max Packet Length': 5840,
    'Packet Length Mean': 1057.545455, 'Packet Length Std': 1853.437529,
    'Packet Length Variance': 3435230.673, 'FIN Flag Count': 0,
    'PSH Flag Count': 1, 'ACK Flag Count': 0,
    'Average Packet Size': 1163.3, 'Subflow Fwd Bytes': 26,
    'Init_Win_bytes_forward': 8192, 'Init_Win_bytes_backward': 229,
    'act_data_pkt_fwd': 2, 'min_seg_size_forward': 20,
    'Active Mean': 0.0, 'Active Max': 0, 'Active Min': 0,
    'Idle Mean': 0.0, 'Idle Max': 0, 'Idle Min': 0,
  },

  'DoS Attack': {
    'Destination Port': 80, 'Flow Duration': 5169956, 'Total Fwd Packets': 8,
    'Total Length of Fwd Packets': 1101, 'Fwd Packet Length Max': 410,
    'Fwd Packet Length Min': 0, 'Fwd Packet Length Mean': 137.625,
    'Fwd Packet Length Std': 185.7586279, 'Bwd Packet Length Max': 3525,
    'Bwd Packet Length Min': 0, 'Bwd Packet Length Mean': 703.6666667,
    'Bwd Packet Length Std': 1395.868284, 'Flow Bytes/s': 1029.602573,
    'Flow Packets/s': 2.707953414, 'Flow IAT Mean': 397688.9231,
    'Flow IAT Std': 1368409.299, 'Flow IAT Max': 4951173, 'Flow IAT Min': 112,
    'Fwd IAT Total': 218783, 'Fwd IAT Mean': 31254.71429,
    'Fwd IAT Std': 30686.29396, 'Fwd IAT Max': 78311, 'Fwd IAT Min': 219,
    'Bwd IAT Total': 5169833, 'Bwd IAT Mean': 1033966.6,
    'Bwd IAT Std': 2218975.06, 'Bwd IAT Max': 5002421, 'Bwd IAT Min': 840,
    'Fwd Header Length': 172, 'Bwd Header Length': 132,
    'Fwd Packets/s': 1.547401951, 'Bwd Packets/s': 1.160551463,
    'Min Packet Length': 0, 'Max Packet Length': 3525,
    'Packet Length Mean': 354.8666667, 'Packet Length Std': 895.1151456,
    'Packet Length Variance': 801231.1238, 'FIN Flag Count': 0,
    'PSH Flag Count': 1, 'ACK Flag Count': 0,
    'Average Packet Size': 380.2142857, 'Subflow Fwd Bytes': 1101,
    'Init_Win_bytes_forward': 8192, 'Init_Win_bytes_backward': 254,
    'act_data_pkt_fwd': 7, 'min_seg_size_forward': 20,
    'Active Mean': 0.0, 'Active Max': 0, 'Active Min': 0,
    'Idle Mean': 0.0, 'Idle Max': 0, 'Idle Min': 0,
  },

  'Port Scan': {
    'Destination Port': 80, 'Flow Duration': 5021059, 'Total Fwd Packets': 6,
    'Total Length of Fwd Packets': 703, 'Fwd Packet Length Max': 356,
    'Fwd Packet Length Min': 0, 'Fwd Packet Length Mean': 117.1666667,
    'Fwd Packet Length Std': 181.5361305, 'Bwd Packet Length Max': 1050,
    'Bwd Packet Length Min': 0, 'Bwd Packet Length Mean': 282.8,
    'Bwd Packet Length Std': 456.923626, 'Flow Bytes/s': 421.6242032,
    'Flow Packets/s': 2.190772903, 'Flow IAT Mean': 502105.9,
    'Flow IAT Std': 1568379.157, 'Flow IAT Max': 4965658, 'Flow IAT Min': 19,
    'Fwd IAT Total': 55401, 'Fwd IAT Mean': 11080.2,
    'Fwd IAT Std': 17612.66701, 'Fwd IAT Max': 41863, 'Fwd IAT Min': 19,
    'Bwd IAT Total': 5020928, 'Bwd IAT Mean': 1255232.0,
    'Bwd IAT Std': 2499939.593, 'Bwd IAT Max': 5005133, 'Bwd IAT Min': 1053,
    'Fwd Header Length': 200, 'Bwd Header Length': 168,
    'Fwd Packets/s': 1.194967038, 'Bwd Packets/s': 0.995805865,
    'Min Packet Length': 0, 'Max Packet Length': 1050,
    'Packet Length Mean': 176.4166667, 'Packet Length Std': 317.4711034,
    'Packet Length Variance': 100787.9015, 'FIN Flag Count': 0,
    'PSH Flag Count': 1, 'ACK Flag Count': 0,
    'Average Packet Size': 192.4545455, 'Subflow Fwd Bytes': 703,
    'Init_Win_bytes_forward': 29200, 'Init_Win_bytes_backward': 243,
    'act_data_pkt_fwd': 2, 'min_seg_size_forward': 32,
    'Active Mean': 0.0, 'Active Max': 0, 'Active Min': 0,
    'Idle Mean': 0.0, 'Idle Max': 0, 'Idle Min': 0,
  },

  'Brute Force': {
    'Destination Port': 80, 'Flow Duration': 5216127, 'Total Fwd Packets': 3,
    'Total Length of Fwd Packets': 0, 'Fwd Packet Length Max': 0,
    'Fwd Packet Length Min': 0, 'Fwd Packet Length Mean': 0.0,
    'Fwd Packet Length Std': 0.0, 'Bwd Packet Length Max': 0,
    'Bwd Packet Length Min': 0, 'Bwd Packet Length Mean': 0.0,
    'Bwd Packet Length Std': 0.0, 'Flow Bytes/s': 0.0,
    'Flow Packets/s': 0.766852494, 'Flow IAT Mean': 1738709.0,
    'Flow IAT Std': 3010454.167, 'Flow IAT Max': 5214882, 'Flow IAT Min': 124,
    'Fwd IAT Total': 5216127, 'Fwd IAT Mean': 2608063.5,
    'Fwd IAT Std': 3686598.077, 'Fwd IAT Max': 5214882, 'Fwd IAT Min': 1245,
    'Bwd IAT Total': 0, 'Bwd IAT Mean': 0.0,
    'Bwd IAT Std': 0.0, 'Bwd IAT Max': 0, 'Bwd IAT Min': 0,
    'Fwd Header Length': 104, 'Bwd Header Length': 40,
    'Fwd Packets/s': 0.575139371, 'Bwd Packets/s': 0.191713124,
    'Min Packet Length': 0, 'Max Packet Length': 0,
    'Packet Length Mean': 0.0, 'Packet Length Std': 0.0,
    'Packet Length Variance': 0.0, 'FIN Flag Count': 0,
    'PSH Flag Count': 1, 'ACK Flag Count': 0,
    'Average Packet Size': 0.0, 'Subflow Fwd Bytes': 0,
    'Init_Win_bytes_forward': 29200, 'Init_Win_bytes_backward': 28960,
    'act_data_pkt_fwd': 0, 'min_seg_size_forward': 32,
    'Active Mean': 0.0, 'Active Max': 0, 'Active Min': 0,
    'Idle Mean': 0.0, 'Idle Max': 0, 'Idle Min': 0,
  },
}

// Visible fields in the form UI
const FIELDS = [
  { key: 'Destination Port',          label: 'Dest Port',     type: 'number', placeholder: 'e.g. 80' },
  { key: 'Flow Duration',             label: 'Flow Duration', type: 'number', placeholder: 'microseconds' },
  { key: 'Total Fwd Packets',         label: 'Fwd Packets',   type: 'number', placeholder: '0' },
  { key: 'Total Length of Fwd Packets', label: 'Fwd Bytes',   type: 'number', placeholder: '0' },
  { key: 'Fwd Packet Length Max',     label: 'Fwd Len Max',   type: 'number', placeholder: '0' },
  { key: 'Fwd Packet Length Mean',    label: 'Fwd Len Mean',  type: 'number', placeholder: '0' },
  { key: 'Flow Bytes/s',              label: 'Bytes/s',       type: 'number', placeholder: '0' },
  { key: 'Flow Packets/s',            label: 'Pkts/s',        type: 'number', placeholder: '0' },
  { key: 'Init_Win_bytes_forward',    label: 'Init Win Fwd',  type: 'number', placeholder: '0' },
  { key: 'Init_Win_bytes_backward',   label: 'Init Win Bwd',  type: 'number', placeholder: '0' },
  { key: 'FIN Flag Count',            label: 'FIN Flags',     type: 'number', placeholder: '0' },
  { key: 'PSH Flag Count',            label: 'PSH Flags',     type: 'number', placeholder: '0' },
  { key: 'Source IP',                 label: 'Source IP',     type: 'text',   placeholder: '192.168.x.x' },
]

const SAMPLE_COLORS = {
  'Normal Traffic': '#00ff9d',
  'DDoS Attack':    '#ff3c5f',
  'DoS Attack':     '#ff6b35',
  'Port Scan':      '#ffb84d',
  'Brute Force':    '#4daaff',
}

export default function PredictForm({ onNewAlert }) {
  const [form, setForm] = useState({})
  const [hiddenFields, setHiddenFields] = useState({})
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedSample, setSelectedSample] = useState('')

  const handleSample = (name) => {
    setSelectedSample(name)
    const sample = SAMPLE_FLOWS[name]
    if (!sample) return
    const visibleKeys = FIELDS.map(f => f.key)
    const visible = {}
    const hidden = {}
    Object.entries(sample).forEach(([k, v]) => {
      if (visibleKeys.includes(k)) visible[k] = v
      else hidden[k] = v
    })
    setForm(visible)
    setHiddenFields(hidden)
    setResult(null)
    setError(null)
  }

  const handleChange = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const payload = { ...hiddenFields, ...form }
      const sourceIp = payload['Source IP'] || '0.0.0.0'
      delete payload['Source IP']
      Object.keys(payload).forEach(k => {
        if (payload[k] !== '' && !isNaN(payload[k])) {
          payload[k] = parseFloat(payload[k])
        }
      })
      const res = await predict({ ...payload, source_ip: sourceIp })
      setResult(res.data)
      if (res.data.is_threat && onNewAlert) onNewAlert()
    } catch (err) {
      setError(err.response?.data?.detail || 'Prediction failed — is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const sev = result?.severity
  const sevColor = sev === 'HIGH' ? '#ff3c5f'
    : sev === 'MEDIUM' ? '#ffb84d'
    : sev === 'LOW' ? '#4daaff'
    : '#00ff9d'

  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <div style={styles.title}>⬡ AI TRAFFIC CLASSIFIER</div>
        <div style={styles.sub}>Submit a network flow for XGBoost classification — 7 attack types supported</div>
      </div>

      {/* Sample buttons */}
      <div style={styles.sampleRow}>
        <span style={styles.sampleLabel}>QUICK SAMPLES:</span>
        {Object.keys(SAMPLE_FLOWS).map(name => {
          const col = SAMPLE_COLORS[name] || '#5a7090'
          const active = selectedSample === name
          return (
            <button key={name} style={{
              ...styles.sampleBtn,
              borderColor: active ? col : '#1e2d42',
              color: active ? col : '#5a7090',
              background: active ? `${col}15` : 'transparent',
            }} onClick={() => handleSample(name)}>
              {name}
            </button>
          )
        })}
      </div>

      {selectedSample && (
        <div style={styles.infoBar}>
          ℹ All features loaded from "{selectedSample}" — edit fields below or click Classify directly
        </div>
      )}

      {/* Form */}
      <div style={styles.formGrid}>
        {FIELDS.map(f => (
          <div key={f.key} style={styles.field}>
            <label style={styles.fieldLabel}>{f.label}</label>
            <input
              type={f.type}
              style={styles.input}
              placeholder={f.placeholder}
              value={form[f.key] ?? ''}
              onChange={e => handleChange(f.key, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div style={{ padding: '0 20px 20px', display: 'flex', gap: 12, alignItems: 'center' }}>
        <button style={{
          ...styles.submitBtn,
          opacity: loading ? 0.7 : 1,
          cursor: loading ? 'wait' : 'pointer',
        }} onClick={handleSubmit} disabled={loading}>
          {loading ? '⬡ CLASSIFYING...' : '⬡ CLASSIFY TRAFFIC'}
        </button>
        <button style={styles.clearBtn} onClick={() => {
          setForm({})
          setHiddenFields({})
          setResult(null)
          setError(null)
          setSelectedSample('')
        }}>
          CLEAR
        </button>
        <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 9, color: '#2a4060' }}>
          {Object.keys(hiddenFields).length > 0
            ? `+ ${Object.keys(hiddenFields).length} hidden features loaded`
            : 'Select a sample or fill fields manually'}
        </span>
      </div>

      {error && (
        <div style={styles.errorBox}>
          <span style={{ color: '#ff3c5f' }}>⚠ {error}</span>
        </div>
      )}

      {result && (
        <div style={{ ...styles.resultBox, borderColor: sevColor }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: `${sevColor}18`, border: `2px solid ${sevColor}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
            }}>
              {result.is_threat ? '⚠' : '✓'}
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: sevColor }}>
                {result.attack_type}
              </div>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: '#5a7090', marginTop: 2 }}>
                XGBOOST PREDICTION RESULT
              </div>
            </div>
            {result.is_threat && (
              <div style={{
                marginLeft: 'auto', padding: '4px 12px',
                background: `${sevColor}18`, border: `0.5px solid ${sevColor}40`,
                borderRadius: 4, fontFamily: "'Share Tech Mono', monospace",
                fontSize: 11, color: sevColor,
              }}>
                [{result.severity}] SEVERITY
              </div>
            )}
          </div>

          <div style={styles.resultGrid}>
            {[
              { label: 'MODEL PREDICTION', val: result.label, col: sevColor },
              { label: 'CONFIDENCE SCORE', val: `${result.confidence}%`, col: sevColor },
              { label: 'THREAT DETECTED', val: result.is_threat ? 'YES' : 'NO',
                col: result.is_threat ? '#ff3c5f' : '#00ff9d' },
              { label: 'ALERT ID', val: result.alert_id?.slice(0, 12) + '...', col: '#5a7090' },
            ].map(r => (
              <div key={r.label} style={styles.resultCard}>
                <div style={styles.resultCardLabel}>{r.label}</div>
                <div style={{ ...styles.resultCardVal, color: r.col }}>{r.val || '—'}</div>
              </div>
            ))}
          </div>

          {result.is_threat && (
            <div style={styles.alertMsg}>
              🚨 THREAT SAVED TO DATABASE — Check Dashboard and Logs tabs
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const styles = {
  wrap: { background: '#0d1221', border: '0.5px solid #1e2d42', borderRadius: 8, overflow: 'hidden' },
  header: { padding: '14px 20px', borderBottom: '0.5px solid #1a2535' },
  title: { fontFamily: "'Share Tech Mono', monospace", fontSize: 14, color: '#00ff9d', letterSpacing: 2 },
  sub: { fontSize: 11, color: '#3a5070', marginTop: 4 },
  sampleRow: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderBottom: '0.5px solid #111827', flexWrap: 'wrap' },
  sampleLabel: { fontFamily: "'Share Tech Mono', monospace", fontSize: 9, color: '#2a4060', letterSpacing: 1 },
  sampleBtn: { fontFamily: "'Share Tech Mono', monospace", fontSize: 9, padding: '3px 10px', border: '0.5px solid', borderRadius: 3, cursor: 'pointer', letterSpacing: 0.5, transition: 'all 0.15s' },
  infoBar: { fontFamily: "'Share Tech Mono', monospace", fontSize: 9, color: '#2a5040', background: 'rgba(0,255,157,0.04)', borderBottom: '0.5px solid #0a2018', padding: '6px 20px', letterSpacing: 0.5 },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, padding: '16px 20px' },
  field: { display: 'flex', flexDirection: 'column', gap: 4 },
  fieldLabel: { fontFamily: "'Share Tech Mono', monospace", fontSize: 9, color: '#3a5070', letterSpacing: 1 },
  input: { background: '#090d18', border: '0.5px solid #1e2d42', borderRadius: 4, padding: '6px 10px', color: '#c8d8e8', fontFamily: "'Share Tech Mono', monospace", fontSize: 11, outline: 'none', width: '100%', boxSizing: 'border-box' },
  submitBtn: { background: 'rgba(0,255,157,0.08)', border: '0.5px solid rgba(0,255,157,0.4)', borderRadius: 6, padding: '10px 24px', color: '#00ff9d', fontFamily: "'Share Tech Mono', monospace", fontSize: 12, letterSpacing: 1.5, cursor: 'pointer' },
  clearBtn: { background: 'transparent', border: '0.5px solid #1e2d42', borderRadius: 6, padding: '10px 16px', color: '#3a5070', fontFamily: "'Share Tech Mono', monospace", fontSize: 11, cursor: 'pointer', letterSpacing: 1 },
  errorBox: { margin: '0 20px 16px', padding: '10px 14px', background: 'rgba(255,60,95,0.08)', border: '0.5px solid rgba(255,60,95,0.25)', borderRadius: 6, fontFamily: "'Share Tech Mono', monospace", fontSize: 11 },
  resultBox: { margin: '0 20px 20px', padding: '16px', background: '#090d18', border: '0.5px solid', borderRadius: 8 },
  resultGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 },
  resultCard: { background: '#0d1221', border: '0.5px solid #1e2d42', borderRadius: 6, padding: '10px 12px' },
  resultCardLabel: { fontFamily: "'Share Tech Mono', monospace", fontSize: 8, color: '#2a4060', letterSpacing: 1, marginBottom: 6 },
  resultCardVal: { fontFamily: "'Exo 2', sans-serif", fontSize: 15, fontWeight: 600 },
  alertMsg: { marginTop: 12, padding: '8px 12px', background: 'rgba(255,60,95,0.08)', border: '0.5px solid rgba(255,60,95,0.2)', borderRadius: 4, fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: '#ff3c5f', letterSpacing: 0.5 },
}
