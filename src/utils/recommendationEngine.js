export const getRecommendations = (
  jobs,
  keyword
) => {

  if (!keyword) return [];

  return jobs
    .filter((job) =>
      job.title
        .toLowerCase()
        .includes(
          keyword.toLowerCase()
        )
    )
    .slice(0, 5);

};