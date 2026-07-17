import profile from "../data/profile";

function Resume() {
  const { summary, education, experience } = profile.resume;

  return (
    <section id="resume" className="resume section">
      <div className="container section-title">
        <h2>Resume</h2>
        <p>My education background and project experience so far.</p>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <h3 className="resume-title">Summary</h3>
            <div className="resume-item pb-0">
              <h4>{summary.name}</h4>
              <p><em>{summary.tagline}</em></p>
              <ul>
                <li>{summary.address}</li>
                <li>{summary.phone}</li>
                <li>{summary.email}</li>
              </ul>
            </div>

            <h3 className="resume-title">Education</h3>
            {education.map((edu) => (
              <div className="resume-item" key={edu.title}>
                <h4>{edu.title}</h4>
                <h5>{edu.years}</h5>
                <p><em>{edu.place}</em></p>
                <p>{edu.description}</p>
              </div>
            ))}
          </div>

          <div className="col-lg-6">
            <h3 className="resume-title">Experience &amp; Projects</h3>
            {experience.map((exp) => (
              <div className="resume-item" key={exp.title}>
                <h4>{exp.title}</h4>
                <h5>{exp.years}</h5>
                <p><em>{exp.place}</em></p>
                <ul>
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
