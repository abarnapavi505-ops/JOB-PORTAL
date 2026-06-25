function SearchFilter({
  search,
  setSearch,
  location,
  setLocation,
  category,
  setCategory,
  salaryRange,
  setSalaryRange
}) {
  return (
    <div className="filters">

      <input
        type="text"
        placeholder="Search Job Role"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Software Development">
          Software Development
        </option>
        <option value="Marketing">
          Marketing
        </option>
        <option value="Design">
          Design
        </option>
        <option value="Sales">
          Sales
        </option>
        <option value="Customer Support">
          Customer Support
        </option>
      </select>

      <select
        value={salaryRange}
        onChange={(e) => setSalaryRange(e.target.value)}
      >
        <option value="">All Salaries</option>
        <option value="$30k">$30k+</option>
        <option value="$50k">$50k+</option>
        <option value="$70k">$70k+</option>
        <option value="$100k">$100k+</option>
      </select>

    </div>
  );
}

export default SearchFilter;