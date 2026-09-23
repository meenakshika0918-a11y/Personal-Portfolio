import Link from "next/link";

export default function TurtleBotSLAM() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">
            05 / HARDWARE PROJECT
          </span>

          <h1>TurtleBot SLAM</h1>

          <p>
            ROS2 Humble &amp; Cartographer-Based Mapping
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/SLAM%20-%20TB3.jpg"
            alt="TurtleBot SLAM"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            TurtleBot SLAM is a hardware-based mobile robotics project
            developed using ROS2 Humble and the Cartographer SLAM framework.
            The project focuses on autonomous mapping and localization using
            a TurtleBot platform and onboard sensors.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            The robot uses sensor data to build a map of its surrounding
            environment while simultaneously estimating its position within
            the map. ROS2 provides the communication framework between the
            robot sensors, SLAM system, and other robotic components.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>ROS2 Humble</span>
            <span>Cartographer</span>
            <span>TurtleBot</span>
            <span>SLAM</span>
            <span>LiDAR</span>
            <span>RViz2</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>ROS2 Humble</li>
            <li>Simultaneous Localization and Mapping</li>
            <li>Cartographer SLAM</li>
            <li>LiDAR-based mapping</li>
            <li>Robot localization</li>
            <li>Sensor integration</li>
            <li>RViz2 visualization</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>System Setup</h2>

          <p>
            The system consists of a TurtleBot equipped with sensors for
            collecting environmental data. Sensor information is processed
            using Cartographer through ROS2 Humble to generate and visualize
            an environment map.
          </p>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the ROS2-based SLAM setup, sensor integration,
            Cartographer configuration, mapping, and visualization of the
            generated map using RViz2.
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