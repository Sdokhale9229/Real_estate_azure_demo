import React from "react";
import DashboardLayout from "../../../../../component/DashboardLayout";
import TopBar from "./TopBar";
import { GridViewContextProvider } from "../../context/GridViewContext";
import Cards from "./Cards";
import PropertyTable from "./PropertyTable";

const PropertyList = () => {
  return (
    <div>
      <DashboardLayout>
        <GridViewContextProvider>
          <TopBar />
          <Cards />
        </GridViewContextProvider>
      </DashboardLayout>
    </div>
  );
};

export default PropertyList;
