import React from "react";
import DashboardLayout from "../../../../component/DashboardLayout";

const cardsData = [
  {
    title: "New Application",
    value: 13,
    bgColor: "#329b9e",
    textColor: "white",
    icon: "https://via.placeholder.com/40", // Replace with the actual icon URL
  },
  {
    title: "Total Application",
    value: 86,
    bgColor: "white",
    textColor: "#329b9e",
    icon: "https://via.placeholder.com/40", // Replace with the actual icon URL
  },
  {
    title: "Wealth Manager",
    value: 10,
    bgColor: "white",
    textColor: "#329b9e",
    icon: "https://via.placeholder.com/40", // Replace with the actual icon URL
  },
];

const tableData = [
  {
    leadId: 11234,
    name: "Shubham Yadav",
    contact: "7053377576",
    age: 25,
    experience: "Fresher",
    position: "UI/UX Designer",
    resume: "PDF",
    location: "Mumbai",
    company: "ABC Pvt Ltd.",
    department: "Designing",
    source: "LinkedIn",
    assignedTo: "Rohit Kumar",
    status: "Pending",
    nextRoundDate: "25-10-2024",
    action: "-",
  },
  {
    leadId: 11235,
    name: "Rohit Kumar",
    contact: "8053377576",
    age: 27,
    experience: "Experienced",
    position: "Web Designer",
    resume: "PDF",
    location: "Hyderabad",
    company: "XYZ Corp.",
    department: "Web Development",
    source: "Facebook",
    assignedTo: "Sachin Kumar",
    status: "Pending",
    nextRoundDate: "28-10-2024",
    action: "-",
  },
  {
    leadId: 11234,
    name: "Dheeraj Singh",
    contact: "9253377576",
    age: 25,
    experience: "Fresher",
    position: "UI/UX Designer",
    resume: "PDF",
    location: "Bhopal",
    company: "PQR Pvt Ltd.",
    department: "Designing",
    source: "Instagram",
    assignedTo: "Rahul Singh",
    status: "Pending",
    nextRoundDate: "30-10-2024",
    action: "-",
  },
  {
    leadId: 11236,
    name: "Aman Raj",
    contact: "7453377576",
    age: 22,
    experience: "Experienced",
    position: "Backend Developer",
    resume: "PDF",
    location: "Pune",
    company: "STU Corp.",
    department: "Backend Development",
    source: "Twitter",
    assignedTo: "Vikram Singh",
    status: "Pending",
    nextRoundDate: "02-11-2024",
    action: "-",
  },
  {
    leadId: 11238,
    name: "Siddharth Sharma",
    contact: "9853377576",
    age: 26,
    experience: "Experienced",
    position: "Web Developer",
    resume: "PDF",
    location: "Kolkata",
    company: "EFG Corp.",
    department: "Web Development",
    source: "LinkedIn",
    assignedTo: "Rajat Kumar",
    status: "Pending",
    nextRoundDate: "05-11-2024",
    action: "-",
  },
  {
    leadId: 11239,
    name: "Rohit Vyas",
    contact: "9253377576",
    age: 28,
    experience: "Experienced",
    position: "Frontend Developer",
    resume: "PDF",
    location: "Chennai",
    company: "IJK Corp.",
    department: "Frontend Development",
    source: "Facebook",
    assignedTo: "Sachin Kumar",
    status: "Pending",
    nextRoundDate: "08-11-2024",
    action: "-",
  },
  {
    leadId: 11240,
    name: "Amit Kumar",
    contact: "9853377576",
    age: 30,
    experience: "Experienced",
    position: "Backend Developer",
    resume: "PDF",
    location: "Delhi",
    company: "LMN Corp.",
    department: "Backend Development",
    source: "Instagram",
    assignedTo: "Rahul Singh",
    status: "Pending",
    nextRoundDate: "11-11-2024",
    action: "-",
  },
  {
    leadId: 11241,
    name: "Nitin Goyal",
    leadId: 11237,
    name: "Saurabh Shrivastava",
    contact: "9053377576",
    age: 22,
    experience: "Fresher",
    position: "UI/UX Designer",
    resume: "PDF",
    location: "Mumbai",
    company: "OPQ Corp.",
    department: "Designing",
    source: "Twitter",
    assignedTo: "Vikram Singh",
    status: "Pending",
    nextRoundDate: "14-11-2024",
    action: "-",
  },
  {
    leadId: 11242,
    name: "Rahul Singh",
    contact: "7453377576",
    age: 25,
    experience: "Experienced",
    position: "Frontend Developer",
    resume: "PDF",
    location: "Pune",
    company: "RST Corp.",
    department: "Frontend Development",
    source: "LinkedIn",
    assignedTo: "Rajat Kumar",
    status: "Pending",
    nextRoundDate: "17-11-2024",
    action: "-",
  },
  {
    leadId: 11243,
    name: "Rajesh Kumar",
    contact: "9853377576",
    age: 27,
    experience: "Experienced",
    position: "Backend Developer",
    resume: "PDF",
    location: "Hyderabad",
    company: "UVW Corp.",
    department: "Backend Development",
    source: "Facebook",
    assignedTo: "Sachin Kumar",
    status: "Pending",
    nextRoundDate: "20-11-2024",
    action: "-",
  },
  {
    leadId: 11244,
    name: "Suresh Kumar",
    contact: "9253377576",
    age: 29,
    experience: "Experienced",
    position: "Data Scientist",
    resume: "PDF",
    location: "Bangalore",
    company: "XYZ Corp.",
    department: "Data Science",
    source: "Instagram",
    assignedTo: "Rahul Singh",
    status: "Pending",
    nextRoundDate: "23-11-2024",
    action: "-",
  },
  {
    leadId: 11245,
    name: "Manish Kumar",
    contact: "9053377576",
    age: 24,
    experience: "Fresher",
    position: "Web Developer",
    resume: "PDF",
    location: "Kolkata",
    company: "STU Corp.",
    department: "Web Development",
    source: "Twitter",
    assignedTo: "Vikram Singh",
    status: "Pending",
    nextRoundDate: "26-11-2024",
    action: "-",
  },
  {
    leadId: 11246,
    name: "Sachin Kumar",
    contact: "9853377576",
    age: 26,
    experience: "Experienced",
    position: "Frontend Developer",
    resume: "PDF",
    location: "Chennai",
    company: "EFG Corp.",
    department: "Frontend Development",
    source: "LinkedIn",
    assignedTo: "Rajat Kumar",
    status: "Pending",
    nextRoundDate: "29-11-2024",
    action: "-",
    stage: "-",
  },
  {
    leadId: 11247,
    name: "Vikram Singh",
    contact: "9253377576",
    age: 28,
    experience: "Experienced",
    position: "Backend Developer",
    resume: "PDF",
    location: "Delhi",
    company: "IJK Corp.",
    department: "Backend Development",
    source: "Facebook",
    assignedTo: "Sachin Kumar",
    status: "Pending",
    nextRoundDate: "02-12-2024",
    action: "-",
    stage: "-",
  },
  {
    leadId: 11248,
    name: "Rajat Kumar",
    contact: "9053377576",
    age: 24,
    experience: "Fresher",
    position: "UI/UX Designer",
    resume: "PDF",
    location: "Mumbai",
    company: "LMN Corp.",
    department: "Designing",
    source: "Instagram",
    assignedTo: "Rahul Singh",
    status: "Pending",
    nextRoundDate: "05-12-2024",
    action: "-",
    stage: "-",
  },
];

const Testing = () => {
  return (
    <DashboardLayout>
      <div
        style={{
          width: "100%",
          margin: "0 auto",
          backgroundColor: "#f2f4fa",
          color: "#fff",
        }}
      >
        {/* Header Section */}
        <div
          style={{
            // border: "2px solid red",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
          }}
        >
          <div>
            <p
              style={{
                color: "#5E6462",
                fontSize: "24px",
                fontWeight: "500",
                fontFamily: "Lato",
              }}
            >
              Applications
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="text"
              placeholder="Search by name"
              style={{
                width: "100%",
                padding: "10px",
                color: "white",
                backgroundColor: "#fff",
                border: "1px solid #000000",
                borderRadius: "5px",
                outline: "none",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
            />
            <button
              style={{
                color: "#fff",
                backgroundColor: "#1E7A8A",
                border: "none",
                borderRadius: "5px",
                padding: "10px 20px",
                fontWeight: "600",
                fontFamily: "Open Sans",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Search
            </button>
          </div>
        </div>
        {/* Card Section Main Container */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            padding: "20px",
            backgroundColor: "#f5f7fa",
          }}
        >
          {cardsData.map((card, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px",
                backgroundColor: card.bgColor,
                color: card.textColor,
                borderRadius: "10px",
                width: "200px",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div>
                <img
                  src={card.icon}
                  alt={`${card.title} Icon`}
                  style={{ display: "block", marginBottom: "10px" }}
                />
                <div style={{ fontSize: "14px", fontWeight: "bold" }}>
                  {card.title}
                </div>
              </div>
              <div style={{ fontSize: "24px", fontWeight: "bold" }}>
                {card.value}
              </div>
            </div>
          ))}
        </div>
        {/* middle section */}
        <div
          style={{
            // border: "2px solid red",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
          }}
        >
          <div>
            <p
              style={{
                color: "#5E6462",
                fontSize: "24px",
                fontWeight: "500",
                fontFamily: "Lato",
              }}
            >
              Total Resume - 13
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{
                color: "#fff",
                backgroundColor: "#1E7A8A",
                border: "none",
                borderRadius: "5px",
                padding: "10px 20px",
                fontWeight: "600",
                fontFamily: "Open Sans",
                fontSize: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                style={{
                  width: "20px",
                  height: "20px",
                  filter: "invert(1)",
                  marginRight: "10px",
                }}
                src="https://cdn-icons-png.flaticon.com/512/107/107799.png"
                alt="Assign Icon"
              />
              Filter
            </button>
            <button
              style={{
                color: "#fff",
                backgroundColor: "#1E7A8A",
                border: "none",
                borderRadius: "5px",
                padding: "10px 20px",
                fontWeight: "600",
                fontFamily: "Open Sans",
                fontSize: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <img
                style={{
                  width: "20px",
                  height: "20px",
                  filter: "invert(1)",
                  marginRight: "8px",
                }}
                src="https://cdn-icons-png.flaticon.com/512/107/107799.png"
                alt="Assign Icon"
              />
              Assign
            </button>
          </div>
        </div>
        {/* Table Section */}
        <div
          style={{
            // border: "2px solid blue",
            padding: "2px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: "#329b9e",
                  color: "white",
                  textAlign: "left",
                }}
              >
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Lead Id
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Name
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Contact No.
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Age
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Experience
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Position
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Resume
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Location
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Status
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Company Name
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Department
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Source
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Assign To
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Stage
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Next Round Date
                </th>
                <th
                  style={{
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "white",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.leadId}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.name}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.contact}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>{row.age}</td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.experience}
                  </td>
                  <td
                    style={{ padding: "10px", color: "black", color: "black" }}
                  >
                    {row.position}
                  </td>
                  <td style={{ padding: "10px", textAlign: "center" }}>
                    <img
                      src="https://via.placeholder.com/20"
                      alt="PDF Icon"
                      style={{ cursor: "pointer" }}
                    />
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.location}
                  </td>
                  <td
                    style={{
                      padding: "10px",
                      color: "#ff9900",
                      fontWeight: "bold",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        width: "10px",
                        height: "10px",
                        backgroundColor: "#ff9900",
                        borderRadius: "50%",
                        marginRight: "5px",
                      }}
                    ></span>
                    {row.status}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.company}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.department}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.source}
                  </td>

                  <td style={{ padding: "10px", color: "black" }}>
                    {row.assignedTo}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.stage}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.nextRoundDate}
                  </td>
                  <td style={{ padding: "10px", color: "black" }}>
                    {row.action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Testing;
