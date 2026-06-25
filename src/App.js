import { useEffect, useState } from "react";
import "./App.css";

import Hero from "./components/Hero";
import SearchFilter from "./components/SearchFilter";
import ResumeUpload from "./components/ResumeUpload";
import RecommendationPanel from "./components/RecommendationPanel";
import CategoryChart from "./components/CategoryChart";
import JobCard from "./components/JobCard";
import JobModal from "./components/JobModal";
import Pagination from "./components/Pagination";
import Footer from "./components/Footer";

import { fetchJobs } from "./services/jobService";
import { generatePDF } from "./services/pdfService";
import { getRecommendations } from "./utils/recommendationEngine";

function App() {
  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [salaryRange, setSalaryRange] = useState("");

  const [selectedJob, setSelectedJob] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const jobsPerPage = 9;

  const [bookmarks, setBookmarks] = useState(
    JSON.parse(localStorage.getItem("savedJobs")) || []
  );

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const data = await fetchJobs();
    setJobs(data);
  };

  const saveJob = (job) => {
    const exists = bookmarks.find(
      (item) => item.slug === job.slug
    );

    if (exists) return;

    const updated = [...bookmarks, job];

    setBookmarks(updated);

    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updated)
    );
  };

  const filteredJobs = jobs.filter((job) => {
    const titleMatch =
      job.title
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const locationMatch =
      job.location
        ?.toLowerCase()
        .includes(location.toLowerCase());

    const categoryMatch =
      category === ""
        ? true
        : job.tags?.some((tag) =>
            tag
              .toLowerCase()
              .includes(category.toLowerCase())
          );

    return (
      titleMatch &&
      locationMatch &&
      categoryMatch
    );
  });

  const lastIndex =
    currentPage * jobsPerPage;

  const firstIndex =
    lastIndex - jobsPerPage;

  const currentJobs =
    filteredJobs.slice(
      firstIndex,
      lastIndex
    );

  const recommendations =
    getRecommendations(
      jobs,
      search
    );

  const categoryData = {};

  jobs.forEach((job) => {
    job.tags?.forEach((tag) => {
      categoryData[tag] =
        (categoryData[tag] || 0) + 1;
    });
  });

  return (
    <div className="app">

      <Hero />

      <div className="trusted-companies">

        <h3>
          Trusted by Leading Companies
        </h3>

        <div className="company-logos">

          <span>Google</span>

          <span>Microsoft</span>

          <span>Amazon</span>

          <span>Infosys</span>

          <span>TCS</span>

          <span>IBM</span>

        </div>

      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Jobs</h3>
          <h1>{jobs.length}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Companies</h3>
          <h1>500+</h1>
        </div>

        <div className="dashboard-card">
          <h3>Countries</h3>
          <h1>50+</h1>
        </div>

        <div className="dashboard-card">
          <h3>Success Rate</h3>
          <h1>98%</h1>
        </div>

      </div>

      <div className="main-layout">

        <aside className="sidebar">

          <h2 className="sidebar-title">
            Filter Jobs
          </h2>

          <SearchFilter
            search={search}
            setSearch={setSearch}
            location={location}
            setLocation={setLocation}
            category={category}
            setCategory={setCategory}
            salaryRange={salaryRange}
            setSalaryRange={setSalaryRange}
          />

          <ResumeUpload />

          <button
            className="pdf-btn"
            onClick={() =>
              generatePDF(bookmarks)
            }
          >
            Download Saved Jobs PDF
          </button>

        </aside>

        <main>

          <RecommendationPanel
            recommendedJobs={
              recommendations
            }
          />

          <CategoryChart
            categoryData={
              categoryData
            }
          />

          <div className="section-header">

            <h2>
              Latest Opportunities
            </h2>

            <span>
              {filteredJobs.length}
              {" "}Jobs Found
            </span>

          </div>

          <div className="job-grid">

            {currentJobs.map((job) => (

              <JobCard
                key={job.slug}
                job={job}
                openModal={
                  setSelectedJob
                }
                saveJob={
                  saveJob
                }
                bookmarks={
                  bookmarks
                }
              />

            ))}

          </div>

          <Pagination
            jobsPerPage={
              jobsPerPage
            }
            totalJobs={
              filteredJobs.length
            }
            paginate={
              setCurrentPage
            }
            currentPage={
              currentPage
            }
          />

        </main>

      </div>

      <JobModal
        selectedJob={
          selectedJob
        }
        closeModal={() =>
          setSelectedJob(null)
        }
      />

      <Footer />

    </div>
  );
}

export default App;