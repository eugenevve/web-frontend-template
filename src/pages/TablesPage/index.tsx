import { PageWrapper } from "@app/components/PageWrapper";
import { FC } from "react";

import { TableComponent } from "./components/Table";

export const TablesPage: FC = () => {
  return (
    <PageWrapper>
      <TableComponent />
    </PageWrapper>
  );
};
