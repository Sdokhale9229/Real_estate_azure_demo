import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import useBulkImport from "../hooks/useBulkImportModal";

export const ProgressLoader = ({ progress }) => {
  const { loading } = useBulkImport();
  return (
    <div style={{ width: 100, height: 100, textAlign: "center" }}>
      <CircularProgressbar
        value={progress}
        text={`${progress}%`}
        styles={buildStyles({
          pathColor: loading ? "#3e98c7" : "#4caf50", // Blue when loading, green when complete
          textColor: "#000",
          trailColor: "#d6d6d6",
        })}
      />
    </div>
  );
};
