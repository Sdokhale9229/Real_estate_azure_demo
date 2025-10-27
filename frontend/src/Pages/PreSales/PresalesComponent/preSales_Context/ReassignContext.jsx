import { createContext, useContext, useEffect, useState } from "react";
import API from "../../../../call_api/BaseURL";
import Cookies from "js-cookie";
import useLeadPagination from "../hooks/useLeadPagination";
import toast from "react-hot-toast";
import { useFinalDataContext } from "./FinalDataContext";

export const ReassignContext = createContext(); //creating context

export const useReassignContext = () => {
  //hook or consumer
  return useContext(ReassignContext);
};

export const ReassignContextProvider = ({ children }) => {
  //provider
  const [reAssignEmployeeList, setReAssignEmployeeList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const { changePage, currentPage } = useFinalDataContext();

  const fetchReassignData = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.reAssignLead);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("This is my Reassign lead results", data);
      setReAssignEmployeeList([...data.data.employeeList]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  const postCommentData = async (leadData) => {
    setLoading(true);
    try {
      const response = await fetch(API.addComment, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...leadData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("This is my Reassign lead results", data);
      toast.success("Task Added Successfully");
      changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
      toast.error("Error in Adding Task");
    } finally {
      setLoading(false);
    }
  };

  const postReassignData = async (leadData) => {
    setLoading(true);
    try {
      const response = await fetch(API.reAssignLead, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...leadData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("This is my Reassign lead results", data);
      changePage(currentPage);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ReassignContext.Provider
      value={{
        reAssignEmployeeList,
        setReAssignEmployeeList,
        fetchReassignData,
        loading,
        setLoading,
        postReassignData,
        postCommentData,
      }}
    >
      {children}
    </ReassignContext.Provider>
  );
};
