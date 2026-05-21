const DAYS = [
  { name: 'Monday', hours: '7:00 AM — 9:00 PM' },
  { name: 'Tuesday', hours: '7:00 AM — 9:00 PM' },
  { name: 'Wednesday', hours: '7:00 AM — 9:00 PM' },
  { name: 'Thursday', hours: '7:00 AM — 9:00 PM' },
  { name: 'Friday', hours: '7:00 AM — 9:00 PM' },
  { name: 'Saturday', hours: '7:00 AM — 9:00 PM' },
  { name: 'Sunday', hours: '8:00 AM — 6:00 PM' },
]

function Hours({ currentTime }) {
  const todayIndex = currentTime.getDay()
  const dayMap = [6, 0, 1, 2, 3, 4, 5]
  const todayIdx = dayMap[todayIndex]

  return (
    <section className="section hours-section" id="hours">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">Working Hours</span>
          <h2 className="section-title">When We Are Open</h2>
          <p className="section-desc">
            We are open 7 days a week to keep your car in top shape.
          </p>
        </div>

        <div className="hours-grid">
          {DAYS.map((day, i) => (
            <div className={`hours-card ${todayIdx === i ? 'today' : ''}`} key={i}>
              <h4>{day.name} {todayIdx === i && '(Today)'}</h4>
              <p>{day.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hours
