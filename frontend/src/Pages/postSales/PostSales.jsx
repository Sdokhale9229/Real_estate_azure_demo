import React from "react";
import { ApartmentsContextProvider } from "./PostSales/ApartmentPreview/context/ApartmentContext.jsx";
import { ApartmentsCountContextProvider } from "./PostSales/ApartmentPreview/context/ApartmentsCountContext.jsx";
import ApartmentPreview from "./PostSales/ApartmentPreview/ApartmentPreview.jsx";
import { CurrentApartmentsContextProvider } from "./PostSales/ApartmentPreview/context/CurrentApartmentContext.jsx";
import DashboardLayout from "../../component/DashboardLayout.jsx";
import { ApartmentsMenuContextProvider } from "./PostSales/ApartmentPreview/context/AppartmentMenuContext.jsx";
import { CurrentScrollingWingProvider } from "./PostSales/ApartmentPreview/context/CurrentScrollingWingContext.jsx";
import { ShowExportTableContextProvider } from "./PostSales/ApartmentPreview/context/ShowExportTableContext.jsx";
import { FilteredDataContextProvider } from "./PostSales/ApartmentPreview/context/FilteredDataContext.jsx";
import { BookFlatContextProvider } from "./PostSales/ApartmentPreview/context/BookFlatContext.jsx";

const PostSales = () => {
  return (
    <>
      <DashboardLayout>
        <CurrentScrollingWingProvider>
          <ShowExportTableContextProvider>
            <ApartmentsContextProvider>
              <CurrentApartmentsContextProvider>
                <ApartmentsCountContextProvider>
                  <ApartmentsMenuContextProvider>
                    <FilteredDataContextProvider>
                      <BookFlatContextProvider>
                        <ApartmentPreview />
                      </BookFlatContextProvider>
                    </FilteredDataContextProvider>
                  </ApartmentsMenuContextProvider>
                </ApartmentsCountContextProvider>
              </CurrentApartmentsContextProvider>
            </ApartmentsContextProvider>
          </ShowExportTableContextProvider>
        </CurrentScrollingWingProvider>
      </DashboardLayout>
    </>
  );
};

export default PostSales;
