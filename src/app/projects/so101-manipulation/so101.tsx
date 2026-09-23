import Link from "next/link";

export default function SO101Manipulation() {
  return (
    <main className="project-page">

      <div className="project-container">

        <Link href="/#projects" className="project-back">
          ← Back to Projects
        </Link>

        <div className="project-header">
          <span className="project-number">
            07 / HARDWARE PROJECT
          </span>

          <h1>SO-101 Robotic Arm Manipulation</h1>

          <p>
            Leader–Follower Pick and Place with Camera Feedback
          </p>
        </div>

        <div className="project-image">
          <img
            src="/projects/so101%20arm%20pick%20and%20place.jpg"
            alt="SO-101 Robotic Arm Manipulation"
          />
        </div>

        <section className="project-section">
          <h2>Project Overview</h2>

          <p>
            The SO-101 Robotic Arm Manipulation project focuses on
            leader–follower based robotic arm control for manipulation
            tasks. The system demonstrates coordinated arm movement,
            pick-and-place operations, object stacking, and camera-based
            feedback.
          </p>
        </section>

        <section className="project-section">
          <h2>Project Description</h2>

          <p>
            A leader arm is used to provide motion input to a follower arm.
            The follower reproduces the corresponding movements to perform
            manipulation tasks. Camera feedback is incorporated to observe
            the workspace and support the manipulation process.
          </p>

          <p>
            The system was used for pick-and-place operations and stacking
            objects, demonstrating coordinated robotic manipulation using
            the SO-101 arm platform.
          </p>
        </section>

        <section className="project-section">
          <h2>Technologies</h2>

          <div className="project-tags">
            <span>SO-101</span>
            <span>LeRobot</span>
            <span>Leader–Follower</span>
            <span>Python</span>
            <span>Camera Feedback</span>
            <span>Robotic Manipulation</span>
          </div>
        </section>

        <section className="project-section">
          <h2>Project Areas</h2>

          <ul>
            <li>Leader–follower robotic arm control</li>
            <li>Pick-and-place manipulation</li>
            <li>Object stacking</li>
            <li>Camera-based workspace feedback</li>
            <li>Robotic arm coordination</li>
            <li>Manipulation task execution</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>System Setup</h2>

          <p>
            The system consists of a leader arm and a follower SO-101
            robotic arm. Motion from the leader is transferred to the
            follower arm, while a camera provides visual feedback of the
            workspace during manipulation tasks.
          </p>
        </section>

        <section className="project-section">
          <h2>Manipulation Tasks</h2>

          <ul>
            <li>Leader–follower arm control</li>
            <li>Object picking</li>
            <li>Object placement</li>
            <li>Object stacking</li>
            <li>Camera-assisted manipulation</li>
          </ul>
        </section>

        <section className="project-section">
          <h2>My Contribution</h2>

          <p>
            Worked on the leader–follower robotic arm setup, manipulation
            workflow, pick-and-place operations, object stacking, and
            integration of camera feedback for the robotic manipulation
            system.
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