import {
  FaBriefcase,
  FaBuilding,
  FaGlobe,
  FaArrowRight
} from "react-icons/fa";

function Hero() {
  return (
    <section className="premium-hero">

      <div className="hero-left">

        <div className="hero-badge">
          ✨ Your Career, Our Mission
        </div>

        <h1>
          Find Your
          <span> Dream Job</span>
        </h1>

        <p>
          Explore thousands of opportunities
          from global companies and build
          your future.
        </p>

        <div className="hero-search">

          <input
            type="text"
            placeholder="Job title, keywords, company"
          />

          <input
            type="text"
            placeholder="Location"
          />

          <button>
            Search Jobs
            <FaArrowRight />
          </button>

        </div>

        <div className="hero-stats">

          <div>
            <FaBriefcase />
            <h3>10K+</h3>
            <span>Jobs Available</span>
          </div>

          <div>
            <FaBuilding />
            <h3>500+</h3>
            <span>Top Companies</span>
          </div>

          <div>
            <FaGlobe />
            <h3>50+</h3>
            <span>Countries</span>
          </div>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfwqsjz2inhJ1VBQ5_xeTK6Aj7RTDmvhrPPg&s"
          alt="candidate"
        />

        <div className="floating-card top-card">
          <h2>10K+</h2>
          <p>Job Opportunities</p>
        </div>

        <div className="floating-card bottom-card">
          <h2>98%</h2>
          <p>Success Rate</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;