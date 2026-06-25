import { FaBookmark } from "react-icons/fa";

function JobCard({
  job,
  openModal,
  saveJob,
  bookmarks
}) {

  const saved = bookmarks.some(
    (item) => item.slug === job.slug
  );

  return (
    <div className="job-card">

      <div className="job-top">

        <div className="company-avatar">
          {job.company_name
            ?.charAt(0)
            ?.toUpperCase()}
        </div>

        <div>
          <h3>{job.company_name}</h3>

          <p className="location">
            {job.location}
          </p>
        </div>

      </div>

      <h2>{job.title}</h2>

      <div className="tags">

        {job.tags
          ?.slice(0, 4)
          .map((tag, index) => (
            <span
              key={index}
              className="tag"
            >
              {tag}
            </span>
          ))}

      </div>

      <div className="job-buttons">

        <button
          className="details-btn"
          onClick={() =>
            openModal(job)
          }
        >
          View Details
        </button>

        <button
          className="bookmark-btn"
          onClick={() =>
            saveJob(job)
          }
        >
          <FaBookmark />

          {saved
            ? " Saved"
            : " Save"}
        </button>

      </div>

      <a
        href={job.url}
        target="_blank"
        rel="noreferrer"
        className="apply-btn"
      >
        Apply Now
      </a>

    </div>
  );
}

export default JobCard;