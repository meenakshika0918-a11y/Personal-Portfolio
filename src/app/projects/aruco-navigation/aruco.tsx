import Link from "next/link";

export default function ArucoNavigation() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">
            04 / HARDWARE PROJECT
          </span>

          <h1>ArUco Marker-Based Navigation</h1>

          <p>
            ROS1-Based Camera Navigation System
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/aruco%20marker%20based%20bot.jpg"
            alt="ArUco Marker-Based Navigation Robot"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            This project is a hardware-based mobile robot navigation system
            developed using ROS1 and ArUco markers. A camera mounted on the
            robot is used to detect ArUco markers placed at different
            locations in the environment.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            The robot uses camera-based ArUco marker detection to identify
            markers positioned around the navigation area. The detected
            marker information is processed within the ROS1 system and used
            as part of the robot navigation workflow.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>ROS1</span>
            <span>ArUco Markers</span>
            <span>Computer Vision</span>
            <span>Python</span>
            <span>Mobile Robotics</span>
            <span>Camera</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>ROS1-based robot control</li>
            <li>ArUco marker detection</li>
            <li>Camera-based perception</li>
            <li>Mobile robot navigation</li>
            <li>Computer vision</li>
            <li>Robot and sensor integration</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>System Setup</h2>

          <p>
            The system consists of a mobile robot equipped with a camera.
            ArUco markers are placed at different locations around the
            navigation platform. The camera detects the markers and the
            ROS1-based software processes the detected information for
            navigation.
          </p>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the ROS1-based navigation system, camera integration,
            ArUco marker detection, and integration of the perception
            system with the mobile robot.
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