import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Routes,
  Navigate,
  useParams,
  useNavigation,
  Outlet,
} from "react-router-dom";
import React, { Suspense } from "react";
import { Typography, Box, CircularProgress } from "@mui/material";
import DashboardContent from "./component/DashboardContent";
import PageNotFound from "./Pages/PageNotFound/PageNotFound";
import Login from "./Pages/LoginPage/Login";
import Lms from "./Pages/LMS/Lms";
import HideTheModule from "./Pages/Configuration/ModuleLevelConfig/Crm/LoanConfig/Permission/HideTheColumn/HideTheModule";
import ActivityList from "./Pages/Activity/ActivityList";
import ModuleLms from "./Pages/Configuration/ModuleLevelConfig/LMS/LmsConfig/ModuleLms";
import FormFieldConfig from "./Pages/Configuration/ModuleLevelConfig/LMS/LmsConfig/FormFieldConfig";
import FormFieldConfigDataImport from "./Pages/Configuration/ModuleLevelConfig/LMS/LmsConfig/FormFieldConfigDataImport";
import GeoFieldConfig from "./Pages/Configuration/GlobalSetting/GeoFieldConfig";
import Partner from "./Pages/Partner/Partner";
import Crm from "./Pages/Configuration/ModuleLevelConfig/Crm/Crm";
import GeoConfig from "./Pages/Configuration/GlobalSetting/GeoConfig";
import Nudges from "./Pages/Nudges/Nudges";
import Reports from "./Pages/Reports/Reports";
import LeadBulkUpload from "./Pages/Actions/LeadBulkUpload";
import API from "./call_api/BaseURL";
import BatchUploadAssign from "./Pages/Actions/BatchUploadAssign";
import Productivity from "./Pages/Activity/Productivity/Productivity";
import Investment from "./Pages/CrmMenu/Investment/Investment";
import Loan from "./Pages/CrmMenu/Loan/Loan";
import LmsSummary from "./Pages/LMS/LmsSummary/LmsSummary";
import CrmSummary from "./Pages/CrmMenu/Loan/CrmSummary/CrmSummary";
import RaiseTicket from "./Pages/Concerns/RaiseTciket/RaiseTicket";
import PartnerFormFieldConfig from "./Pages/Configuration/ModuleLevelConfig/Partner/PartnerConfig/PartnerFormFieldConfig";
import PartnerFlowPermissions from "./Pages/Configuration/ModuleLevelConfig/Partner/PartnerConfig/PartnerFlowPermission";
import LeadFlow from "./Pages/Configuration/ModuleLevelConfig/Crm/LoanConfig/Permission/HideTheColumn/Leadflow/LeadFlow";
import LeadFlowPermissions from "./Pages/Configuration/ModuleLevelConfig/Crm/LoanConfig/Permission/HideTheColumn/LeadFlowPermissions/LeadFlowPermissions";
import ModulePartner from "./Pages/Configuration/ModuleLevelConfig/Partner/PartnerConfig/ModulePartner";
import Camapaign from "./Pages/Reports/Campaign/Camapaign";
import CallReport from "./Pages/Reports/CallReport/CallReport";
import OverAllTeamReport from "./Pages/Reports/OverAllTeamReport/OverAllTeamReport";
import SelfReportAndTeam from "./Pages/Reports/SelfReportAndTeam/SelfReportAndTeam";
import TeamReport from "./Pages/Reports/TeamReport/TeamReport";
import TeamReportEmpList from "./Pages/Reports/OverAllTeamReport/TeamReportEmpList";
import EmployeeList from "./Pages/Reports/OverAllTeamReport/EmployeeList/EmployeeList";
import SelfReport from "./Pages/Reports/SelfReport/SelfReport";
import BussinessReport from "./Pages/Reports/BussinessReport/BussinessReport";
import SearchResultLeadData from "./component/SearchResultLeadData";
import CrmSearchResulInvestment from "./component/CrmSearchResulInvestment";
import LoanClosureDetailData from "./component/LoanClosureDetailData";
import InsuranceSearchResultData from "./component/InsuranceSearchResultData";
import InsuranceSummary from "./Pages/CrmMenu/Insurance/InsuranceSummary";
import InvestmentSummary from "./Pages/CrmMenu/Investment/InvestmentSummary";
import TestingComponent from "./component/TestingComponent";
import FollowReport from "./Pages/Reports/FollowReport/FollowReport";
import ViewReport from "./Pages/Reports/FollowReport/FollowReportComponents/ViewReport";
import TeamReportUi from "./Pages/Reports/TeamReportUi/TeamReportUi";
import TeamReportEmployeeList from "./Pages/Reports/TeamReportUi/TeamReportComp/TeamReportEmployeeList";
import Agent from "./Pages/OverviewAgent/Agent";
import Customer from "./Pages/Customer/Customer";
import PreSales from "./Pages/PreSales/PreSales";
import EventCalendar from "./Pages/PreSales/PresalesComponent/Calander/EventCalender";
import PostSales from "./Pages/postSales/PostSales";
import PropertyList from "./Pages/postSales/PostSales/PropertyList/PropertyList/PropertyList";
import AddProperty from "./Pages/postSales/PostSales/AddProject/AddProperties/AddProperty";
import Testing from "./Pages/postSales/PostSales/Testing/Testing";
import PropertyCards from "./Pages/postSales/PostSales/PropertyList/PropertyGrid/PropertyCards";
import SalesPost from "./Pages/SalesPost/SalesPost";
import PropertyOverview from "./Pages/postSales/PostSales/PropertyList/PropertyList/PropertyOverview";
import EditProjects from "./Pages/postSales/PostSales/PropertyList/PropertyList/EditProjects";
import AddFlatDetails from "./Pages/postSales/PostSales/AddProject/AddProperties/AddFlatDetails";
import BookingDetail from "./Pages/postSales/PostSales/BookingDetails/BookingDetail";
import EmployeeWiseBookingReport from "./Pages/Reports/EmployeeWiseBookingReport/EmployeeWiseBookingReport";
import BookingReport from "./Pages/Reports/BookingReport/BookingReport";
import EmployeeLeadStatusReport from "./Pages/Reports/EmployeeLeadStatusReport/EmployeeLeadStatusReport";
import BrokerReport from "./Pages/Reports/BrokerReport/BrokerReport";
import PropertyReport from "./Pages/Reports/PropertyWiseStatus/PropertyReport";
import LeadDetailView from "./Pages/PreSales/PresalesComponent/LeadDetailView";
import EmployeeWiseCallReport from "./Pages/Reports/EmployeeWiseCallReport/EmployeeWiseCallReport";
import BookFlat from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/BookFlat/BookFlat";
import ProjectLevelReport from "./Pages/Reports/ProjectLevelReport/ProjectLevelReport";
import ShareProperty from "./Pages/postSales/PostSales/PropertyList/PropertyList/ShareProperty";
import Configuration from "./Pages/Configuration/AdminConfiguration/Configuration";
import Setting from "./Pages/Configuration/Setting";
import AddNewLeadPage from "./Pages/PreSales/PresalesComponent/AddLeadPage";
import toast from "react-hot-toast";
import { get } from "./call_api/Services";
import Cookies from "js-cookie";
import { ConcernContextProvider } from "./context/ConcernContext";
import { EventContextProvider } from "./Pages/PreSales/PresalesComponent/preSales_Context/EventContext";
import ManageFlat from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/ManageFlat";
import ManagePayment from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/ManagePayment";
import Parking from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/Parking/Parking";
import EditFlat from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/EditFlat";
import RecordTransaction from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/RecordTransaction/RecordTransaction";
import ChannelPartner from "./Pages/ChannelPartner/ChannelPartner";
import AuthWrapper from "./AuthWrapper";
import CancelBookingModal from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/CancelBookingModal/CancelBookingModal";
import CancelBooking from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/CustomFunctionalButton/CancelBooking";
import DemandLetter from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/CustomFunctionalButton/DemandLetter";
import ReminderLetter from "./Pages/postSales/PostSales/ApartmentPreview/subComponents/CustomFunctionalButton/ReminderLetter";
import ElegantKYCDashboard from "./Pages/KYC/KYCManagementDashboard";
import BulkAddFlats from "./Pages/postSales/PostSales/AddProject/AddProperties/BulkAddFlats";
import LeadsDashboard from "./component/LeadsDashboard";
import AddPropertyPage from "./Pages/postSales/PostSales/AddProject/AddProperties/AddProject";
import ViewProperty from "./Pages/postSales/PostSales/PropertyList/PropertyList/ViewProperty";

// Custom Page Transition Loader Component
const PageTransitionLoader = () => {
  // Define keyframes as CSS strings
  const keyframes = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes pulse {
      0%, 100% { 
        opacity: 1; 
        transform: translate(-50%, -50%) scale(1);
      }
      50% { 
        opacity: 0.7; 
        transform: translate(-50%, -50%) scale(1.2);
      }
    }
    
    @keyframes loadingBar {
      0% { 
        width: 0%; 
        margin-left: 0%;
      }
      50% { 
        width: 75%; 
        margin-left: 12.5%;
      }
      100% { 
        width: 0%; 
        margin-left: 100%;
      }
    }
    
    @keyframes spinScale {
      0% {
        transform: rotate(0deg) scale(1);
      }
      50% {
        transform: rotate(180deg) scale(1.05);
      }
      100% {
        transform: rotate(360deg) scale(1);
      }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(8px)",
          zIndex: 9999,
          transition: "all 0.3s ease-in-out",
          animation: "fadeIn 0.2s ease-in-out",
          "@media (prefers-color-scheme: dark)": {
            backgroundColor: "rgba(18, 18, 18, 0.95)",
          },
        }}
      >
        {/* Custom animated spinner */}
        <Box
          sx={{
            position: "relative",
            width: 60,
            height: 60,
            marginBottom: 3,
            animation: "spinScale 2s ease-in-out infinite",
          }}
        >
          <CircularProgress
            size={60}
            thickness={3}
            sx={{
              color: "#1976d2",
              "& .MuiCircularProgress-circle": {
                strokeLinecap: "round",
              },
            }}
          />
          {/* Inner pulsing dot */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 8,
              height: 8,
              backgroundColor: "#1976d2",
              borderRadius: "50%",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          />
        </Box>

        <Typography
          variant="h6"
          sx={{
            color: "#333",
            fontWeight: 600,
            fontSize: "18px",
            marginBottom: 1,
            letterSpacing: "0.5px",
            "@media (prefers-color-scheme: dark)": {
              color: "#fff",
            },
          }}
        >
          Loading
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#666",
            fontSize: "14px",
            textAlign: "center",
            "@media (prefers-color-scheme: dark)": {
              color: "#ccc",
            },
          }}
        >
          Please wait while we prepare your content
        </Typography>

        {/* Loading bar animation */}
        <Box
          sx={{
            width: 200,
            height: 3,
            backgroundColor: "#e0e0e0",
            borderRadius: 2,
            marginTop: 3,
            overflow: "hidden",
            "@media (prefers-color-scheme: dark)": {
              backgroundColor: "#333",
            },
          }}
        >
          <Box
            sx={{
              height: "100%",
              background: "linear-gradient(90deg, #1976d2, #42a5f5)",
              borderRadius: 2,
              animation: "loadingBar 1.5s ease-in-out infinite",
            }}
          />
        </Box>
      </Box>
    </>
  );
};

// Enhanced Router Wrapper with Navigation State Detection
const AppWithNavigationLoader = () => {
  const navigation = useNavigation();
  const isNavigating = navigation.state === "loading";

  return (
    <>
      {isNavigating && <PageTransitionLoader />}
      <Outlet />
    </>
  );
};

// Fallback Loader for Suspense (for component-level loading)
const SuspenseLoader = () => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "60vh",
      flexDirection: "column",
    }}
  >
    <CircularProgress
      size={45}
      sx={{
        marginBottom: 2,
        color: "#1976d2",
      }}
    />
    <Typography variant="body1" sx={{ color: "#666", fontWeight: 500 }}>
      Loading component...
    </Typography>
  </Box>
);

export default function App() {
  const router = createBrowserRouter([
    {
      path: API.routerLink + "/",
      element: <Login />,
    },
    {
      path: API.routerLink + "/",
      element: (
        <AuthWrapper>
          <AppWithNavigationLoader />
        </AuthWrapper>
      ),
      children: [
        // {
        //   path: "agentOverview",
        //   element: (
        //     <Suspense fallback={<SuspenseLoader />}>
        //       <Agent />
        //     </Suspense>
        //   ),
        // },
        {
          path: "agentOverview",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LeadsDashboard />
            </Suspense>
          ),
        },
        {
          path: "dashboard",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <DashboardContent />
            </Suspense>
          ),
        },
        {
          path: "inventory/addProject",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <AddPropertyPage />
            </Suspense>
          ),
        },
        {
          path: "inventory/addFlat",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <AddFlatDetails />
            </Suspense>
          ),
        },
        {
          path: "inventory/bulkUpload",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BulkAddFlats />
            </Suspense>
          ),
        },
        {
          path: "kyc",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ElegantKYCDashboard />
            </Suspense>
          ),
        },
        {
          path: "configuration",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Configuration />
            </Suspense>
          ),
        },
        {
          path: "productivity",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Productivity />
            </Suspense>
          ),
        },
        {
          path: "campaign",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Camapaign />
            </Suspense>
          ),
        },
        {
          path: "customer",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Customer />
            </Suspense>
          ),
        },
        {
          path: "inventory/",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PropertyCards />
            </Suspense>
          ),
        },
        {
          path: "inventory/propertyGrid",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PropertyCards />
            </Suspense>
          ),
        },
        {
          path: "preSales",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PreSales />
            </Suspense>
          ),
        },
        {
          path: "preSales/bypass",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PreSales />
            </Suspense>
          ),
        },
        {
          path: "brokersList",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ChannelPartner />
            </Suspense>
          ),
        },
        {
          path: "preSales/:type/:userId",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PreSales />
            </Suspense>
          ),
        },
        {
          path: "investment",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Investment />
            </Suspense>
          ),
        },
        {
          path: "loan",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Loan />
            </Suspense>
          ),
        },
        {
          path: "lms",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Lms />
            </Suspense>
          ),
        },
        {
          path: "partner",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Partner />
            </Suspense>
          ),
        },
        {
          path: "lmsconfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ModuleLms />
            </Suspense>
          ),
        },
        {
          path: "formfiledConfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <FormFieldConfig />
            </Suspense>
          ),
        },
        {
          path: "PartnerformfiledConfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PartnerFormFieldConfig />
            </Suspense>
          ),
        },
        {
          path: "PartnerPermissionconfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PartnerFormFieldConfig />
            </Suspense>
          ),
        },
        {
          path: "formfiledConfigDataImport",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <FormFieldConfigDataImport />
            </Suspense>
          ),
        },
        {
          path: "GeofiledConfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <GeoFieldConfig />
            </Suspense>
          ),
        },
        {
          path: "crm",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Crm />
            </Suspense>
          ),
        },
        {
          path: "partnerConfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ModulePartner />
            </Suspense>
          ),
        },
        {
          path: "geoconfig",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <GeoConfig />
            </Suspense>
          ),
        },
        {
          path: "leadflow",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LeadFlow />
            </Suspense>
          ),
        },
        {
          path: "hidethemodule",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <HideTheModule />
            </Suspense>
          ),
        },
        {
          path: "activitylist",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ActivityList />
            </Suspense>
          ),
        },
        {
          path: "lmssummary/:lead_id",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LmsSummary />
            </Suspense>
          ),
        },
        {
          path: "raiseticket",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ConcernContextProvider>
                <RaiseTicket />
              </ConcernContextProvider>
            </Suspense>
          ),
        },
        {
          path: "nudges",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Nudges />
            </Suspense>
          ),
        },
        {
          path: "reports",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Reports />
            </Suspense>
          ),
        },
        {
          path: "preSales/calendarView",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EventCalendar />
            </Suspense>
          ),
        },
        {
          path: "postSales",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <SalesPost />
            </Suspense>
          ),
        },
        {
          path: "leadbulkupload",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LeadBulkUpload />
            </Suspense>
          ),
        },
        {
          path: "batchuploadandassign",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BatchUploadAssign />
            </Suspense>
          ),
        },
        {
          path: "addLead",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <AddNewLeadPage />
            </Suspense>
          ),
        },
        {
          path: "crmsummary/:lead_id",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <CrmSummary />
            </Suspense>
          ),
        },
        {
          path: "leadflowpermissions",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LeadFlowPermissions />
            </Suspense>
          ),
        },
        {
          path: "project-level-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ProjectLevelReport />
            </Suspense>
          ),
        },
        {
          path: "overall-team",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <OverAllTeamReport />
            </Suspense>
          ),
        },
        {
          path: "self",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <SelfReport />
            </Suspense>
          ),
        },
        {
          path: "self-team",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <SelfReportAndTeam />
            </Suspense>
          ),
        },
        {
          path: "team",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <TeamReport />
            </Suspense>
          ),
        },
        {
          path: "team-report-employee-list",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <TeamReportEmpList />
            </Suspense>
          ),
        },
        {
          path: "team-report-single-employee-list/:name",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EmployeeList />
            </Suspense>
          ),
        },
        {
          path: "bussiness-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BussinessReport />
            </Suspense>
          ),
        },
        {
          path: "inventory/propertyList",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PropertyList />
            </Suspense>
          ),
        },
        {
          path: "inventory/bookingdetail/:customerId",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BookingDetail />
            </Suspense>
          ),
        },
        {
          path: "inventory/cancelBooking",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <CancelBooking />
            </Suspense>
          ),
        },
        {
          path: "inventory/demandLetter",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <DemandLetter />
            </Suspense>
          ),
        },
        {
          path: "inventory/reminderLetter",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ReminderLetter />
            </Suspense>
          ),
        },
        {
          path: "inventory/propertyOverview/:currentSelectedId",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ViewProperty />
            </Suspense>
          ),
        },
        {
          path: "inventory/propertyOverviewShare/:currentSelectedId",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ShareProperty />
            </Suspense>
          ),
        },
        {
          path: "inventory/editProject",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EditProjects />
            </Suspense>
          ),
        },
        {
          path: "inventory/building",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PostSales />
            </Suspense>
          ),
          children: [
            {
              index: true,
              element: (
                <Suspense fallback={<SuspenseLoader />}>
                  <ManageFlat />
                </Suspense>
              ),
            },
            {
              path: "manage-payment",
              element: (
                <Suspense fallback={<SuspenseLoader />}>
                  <ManagePayment />
                </Suspense>
              ),
            },
            {
              path: "manage-parking",
              element: (
                <Suspense fallback={<SuspenseLoader />}>
                  <Parking />
                </Suspense>
              ),
            },
          ],
        },
        {
          path: "postSales/book-flat",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BookFlat />
            </Suspense>
          ),
        },
        {
          path: "postSales/edit-flat",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EditFlat />
            </Suspense>
          ),
        },
        {
          path: "postSales/record-transaction",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <RecordTransaction />
            </Suspense>
          ),
        },
        {
          path: "postSales/testing",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Setting />
            </Suspense>
          ),
        },
        {
          path: "temp",
          element: <Typography></Typography>,
        },
        {
          path: "leadDetailView/:leadId",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LeadDetailView />
            </Suspense>
          ),
        },
        {
          path: `search-result-Leaddetails/`,
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <SearchResultLeadData />
            </Suspense>
          ),
        },
        {
          path: `search-result-InvestmentDetails/`,
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <CrmSearchResulInvestment />
            </Suspense>
          ),
        },
        {
          path: `search-result-loanclosuredetails/`,
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <LoanClosureDetailData />
            </Suspense>
          ),
        },
        {
          path: `search-result-insuaranceDetails/`,
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <InsuranceSearchResultData />
            </Suspense>
          ),
        },
        {
          path: "investment-summary/:lead_id",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <InvestmentSummary />
            </Suspense>
          ),
        },
        {
          path: "insurance-summary/:lead_id",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <InsuranceSummary />
            </Suspense>
          ),
        },
        {
          path: "test-route",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <TestingComponent />
            </Suspense>
          ),
        },
        {
          path: "follow-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <FollowReport />
            </Suspense>
          ),
        },
        {
          path: "employee-wise-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EmployeeWiseBookingReport />
            </Suspense>
          ),
        },
        {
          path: "reports/employeeWiseCallReport",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EmployeeWiseCallReport />
            </Suspense>
          ),
        },
        {
          path: "booking-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BookingReport />
            </Suspense>
          ),
        },
        {
          path: "broker-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <BrokerReport />
            </Suspense>
          ),
        },
        {
          path: "employee-lead-status-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <EmployeeLeadStatusReport />
            </Suspense>
          ),
        },
        {
          path: "property-status-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <PropertyReport />
            </Suspense>
          ),
        },
        {
          path: "view-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <ViewReport />
            </Suspense>
          ),
        },
        {
          path: "team-report",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <TeamReportUi />
            </Suspense>
          ),
        },
        {
          path: "team-report-emp-list",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <TeamReportEmployeeList />
            </Suspense>
          ),
        },
        {
          path: "sample-testing",
          element: (
            <Suspense fallback={<SuspenseLoader />}>
              <Testing />
            </Suspense>
          ),
        },
      ],
    },
    { path: "*", element: <PageNotFound /> },
  ]);

  return <RouterProvider router={router} />;
}
