import React, { useState } from "react";
import { CSSTransition } from "react-transition-group";
import Multiselect from "multiselect-react-dropdown";
import "./Dropdown.css"; // Add custom animation styles here
import { border } from "@mui/system";

const MyMultiselect = ({ options, values, setValues, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{
        // padding: "10px",
        fontFamily: "Poppins",
        fontSize: "14px",
      }}
    >
      <Multiselect
        options={options}
        values={values}
        onSelect={(selectedList, selectedItem) => {
          console.log("Selected:", selectedItem);
          setValues(selectedList);
        }}
        onRemove={(selectedList, removedItem) => {
          console.log("Removed:", removedItem);
          setValues(selectedList);
        }}
        displayValue="name"
        placeholder={placeholder}
        style={{
          //   border: "1px solid #ccc",
          //   borderRadius: "15px",
          placeholder: {
            padding: "20px", // Add padding around placeholder text
            fontSize: "18px", // Set font size
            fontFamily: "Poppins", // Set font family
            color: "#9e9e9e", // Placeholder text color
            // fontStyle: "italic", // Optional: Make placeholder italic
          },
          multiselectContainer: {
            // width: "300px", // Adjust container width if needed
            // padding: "10px", // Add padding around the container
          },
          optionContainer: {
            maxHeight: "200px",
            overflow: "auto",
            border: "1px solid #ccc",
            borderRadius: "5px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            backgroundColor: "white",
          },
          option: {
            height: "40px",
            padding: "10px",
            backgroundColor: "white",
            color: "#000",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          },
          optionHover: {
            backgroundColor: "#6E76E5",
            color: "white",
          },
          chips: {
            background: "#6E76E5",
            color: "white",
            border: "1px solid #6E76E5",
            borderRadius: "15px",
            padding: "5px 10px",
            fontSize: "14px",
            margin: "5px",
          },
          optionSelected: {
            backgroundColor: "#6E76E5",
            color: "white",
            fontWeight: "bold",
          },
          placeholder: {
            color: "#9e9e9e",
            fontStyle: "italic",
          },
        }}
        onDropdownToggle={() => setIsOpen(!isOpen)} // Track dropdown state
      />
      <CSSTransition
        in={isOpen}
        timeout={300}
        classNames="dropdown"
        unmountOnExit
      >
        <div
          style={{
            position: "absolute",
            zIndex: 10,
            maxHeight: "200px",
            overflow: "auto",
            border: "1px solid #ccc",
            borderRadius: "5px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            backgroundColor: "white",
          }}
        >
          {/* Dropdown Options Render Here */}
        </div>
      </CSSTransition>
    </div>
  );
};

export default MyMultiselect;
