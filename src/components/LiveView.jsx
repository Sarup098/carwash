import { useState } from 'react'

const CAMERAS = [
  { id: 1, name: 'Bay 1 — Premium Zone', active: true },
  { id: 2, name: 'Bay 2 — Standard Zone', active: false },
  { id: 3, name: 'Entrance Gate', active: false },
  { id: 4, name: 'Waiting Area', active: false },
]

function LiveView() {
  const [selectedCamera, setSelectedCamera] = useState(1)

  return (
    <section className="section live-section" id="live">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">Live Monitoring</span>
          <h2 className="section-title">Watch Your Car Live</h2>
          <p className="section-desc">
            Monitor your vehicle in real time from any of our camera feeds while we take care of it.
          </p>
        </div>

        <div className="live-container">
          <div className="live-feed">
            <div className="live-feed-header">
              <span className="live-badge">
                <span className="live-dot" />
                LIVE
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {CAMERAS.find(c => c.id === selectedCamera)?.name}
              </span>
            </div>
            <div className="live-feed-view">
              <div className="live-placeholder-icon">📹</div>
              <p className="live-placeholder-text">Live Camera Feed</p>
              <p className="live-placeholder-sub">
                Camera {selectedCamera} — Feed available when your car is being serviced
              </p>
            </div>
          </div>

          <div className="live-sidebar">
            <div className="live-info-card">
              <h4>Camera Select</h4>
              <div className="live-camera-select">
                {CAMERAS.map(cam => (
                  <button
                    key={cam.id}
                    className={`camera-option ${selectedCamera === cam.id ? 'active' : ''}`}
                    onClick={() => setSelectedCamera(cam.id)}
                  >
                    <span className="camera-option-dot" />
                    {cam.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="live-info-card">
              <h4>Feed Info</h4>
              <div className="live-info-item">
                <span className="live-info-label">Resolution</span>
                <span className="live-info-value">1080p HD</span>
              </div>
              <div className="live-info-item">
                <span className="live-info-label">Frame Rate</span>
                <span className="live-info-value">30 FPS</span>
              </div>
              <div className="live-info-item">
                <span className="live-info-label">Status</span>
                <span className="live-info-value" style={{ color: 'var(--success)' }}>Online</span>
              </div>
              <div className="live-info-item">
                <span className="live-info-label">Night Vision</span>
                <span className="live-info-value">Auto</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LiveView
