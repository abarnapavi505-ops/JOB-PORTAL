function JobModal({
  selectedJob,
  closeModal
}) {

  if (!selectedJob)
    return null;

  return (
    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close-btn"
          onClick={closeModal}
        >
          ✕
        </button>

        <h1>
          {selectedJob.title}
        </h1>

        <h3>
          {selectedJob.company_name}
        </h3>

        <p>
          📍 {selectedJob.location}
        </p>

        <div className="tags">

          {selectedJob.tags?.map(
            (tag, index) => (
              <span
                key={index}
                className="tag"
              >
                {tag}
              </span>
            )
          )}

        </div>

        <div
          className="description"
          dangerouslySetInnerHTML={{
            __html:
              selectedJob.description
          }}
        />

        <a
          href={selectedJob.url}
          target="_blank"
          rel="noreferrer"
          className="apply-btn"
        >
          Apply For This Job
        </a>

      </div>

    </div>
  );
}

export default JobModal;