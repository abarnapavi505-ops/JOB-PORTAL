export const fetchJobs = async () => {
  try {
    const response = await fetch(
      "https://www.arbeitnow.com/api/job-board-api"
    );

    const data = await response.json();

    return data.data || [];
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
};