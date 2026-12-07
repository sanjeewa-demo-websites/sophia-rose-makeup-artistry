import { experienceSteps } from "@/content/home";

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="experience-section" aria-labelledby="experience-heading">
      <div className="experience-inner">
        <div className="experience-heading">
          <div className="eyebrow"><span /> The experience</div>
          <h2 id="experience-heading">More than <em>just makeup.</em></h2>
          <p>A little time for yourself. An experience built around you, from the first conversation to the final touch.</p>
        </div>
        <ol className="experience-steps">
          {experienceSteps.map((step) => (
            <li key={step.id}>
              <div className="experience-number"><span>{step.id}</span><span aria-hidden="true" /></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
