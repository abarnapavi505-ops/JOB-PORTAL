function RecommendationPanel({
  recommendedJobs
}) {
  return (
    <div className="recommendation-panel">

      <h2>
        Recommended Jobs
      </h2>

      {recommendedJobs.length === 0 ? (
        <p>
          No recommendations available.
        </p>
      ) : (
        recommendedJobs.map((job) => (
          <div
            key={job.id}
            className="recommendation-item"
          >
            <h4>{job.title}</h4>
            <p>{job.company_name}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default RecommendationPanel;