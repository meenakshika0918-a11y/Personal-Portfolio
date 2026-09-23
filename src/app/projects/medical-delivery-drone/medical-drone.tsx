import Link from "next/link";

export default function MedicalDrone() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">
            03 / HARDWARE PROJECT
          </span>

          <h1>Autonomous Medical Delivery Drone</h1>

          <p>
            Autonomous Drone for Medical Delivery
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/med%20delivery%20drone.jpg"
            alt="Autonomous Medical Delivery Drone"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            The Autonomous Medical Delivery Drone is a drone-based robotics
            project developed for the SAE India competition. The project
            focuses on autonomous aerial transportation and delivery of
            medical supplies.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            The project explores the use of autonomous drone technology for
            medical delivery applications. The system combines aerial
            robotics, embedded systems, autonomous navigation, and payload
            delivery concepts.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>Autonomous Drone</span>
            <span>Embedded Systems</span>
            <span>Robotics</span>
            <span>Navigation</span>
            <span>Payload Delivery</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>Autonomous aerial robotics</li>
            <li>Medical payload delivery</li>
            <li>Drone navigation</li>
            <li>Embedded systems</li>
            <li>Robotic system integration</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>Competition</h2>

          <p>
            Developed as a project for the SAE India competition, with a
            focus on applying autonomous drone technology to medical
            delivery applications.
          </p>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the development and integration of the robotic,
            embedded, and autonomous components of the medical delivery
            drone system.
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