import { ArrowUpRight } from "lucide-react";

const seminars = [
  "Al-Azhar Engineering College (200+ students) — \"Emerging Technologies in AI, Robotics & Humanoid Robotics – Career Opportunities, Innovation and Entrepreneurship\"",
  "BMC — Tara Robot from Akrath",
  "Amrita College of Engineering, Amritapuri — on ROS",
  "Rajagiri Viswajyothi College — ROS and Physical AI",
];

export default function SeminarsSection() {
  return (
    <section className="knowledge-section section-shell" id="seminars">
      <div className="section-heading">
        <p className="eyebrow">08 / SEMINARS</p>
        <h2>Seminars<br /><em>presented.</em></h2>
      </div>
      <div className="knowledge-list-wide">
        {seminars.map((item) => (
          <div key={item}>
            <ArrowUpRight size={13} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}