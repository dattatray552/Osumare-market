const services = [
  {
    title: "Campaign planning",
    text: "We turn a business goal into a clear plan with channels, budget and dates.",
  },
  {
    title: "Digital marketing",
    text: "Search, social and email campaigns that we measure and improve every week.",
  },
  {
    title: "Web and design",
    text: "Landing pages and web apps built by our web team to work on every screen.",
  },
  {
    title: "Reports and insights",
    text: "Simple reports that show what worked, what did not and what to do next.",
  },
];

function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title">What we do</h2>
        <ul className="grid">
          {services.map((item) => (
            <li className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
