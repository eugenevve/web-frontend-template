import { FC } from "react";

import styles from "./Pagination.module.css";
import { IPagination } from "./Pagination.types";
import { Button } from "../Button";
import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";
import { IconButton } from "../IconButton";
import { ChevronIcon } from "../Icons";

const getPages = (currentPage: number, totalPages: number) => {
  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  pages.push(1);
  const startPage = Math.max(2, currentPage - 1);
  const endPage = Math.min(totalPages - 1, currentPage + 1);
  if (startPage > 2) {
    pages.push("...");
  }
  for (let page = startPage; page <= endPage; page++) {
    pages.push(page);
  }
  if (endPage < totalPages - 1) {
    pages.push("...");
  }
  pages.push(totalPages);
  return pages;
};

export const Pagination: FC<IPagination> = ({ currentPage, totalPages, onChange }) => {
  if (totalPages <= 1) return null;

  const pages = getPages(currentPage, totalPages);

  return (
    <div className={styles.container}>
      <IconButton disabled={currentPage === 1} onClick={() => onChange(currentPage - 1)}>
        <ChevronIcon className={styles.chevronLeft} />
      </IconButton>
      <div className={styles.pages}>
        {pages.map((page, index) =>
          page === "..." ? (
            <div key={`ellipsis-${index}`} className={styles.ellipsis}>
              ...
            </div>
          ) : (
            <Button
              key={page}
              kind={currentPage === page ? ButtonKind.PRIMARY : ButtonKind.SECONDARY}
              onClick={() => onChange(page)}
              className={styles.pageButton}
            >
              {page}
            </Button>
          )
        )}
      </div>
      <IconButton disabled={currentPage === totalPages} onClick={() => onChange(currentPage + 1)}>
        <ChevronIcon className={styles.chevronRight} />
      </IconButton>
    </div>
  );
};
