const steps = [
  { title: "Brief", text: "We listen and write down the goal, the audience and the deadline." },
  { title: "Plan", text: "The team agrees on the approach and who does what." },
  { title: "Build", text: "Design, content and code are made and reviewed together." },
  { title: "Launch and learn", text: "We go live, check the numbers and improve." },
];

function Process() {
  return (
    <section className="section section--tint" id="process" aria-labelledby="process-title">
      <div className="container">
        <h2 id="process-title">How we work</h2>
        {/* An ordered list is correct here because the steps really happen in order */}
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
