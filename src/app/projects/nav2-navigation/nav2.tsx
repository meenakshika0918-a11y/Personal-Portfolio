import Link from "next/link";

export default function Nav2Navigation() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">
            06 / HARDWARE PROJECT
          </span>

          <h1>Autonomous Navigation with Nav2</h1>

          <p>
            ROS2 Cartographer &amp; Nav2 Navigation Stack
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/Nav2%20-%20TB3.jpg"
            alt="Autonomous Navigation with Nav2"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            This project focuses on autonomous mobile robot navigation
            using ROS2 and the Nav2 navigation stack. Cartographer is used
            for mapping and localization, while Nav2 provides the
            navigation framework for autonomous robot movement.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            The system integrates SLAM, localization, path planning,
            obstacle avoidance, and goal-based navigation into a complete
            autonomous navigation workflow for a mobile robot.
          </p>

          <p>
            A map generated using Cartographer is used as part of the
            navigation system, allowing the robot to plan and execute
            paths toward specified navigation goals.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>ROS2</span>
            <span>Nav2</span>
            <span>Cartographer</span>
            <span>SLAM</span>
            <span>LiDAR</span>
            <span>Mobile Robotics</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Navigation Stack</h2>

          <ul>
            <li>Cartographer SLAM</li>
            <li>Localization</li>
            <li>Nav2 Navigation Stack</li>
            <li>Global path planning</li>
            <li>Local path planning</li>
            <li>Obstacle avoidance</li>
            <li>Goal-based navigation</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>System Workflow</h2>

          <p>
            The robot first uses sensor data and Cartographer to create
            and maintain an environment map. The resulting map and
            localization information are then used by the Nav2 stack for
            planning and autonomous navigation.
          </p>

          <p>
            Navigation goals are provided to the robot, after which the
            navigation stack plans a suitable path while responding to
            obstacles in the environment.
          </p>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the integration of Cartographer and Nav2, navigation
            configuration, mapping and localization, path planning,
            obstacle avoidance, and autonomous goal navigation on the
            mobile robot.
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