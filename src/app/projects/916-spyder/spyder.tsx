import Link from "next/link";

export default function Spyder() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">01 / HARDWARE PROJECT</span>

          <h1>916 Spyder Drone</h1>

          <p>
            Autonomous Drone System
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/spyder%20drone.jpg"
            alt="916 Spyder Drone"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            The 916 Spyder Drone is a robotics project focused on the
            development of an autonomous aerial robotic system. The project
            combines drone technology, embedded systems, flight control,
            and autonomous robotic capabilities.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            The project involved developing and integrating the different
            components of a drone-based robotic platform. It focuses on
            autonomous operation, embedded control, sensing, and integration
            of the overall robotic system.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>Drone Systems</span>
            <span>Embedded Systems</span>
            <span>Autonomous Robotics</span>
            <span>Flight Control</span>
            <span>Robotics</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>Autonomous drone systems</li>
            <li>Embedded electronics</li>
            <li>Flight control</li>
            <li>Robotic system integration</li>
            <li>Autonomous operation</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the development and integration of the robotic and
            embedded components of the drone system, along with system
            testing and implementation of autonomous robotic functionality.
          </p>
        </section>

        <div className="project-footer">
          <Link href="/#projects" className="project-back">
            ← Back to All Projects
          </Link>
        </div>

      </div>

    </main>
  );
}