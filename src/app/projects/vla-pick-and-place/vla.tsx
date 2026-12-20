
import Link from "next/link";

export default function VLAPickAndPlace() {
  return (
    <main className="project-page">
      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <header className="project-header">
          <p className="project-number">08 / PHYSICAL AI PROJECT</p>

          <h1>VLA Pick and Place using LeRobot</h1>

          <p>
            Vision-Language-Action Based Robotic Manipulation
          </p>
        </header>

        <div className="project-image">
          <img
            src="/projects/VLA%20Robotic%20Pick-and-Place%20Demo.png"
            alt="VLA Robotic Pick and Place Demo"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
            }}
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            This project explores Vision-Language-Action (VLA)
            based robotic manipulation using the LeRobot framework.
            The objective is to connect visual perception, natural
            language instructions and robotic actions to enable
            intelligent pick-and-place tasks.
          </p>

          <p>
            The project focuses on developing an integrated
            Physical AI workflow where a robot can interpret
            instructions, understand its environment and execute
            manipulation actions.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>LeRobot</span>
            <span>Vision-Language-Action</span>
            <span>Physical AI</span>
            <span>Python</span>
            <span>Computer Vision</span>
            <span>Machine Learning</span>
            <span>Robotic Manipulation</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>Vision-based object perception and understanding</li>
            <li>Natural language instruction interpretation</li>
            <li>Vision-Language-Action model exploration</li>
            <li>Robot action generation and manipulation</li>
            <li>Pick-and-place task development</li>
            <li>LeRobot framework integration</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Exploring the integration of Vision-Language-Action
            concepts with the LeRobot ecosystem, focusing on
            perception, language-guided robotic actions and
            intelligent manipulation workflows.
          </p>
        </section>

        <footer className="project-footer">
          <Link href="/#projects">
            ← Back to All Projects
          </Link>
        </footer>

      </div>
    </main>
  );
}
