import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { theme } from "./common_component/Theme.jsx";
import "./index.css";
import { ThemeProvider } from "@emotion/react";
import { CallingConnectedContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/CallingConnectedContext.jsx";
import { CallingContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/CallingContext.jsx";
import { CallingModalContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/CallingModalContext.jsx";
import { SelectedLeadContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/SelectedLeadContext.jsx";
import { TimerContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/TimerContext.jsx";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persister, store } from "./redux/store.js";
import {
  GridViewContext,
  GridViewContextProvider,
} from "./Pages/postSales/PostSales/context/GridViewContext.jsx";
import { SearchQueryContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/SearchQueryContext.jsx";
import { ExportDataContextProvider } from "./Pages/postSales/PostSales/context/ExportDataContext.jsx";
import { EmpCodeContextProvider } from "./Pages/context/EmpCode.jsx";
import { EditContextProvider } from "./Pages/postSales/PostSales/context/EditContext.jsx";
import { SearchContextProvider } from "./Pages/postSales/PostSales/context/SearchContext.jsx";
import { WidthContextProvider } from "./context/widthContext.jsx";
import { ClearContextProvider } from "./Pages/postSales/PostSales/context/ClearContext.jsx";
import { AlertContextProvider } from "./Pages/SalesPost/context/AlertContext.jsx";
import { DataCardContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/DataCardContext.jsx";
import { AnalyticsContextProvider } from "./Pages/context/AnalyticContext.jsx";
import { CampaignContextProvider } from "./context/CampainContext.jsx";
import { FinalDataContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/FinalDataContext.jsx";
import { ConcernContextProvider } from "./context/ConcernContext.jsx";
import { FetchAgentProvider } from "./Pages/OverviewAgent/FetchAgentContext.jsx";
import { Toaster } from "react-hot-toast";
import { PaginationContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/PaginationContext.jsx";
import { EmployeeLeadCallContextProvider } from "./Pages/context/EmployeeLeadCallContext.jsx";
import {
  EmployeeWiseContext,
  EmployeeWiseContextProvider,
} from "./Pages/context/EmployeeWiseContext.jsx";
import { ImportContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/ImportContext.jsx";
import { SideBarContextProvider } from "./context/SidebarContext.jsx";
import { EventContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/EventContext.jsx";
import Notifications from "./Pages/NotificationPopups/Notification.jsx";
import { FetchCustomerProvider } from "./Pages/Customer/FetchCustomerContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persister}>
      <ThemeProvider theme={theme}>
        <EventContextProvider>
          <SideBarContextProvider>
            <WidthContextProvider>
              <AlertContextProvider>
                <EmployeeLeadCallContextProvider>
                  <EmployeeWiseContextProvider>
                    <FetchAgentProvider>
                      <SearchQueryContextProvider>
                        <ClearContextProvider>
                          <SearchContextProvider>
                            <EditContextProvider>
                              <ExportDataContextProvider>
                                <TimerContextProvider>
                                  <EmpCodeContextProvider>
                                    <SelectedLeadContextProvider>
                                      <CallingConnectedContextProvider>
                                        <CallingContextProvider>
                                          <CallingModalContextProvider>
                                            <GridViewContextProvider>
                                              <AnalyticsContextProvider>
                                                <CampaignContextProvider>
                                                  <FinalDataContextProvider>
                                                    <DataCardContextProvider>
                                                      <ImportContextProvider>
                                                        <PaginationContextProvider>
                                                          <FetchCustomerProvider>
                                                            <App />
                                                            {/* <Notifications /> */}
                                                            <Toaster
                                                              position="top-center"
                                                              reverseOrder={
                                                                false
                                                              }
                                                            />
                                                          </FetchCustomerProvider>
                                                        </PaginationContextProvider>
                                                      </ImportContextProvider>
                                                    </DataCardContextProvider>
                                                  </FinalDataContextProvider>
                                                </CampaignContextProvider>
                                              </AnalyticsContextProvider>
                                            </GridViewContextProvider>
                                          </CallingModalContextProvider>
                                        </CallingContextProvider>
                                      </CallingConnectedContextProvider>
                                    </SelectedLeadContextProvider>
                                  </EmpCodeContextProvider>
                                </TimerContextProvider>
                              </ExportDataContextProvider>
                            </EditContextProvider>
                          </SearchContextProvider>
                        </ClearContextProvider>
                      </SearchQueryContextProvider>
                    </FetchAgentProvider>
                  </EmployeeWiseContextProvider>
                </EmployeeLeadCallContextProvider>
              </AlertContextProvider>
            </WidthContextProvider>
          </SideBarContextProvider>
        </EventContextProvider>
      </ThemeProvider>
    </PersistGate>
  </Provider>
);
