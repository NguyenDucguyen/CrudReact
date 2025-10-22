import React, { useState } from "react";
import styles from "../styles/Pagination.module.scss";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) => {
  const [goToPage, setGoToPage] = useState("");

  // Debug info
  console.log("🔍 Pagination Debug:", {
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
  });

  const handleGoToPage = () => {
    const page = parseInt(goToPage);
    if (page && page >= 1 && page <= totalPages) {
      onPageChange(page);
      setGoToPage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleGoToPage();
    }
  };

  return (
    <div className={styles.paginationContainer}>
      {/* Debug info */}

      <div className={styles.paginationControls}>
        {/* Previous Button */}
        <button
          className={`${styles.pageButton} ${styles.navButton}`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          ←
        </button>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={`${styles.pageButton} ${
              page === currentPage ? styles.active : ""
            }`}
            onClick={() => onPageChange(page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ))}

        {/* Next Button */}
        <button
          className={`${styles.pageButton} ${styles.navButton}`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          →
        </button>
      </div>

      {/* Go to page */}
      {/* <div className={styles.goToPage}>
        <label htmlFor="goToPageInput">Go to page</label>
        <div className={styles.inputGroup}>
          <input
            id="goToPageInput"
            type="number"
            min="1"
            max={totalPages}
            value={goToPage}
            onChange={(e) => setGoToPage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Page number"
            className={styles.pageInput}
          />
          <button
            onClick={handleGoToPage}
            className={styles.goButton}
            disabled={!goToPage || goToPage < 1 || goToPage > totalPages}
            aria-label="Go to page"
          >
            Go
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default Pagination;
