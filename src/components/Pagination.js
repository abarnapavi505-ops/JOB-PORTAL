function Pagination({
  jobsPerPage,
  totalJobs,
  paginate,
  currentPage
}) {
  const pageNumbers = [];

  for (
    let i = 1;
    i <= Math.ceil(totalJobs / jobsPerPage);
    i++
  ) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination">

      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => paginate(number)}
          className={
            currentPage === number
              ? "active-page"
              : ""
          }
        >
          {number}
        </button>
      ))}

    </div>
  );
}

export default Pagination;