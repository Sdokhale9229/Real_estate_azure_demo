import { useState } from "react";
import API from "../../../../call_api/BaseURL";
import { useImportContext } from "../preSales_Context/ImportContext";
import useLeadPagination from "./useLeadPagination";
import toast from "react-hot-toast";
import { useFinalDataContext } from "../preSales_Context/FinalDataContext";

const useBulkImport = () => {
  const [loading, setLoading] = useState(false);
  const { excelData, setExcelData } = useImportContext();
  const { changePage, currentPage } = useFinalDataContext();
  const [progress, setProgress] = useState(0);
  const [isFileChosen, setIsFileChosen] = useState(false);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const fetchBulkImport = async (excelDataValue) => {
    setLoading(true);
    setProgress(0); // Reset progress
    for (let i = 1; i <= 100; i++) {
      await new Promise((resolve) => setTimeout(resolve, 100)); // Simulate progress
      setProgress(i);
    }
    try {
      const response = await fetch(API.bulkImport, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify([...excelDataValue]),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      if (data.status === false) {
        throw new Error(data.error || "Something went wrong");
      }

      toast.success("Leads imported successfully.");
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
      setIsFileChosen(false);
      changePage(currentPage);
      handleClose();
    }
  };

  return {
    loading,
    fetchBulkImport,
    progress,
    setProgress,
    isFileChosen,
    setIsFileChosen,
    open,
    setOpen,
    handleOpen,
    handleClose,
  };
};

export default useBulkImport;
