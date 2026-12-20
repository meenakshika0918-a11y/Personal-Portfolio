import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import SeminarsSection from "./components/SeminarsSection";
import WebinarsSection from "./components/WebinarsSection";
import WorkshopsSection from "./components/WorkshopsSection";
import RevealObserver from "./components/RevealObserver";

const projects = [
  ["01", "916 Spyder Drone", "HARDWARE / EMBEDDED", "/projects/spyder%20drone.jpg", "/projects/916-spyder", "Embedded aerial platform for autonomous flight and control."],
  ["02", "ProFlow 911X", "AUTOMATION / CONTROL", "/projects/bottle%20filling.jpg", "/projects/proflow-911x", "Industrial automation system built around dependable motion and sensing."],
  ["03", "Autonomous Medical Delivery Drone", "AI / AUTONOMOUS SYSTEMS", "/projects/med%20delivery%20drone.jpg", "/projects/medical-delivery-drone", "Aerial delivery concept for moving critical medical payloads."],
  ["04", "ArUco Marker-Based Navigation", "ROS1 / COMPUTER VISION", "/projects/aruco%20marker%20based%20bot.jpg", "/projects/aruco-navigation", "Visual localization and navigation through known environments."],
  ["05", "TurtleBot SLAM", "ROS2 / CARTOGRAPHER", "/projects/SLAM%20-%20TB3.jpg", "/projects/turtlebot-slam", "LiDAR mapping and localization with a TurtleBot platform."],
  ["06", "Autonomous Navigation with Nav2", "ROS2 / NAV2", "/projects/Nav2%20-%20TB3.jpg", "/projects/nav2-navigation", "Perception, planning and obstacle avoidance connected into one pipeline."],
  ["07", "SO-101 Robotic Arm Manipulation", "MANIPULATION / MOVEIT2", "/projects/so101%20arm%20pick%20and%20place.jpg", "/projects/so101-manipulation", "Leader-follower control for precise pick-and-place tasks."],
] as const;

const skillGroups: [string, string[]][] = [
  ["ROS & ROBOTICS", ["ROS1", "ROS2", "Nav2", "SLAM", "Cartographer", "RViz2", "URDF"]],
  ["PROGRAMMING", ["Python", "C++", "Linux", "Git"]],
  ["EMBEDDED", ["Arduino", "Raspberry Pi", "ESP32", "STM32", "Sensors", "Motor Control"]],
  ["AI & VISION", ["Computer Vision", "OpenCV", "ArUco", "AI for Robotics", "Camera Systems"]],
  ["SIMULATION", ["Gazebo", "Isaac Sim", "MoveIt2", "3D Designing"]],
];
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-line" />{children}</p>;
}

export default function Home() {
  return <main>
    <RevealObserver />
    <nav className="navbar section-shell" aria-label="Main navigation" data-nav>
      <Link href="#home" className="brand"><span className="brand-code">MKA</span><span>MEENAKSHI K A</span></Link>
      <details className="mobile-menu"><summary>MENU</summary><div>{["ABOUT", "SKILLS", "PROJECTS", "EXPERIENCE", "WORKSHOPS", "CONTACT"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div></details>
      <div className="nav-links">{["ABOUT", "SKILLS", "PROJECTS", "EXPERIENCE", "WORKSHOPS"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}<a href="#contact">CONTACT <ArrowUpRight size={13} /></a></div>
    </nav>

    <section className="hero section-shell" id="home"><div className="hero-copy"><SectionLabel>MEENAKSHI K A / ROBOTICS LAB / PORTFOLIO 2026</SectionLabel><p className="hero-name">MEENAKSHI K A</p><h1>ROBOTICS<br /><span>ENGINEER</span></h1><p className="hero-lede">Building intelligent robotic systems with<br className="hero-break" /> ROS2, AI, embedded systems and automation.</p><div className="hero-actions"><a className="button" href="#projects">VIEW PROJECTS <ArrowUpRight size={14} /></a><a className="button button-muted" href="#contact">CONTACT <ArrowUpRight size={14} /></a></div><div className="hero-coordinates"><span>09.9312 N / 76.2673 E</span><span>STATUS / SYSTEM ONLINE</span></div></div><div className="architecture" aria-label="Robotics system architecture diagram"><div className="architecture-head"><span>SYS.ARCH / 001</span><span className="live-dot">● ONLINE</span></div><div className="architecture-line" />{[["01", "ROS2", "COMMUNICATION / NODES / TOPICS"], ["02", "PERCEPTION", "CAMERA / LIDAR / COMPUTER VISION"], ["03", "SLAM", "CARTOGRAPHER / MAPPING / LOCALIZATION"], ["04", "NAV2", "PLANNING / CONTROL / NAVIGATION"], ["05", "MANIPULATION", "MOVEIT2 / SO-101 / PICK & PLACE"]].map(([number, title, detail], index) => <div className="system-node" key={number}><span className="node-number">{number}</span><div><strong>{title}</strong><small>{detail}</small></div>{index < 4 && <span className="node-arrow">↓</span>}</div>)}<div className="architecture-foot"><span>INPUT / SENSORS</span><span>OUTPUT / ROBOT ACTION</span></div></div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i /></a></section>

    <section className="about-section section-shell" id="about" data-reveal><div className="section-heading"><SectionLabel>01 / ABOUT</SectionLabel><h2>I BUILD ROBOTIC SYSTEMS<br /><em>THAT CONNECT SOFTWARE,<br />SENSORS AND INTELLIGENCE.</em></h2></div><div className="about-grid"><div><p className="large-copy">I am a Robotics and AI Engineer working across ROS, autonomous robotics, embedded systems, computer vision, simulation and industrial automation.</p><p className="muted-copy">Currently working as a Robotics Trainer at iHub Research and Robotics.</p></div><div className="metadata"><div><span>LOCATION</span><strong>KERALA, INDIA</strong></div><div><span>FOCUS</span><strong>ROBOTICS / AI / AUTOMATION</strong></div><div><span>CURRENT</span><strong>ROBOTICS TRAINER</strong></div></div></div></section>
    <section className="skills-section section-shell" id="skills" data-reveal><div className="section-heading"><SectionLabel>02 / SKILLS</SectionLabel><h2>TOOLS FOR<br /><em>REAL MACHINES.</em></h2></div><div className="skills-matrix">{skillGroups.map(([title, tags], index) => <article className="skill-module" key={title}><div className="module-head"><span>0{index + 1}</span><span>MODULE / ACTIVE</span></div><h3>{title}</h3><div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div></section>
    <section className="projects-section section-shell" id="projects" data-reveal><div className="projects-head section-heading"><div><SectionLabel>03 / PROJECTS</SectionLabel><h2>ROBOTICS PROJECTS<br /><em>/ AUTONOMOUS SYSTEMS</em></h2><p>Hardware, ROS2, AI and industrial automation projects built from the system level up.</p></div><span className="project-count">07<br /><small>SYSTEMS / 2022—2026</small></span></div><div className="projects-list">{projects.map(([number, title, category, image, link, description]) => <Link href={link} className="project-panel" key={number}><div className="project-media"><img src={image} alt={title} /><span>{number}</span></div><div className="project-info"><div><span className="project-category">{category}</span><h3>{title}</h3></div><p>{description}</p><span className="project-link">VIEW PROJECT <ArrowUpRight size={14} /></span></div></Link>)}</div></section>
    <section className="experience-section section-shell" id="experience" data-reveal><div className="section-heading"><SectionLabel>04 / EXPERIENCE</SectionLabel><h2>ROBOTICS TRAINER<br /><em>AT IHUB RESEARCH<br />AND ROBOTICS.</em></h2></div><div className="timeline"><div className="timeline-year">CURRENT<br />ROLE / 01</div><div><p className="role-label">ROBOTICS TRAINER</p><h3>iHub Research and Robotics</h3><p className="muted-copy">Turning complex robotics concepts into practical systems through training, workshops, mentoring and hands-on implementation.</p><div className="responsibility-list">{["ROS / ROS2", "ROBOTICS TRAINING", "WORKSHOPS", "AUTONOMOUS SYSTEMS", "EMBEDDED SYSTEMS", "PROJECT MENTORING"].map((item) => <span key={item}>{item}</span>)}</div></div></div></section>
    <SeminarsSection />
    <WebinarsSection />
    <WorkshopsSection />
    <section className="education-section section-shell" data-reveal><div><SectionLabel>08 / EDUCATION</SectionLabel><h2>B.TECH<br /><em>ROBOTICS AND<br />AUTOMATION</em></h2><p className="muted-copy">Toc H Institute of Science and Technology</p></div><div className="education-year">2024</div><div><SectionLabel>09 / ACHIEVEMENTS</SectionLabel><p className="role-label">COMMUNITY IMPACT AWARD</p><h3>iHub Robotics</h3><p className="muted-copy">2024</p></div></section>
    <section className="contact-section" id="contact" data-reveal><div className="section-shell contact-inner"><div><SectionLabel>10 / CONTACT</SectionLabel><h2>LET&apos;S BUILD<br /><em>ROBOTIC<br />SYSTEMS.</em></h2><p>Open to robotics, autonomous systems, AI and engineering projects.</p></div><div className="contact-actions"><a className="button" href="mailto:meenakshika0918@gmail.com"><Mail size={14} /> EMAIL</a><a className="button button-muted" href="https://www.linkedin.com" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14} /></a><a className="button button-muted" href="https://github.com/meenakshika0918-a11y" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14} /></a></div></div></section>
    <footer className="footer section-shell"><div><Link href="#home" className="brand"><span className="brand-code">MKA</span><span>MEENAKSHI K A</span></Link><p>ROBOTICS AND AI ENGINEER</p></div><span>ROS2 / AI / EMBEDDED / AUTONOMOUS ROBOTICS</span><small>09.9312 N / 76.2673 E</small></footer>
  </main>;
}