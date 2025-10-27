export const formatDateString = (dateString) => {
  const date = new Date(dateString);

  const options = {
    weekday: "long", // Full weekday name (e.g. Monday)
    day: "numeric", // Day of the month (e.g. 23)
    month: "long", // Full month name (e.g. January)
    year: "numeric", // Full year (e.g. 2024)
  };

  return date.toLocaleDateString("en-GB", options); // Return date in the format "23 January 2024"
};

// Function to extract and format time
export const formatTime = (dateString) => {
  const date = new Date(dateString);

  const options = {
    hour: "2-digit", // 2-digit hour (e.g. 04)
    minute: "2-digit", // 2-digit minute (e.g. 12)
    hour12: true, // 12-hour format (AM/PM)
  };

  return date.toLocaleTimeString("en-GB", options); // Return time in the format "04:12 PM"
};
