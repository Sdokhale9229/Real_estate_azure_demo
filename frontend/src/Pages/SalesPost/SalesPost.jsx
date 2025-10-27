import { Typography } from "@mui/material";
import React from "react";
import DashboardLayout from "../../component/DashboardLayout";
import TopBar from "./Components/TopBar";
import { ExportDataContextProvider } from "./context/ExportDataContextPost";
import Cards from "./Components/Cards";
import PostTable from "./Components/PostTable";
import { SearchQueryContextProvider } from "./context/SearchQueryContext";
import { CardTextContextProvider } from "./context/CardTextContext";
import { SelectContextProvider } from "./context/SelectedContext";

const SalesPost = () => {
    return (
        <>
            <DashboardLayout>
                <SelectContextProvider>
                    <CardTextContextProvider>
                        <SearchQueryContextProvider>
                            <ExportDataContextProvider>
                                <TopBar />
                                <Cards />
                                <PostTable />
                            </ExportDataContextProvider>
                        </SearchQueryContextProvider>
                    </CardTextContextProvider>
                </SelectContextProvider>
            </DashboardLayout>
        </>
    );
};

export default SalesPost;