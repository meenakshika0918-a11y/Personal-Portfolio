import Link from "next/link";

export default function ProFlow() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">
            02 / HARDWARE PROJECT
          </span>

          <h1>ProFlow 911X</h1>

          <p>
            Automated Bottle Filling System
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/bottle%20filling.jpg"
            alt="ProFlow 911X Automated Bottle Filling System"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            ProFlow 911X is an automated bottle filling system developed
            for industrial automation applications. The project focuses
            on automating the bottle filling process using industrial
            control and automation technologies.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            The system integrates the different stages of the bottle
            filling process into an automated workflow. The project
            demonstrates the application of PLC-based control, sensors,
            actuators, and industrial automation concepts.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>PLC</span>
            <span>Industrial Automation</span>
            <span>Sensors</span>
            <span>Actuators</span>
            <span>Control Systems</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>Automated bottle filling</li>
            <li>PLC-based control</li>
            <li>Industrial automation</li>
            <li>Sensor integration</li>
            <li>Actuator control</li>
            <li>Process automation</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the development and integration of the automation
            system, including PLC-based control, sensor and actuator
            integration, and testing of the automated bottle filling
            process.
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