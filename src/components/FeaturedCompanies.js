function FeaturedCompanies() {

  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Infosys",
    "TCS",
    "IBM"
  ];

  return (
    <section className="featured">

      <h2>
        Featured Companies
      </h2>

      <div className="company-grid">

        {companies.map((company) => (
          <div
            key={company}
            className="company-card"
          >
            {company}
          </div>
        ))}

      </div>

    </section>
  );
}

export default FeaturedCompanies;