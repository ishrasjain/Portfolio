import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiMongodb,
  SiFirebase,
  SiKotlin,
  SiGit,
} from "react-icons/si";

function Skills() {
  const skills = [
    { icon: <FaHtml5 />, name: "HTML" },
    { icon: <FaCss3Alt />, name: "CSS" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaReact />, name: "React" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <SiGit />, name: "Git" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiFirebase />, name: "Firebase" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiKotlin />, name: "Kotlin" },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <h2 className="skills-title">
          My Tech Stack
        </h2>

        <p className="skills-subtitle">
          Technologies and tools I use to build modern websites and mobile applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-box" key={index}>
              <div className="skill-icon">
                {skill.icon}
              </div>

              <p>{skill.name}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;