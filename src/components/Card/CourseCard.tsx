import "./CourseCard.css";
import type { CourseCardProps } from "../../types";

function CourseCard({
  title,
  instructor,
  duration,
  image,
}: CourseCardProps) {
  return (
    <div className="course-card">
      <div className="course-image-wrapper">
        <img src={image} alt={title} className="course-image" />
        <span className="course-badge">Popular</span>
      </div>

      <div className="course-content">
        <h3 className="course-title">{title}</h3>

        <div className="course-meta">
          <span className="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            {instructor}
          </span>
          <span className="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {duration}
          </span>
        </div>

        <div className="course-rating">
          {"★★★★☆"}
          <span className="rating-count">(128 reviews)</span>
        </div>

        <button className="btn-start">Start Learning →</button>
      </div>
    </div>
  );
}

export default CourseCard;
