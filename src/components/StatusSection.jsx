import { useState, useEffect } from 'react'

const BAYS = [
  { id: 1, name: 'Bay 1 — Premium Wash', status: 'in-use', progress: 65, eta: '~12 min remaining' },
  { id: 2, name: 'Bay 2 — Standard Wash', status: 'available', progress: 0, eta: '' },
  { id: 3, name: 'Bay 3 — Water Wash', status: 'in-use', progress: 30, eta: '~20 min remaining' },
  { id: 4, name: 'Bay 4 — Water Wash', status: 'available', progress: 0, eta: '' },
]

function StatusSection({ isOpen, currentTime }) {
  const [bays, setBays] = useState(BAYS)
  const [queueLength, setQueueLength] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setBays(prev => prev.map(bay => {
        if (bay.status !== 'in-use') return bay
        const newProgress = bay.progress + Math.random() * 3
        if (newProgress >= 100) {
          return { ...bay, status: 'available', progress: 0, eta: '' }
        }
        const remaining = Math.round((100 - newProgress) / 5)
        return { ...bay, progress: newProgress, eta: `~${remaining} min remaining` }
      }))
      setQueueLength(Math.floor(Math.random() * 3))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const availableBays = bays.filter(b => b.status === 'available').length
  const waitTime = queueLength * 15

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <section className="section status-section" id="status">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">Real-Time Status</span>
          <h2 className="section-title">Current Availability</h2>
          <p className="section-desc">
            Live updates on bay availability, wait times, and queue status.
          </p>
        </div>

        <div className="status-grid">
          <div className="status-card">
            <div className="status-card-icon blue">🏪</div>
            <h3>Shop Status</h3>
            <div className="status-card-value">
              {isOpen ? 'Open' : 'Closed'}
            </div>
            <span className={`status-indicator ${isOpen ? 'open' : 'closed'}`}>
              <span className="status-dot" />
              {isOpen ? 'Accepting vehicles' : 'Opens at 7:00 AM'}
            </span>
          </div>

          <div className="status-card">
            <div className="status-card-icon green">🅿️</div>
            <h3>Available Bays</h3>
            <div className="status-card-value">{availableBays} / {bays.length}</div>
            <span className={`status-indicator ${availableBays > 0 ? 'open' : 'busy'}`}>
              <span className="status-dot" />
              {availableBays > 0 ? 'Bays ready' : 'All bays occupied'}
            </span>
          </div>

          <div className="status-card">
            <div className="status-card-icon amber">⏱️</div>
            <h3>Est. Wait Time</h3>
            <div className="status-card-value">
              {availableBays > 0 ? 'No Wait' : `~${waitTime} min`}
            </div>
            <span className={`status-indicator ${availableBays > 0 ? 'open' : 'busy'}`}>
              <span className="status-dot" />
              {queueLength} in queue
            </span>
          </div>

          <div className="status-card">
            <div className="status-card-icon cyan">🕐</div>
            <h3>Current Time</h3>
            <div className="status-card-value">{formatTime(currentTime)}</div>
            <span className="status-indicator open">
              <span className="status-dot" />
              Last updated just now
            </span>
          </div>
        </div>

        <div className="bay-grid">
          {bays.map(bay => (
            <div className="bay-card" key={bay.id}>
              <h4>{bay.name}</h4>
              <span className={`bay-status ${bay.status}`}>
                {bay.status === 'available' ? 'Available' : 'In Use'}
              </span>
              {bay.status === 'in-use' && (
                <>
                  <div className="bay-progress">
                    <div
                      className="bay-progress-bar"
                      style={{ width: `${bay.progress}%` }}
                    />
                  </div>
                  <p className="bay-eta">{bay.eta}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatusSection
