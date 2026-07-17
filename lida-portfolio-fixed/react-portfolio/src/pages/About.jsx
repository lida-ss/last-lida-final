import profile from "../data/profile";

function About() {
  const { about, stats, skills } = profile;

  return (
    <>
      <section id="about" className="about section">
        <div className="container section-title">
          <h2>About</h2>
          <p>{about.intro}</p>
        </div>

        <div className="container">
          <div className="row gy-4 justify-content-center">
            <div className="col-lg-4">
              <img
                src="/assets/img/testing.jpg"
                className="img-fluid rounded"
                alt=""
              />
            </div>
            <div className="col-lg-8 content">
              <h2>{about.heading}</h2>
              <p className="fst-italic py-3">{about.paragraph}</p>
              <div className="row">
                <div className="col-lg-6">
                  <ul>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>Birthday:</strong>{" "}
                      <span>{about.details.birthday}</span>
                    </li>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>Website:</strong>{" "}
                      <span>{about.details.website}</span>
                    </li>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>Phone:</strong> <span>{about.details.phone}</span>
                    </li>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>City:</strong> <span>{about.details.city}</span>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <ul>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>Degree:</strong>{" "}
                      <span>{about.details.degree}</span>
                    </li>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>Email:</strong> <span>{about.details.email}</span>
                    </li>
                    <li>
                      <i className="bi bi-chevron-right"></i>{" "}
                      <strong>Status:</strong>{" "}
                      <span>{about.details.status}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stats" className="stats section">
        <div className="container">
          <div className="row gy-4">
            {stats.map((s) => (
              <div className="col-lg-3 col-md-6" key={s.label}>
                <div className="stats-item text-center w-100 h-100">
                  <i className={`bi ${s.icon}`}></i>
                  <span>{s.end}</span>
                  <p>
                    <strong>{s.label}</strong> <span>{s.note}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="skills section light-background">
        <div className="container section-title">
          <h2>Skills</h2>
          <p>A snapshot of the languages and tools I've been working with.</p>
        </div>

        <div className="container">
          <div className="row skills-content">
            {skills.map((skill, i) => (
              <div className="col-lg-6" key={skill.name}>
                <div className="progress">
                  <span className="skill">
                    <span>{skill.name}</span>{" "}
                    <i className="val">{skill.level}%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${skill.level}%` }}
                      aria-valuenow={skill.level}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
