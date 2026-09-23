import { ArrowUpRight } from "lucide-react";

const workshops = [
  "Indian Institute of Space Technology, Trivandrum",
  "SCMS College",
  "BMC — IoT Systems",
  "Amrita College — SLAM (ROS2-based)",
];

export default function WorkshopsSection() {
  return (
    <section className="knowledge-section section-shell" id="workshops">
      <div className="section-heading">
        <p className="eyebrow">10 / WORKSHOPS</p>
        <h2>Workshops<br /><em>conducted.</em></h2>
      </div>
      <div className="knowledge-list-wide">
        {workshops.map((item) => (
          <div key={item}>
            <ArrowUpRight size={13} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}