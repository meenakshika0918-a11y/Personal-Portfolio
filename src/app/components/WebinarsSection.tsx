
import { ArrowUpRight } from "lucide-react";

const webinars = ["AI Integration on ROS", "Mobile Robotics"];

export default function WebinarsSection() {
  return (
    <section
      className="knowledge-section section-shell"
      id="webinars"
      data-reveal
    >
      <div className="section-heading">
        <p className="eyebrow">06 / WEBINARS</p>
        <h2>
          Webinars<br />
          <em>delivered.</em>
        </h2>
      </div>

      <div className="knowledge-list-wide">
        {webinars.map((item) => (
          <div key={item}>
            <ArrowUpRight size={13} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
