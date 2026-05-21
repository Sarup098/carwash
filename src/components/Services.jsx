const SERVICES = [
  {
    icon: '💎',
    name: 'Premium Full Wash',
    desc: 'Complete exterior and interior cleaning with premium products, wax coating, and tire shine.',
    price: '₹500',
  },
  {
    icon: '🚿',
    name: 'Water Wash',
    desc: 'Quick and thorough exterior water wash to remove dust and grime. Perfect for daily maintenance.',
    price: '₹100',
  },
  {
    icon: '🧽',
    name: 'Foam Wash',
    desc: 'Deep foam cleaning that gently lifts dirt without scratching. Includes rinse and dry.',
    price: '₹300',
  },
  {
    icon: '✨',
    name: 'Interior Detailing',
    desc: 'Complete interior vacuum, dashboard polish, seat cleaning, and air freshener treatment.',
    price: '₹800',
  },
  {
    icon: '🛡️',
    name: 'Ceramic Coating',
    desc: 'Long-lasting ceramic paint protection that keeps your car shining for months.',
    price: '₹3,000',
  },
  {
    icon: '🔧',
    name: 'Engine Bay Clean',
    desc: 'Professional engine bay degreasing and cleaning for better performance and longevity.',
    price: '₹600',
  },
]

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">What We Offer</h2>
          <p className="section-desc">
            From a quick water wash to premium detailing — we have everything
            your car needs to stay pristine.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
              <span className="service-price">{service.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
