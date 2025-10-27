// deserializeDates.js
import dayjs from "dayjs";

/**
 * Utility function to convert date strings to Day.js objects.
 * It handles both the main data object and nested entities like coPurchasers and entries.
 *
 * @param {Object} data - The data object containing date fields.
 * @returns {Object} - The data object with date fields as Day.js objects or null.
 */
const deserializeDates = (data) => {
  const dateFields = [
    "birthDate",
    "anniversaryDate",
    "bookingDate",
    "registrationDate",
    "applicationDate",
    "handoverDate",
    "orderDate", // Add other date fields as necessary
  ];

  // Deserialize date fields in the main data object
  dateFields.forEach((field) => {
    if (data[field] && typeof data[field] === "string") {
      const parsedDate = dayjs(data[field]);
      if (parsedDate.isValid()) {
        data[field] = parsedDate;
      } else {
        console.warn(
          `Invalid date format for field "${field}": ${data[field]}. Setting to null.`
        );
        data[field] = null;
      }
    } else if (data[field] === undefined) {
      console.warn(`Field "${field}" is undefined. Setting to null.`);
      data[field] = null;
    }
  });

  // Deserialize date fields in nested entities: coPurchasers
  if (data.coPurchasers && Array.isArray(data.coPurchasers)) {
    data.coPurchasers = data.coPurchasers.map((cp, index) => {
      dateFields.forEach((field) => {
        if (cp[field] && typeof cp[field] === "string") {
          const parsedDate = dayjs(cp[field]);
          if (parsedDate.isValid()) {
            cp[field] = parsedDate;
          } else {
            console.warn(
              `Invalid date format for Co-Purchaser ${
                index + 1
              } field "${field}": ${cp[field]}. Setting to null.`
            );
            cp[field] = null;
          }
        } else if (cp[field] === undefined) {
          console.warn(
            `Co-Purchaser ${
              index + 1
            } field "${field}" is undefined. Setting to null.`
          );
          cp[field] = null;
        }
      });
      return cp;
    });
  }

  // Deserialize date fields in nested entities: entries
  if (data.entries && Array.isArray(data.entries)) {
    data.entries = data.entries.map((entry, index) => {
      dateFields.forEach((field) => {
        if (entry[field] && typeof entry[field] === "string") {
          const parsedDate = dayjs(entry[field]);
          if (parsedDate.isValid()) {
            entry[field] = parsedDate;
          } else {
            console.warn(
              `Invalid date format for Entry ${index + 1} field "${field}": ${
                entry[field]
              }. Setting to null.`
            );
            entry[field] = null;
          }
        } else if (entry[field] === undefined) {
          console.warn(
            `Entry ${index + 1} field "${field}" is undefined. Setting to null.`
          );
          entry[field] = null;
        }
      });
      return entry;
    });
  }

  // Handle other nested date fields if necessary

  return data;
};

export default deserializeDates;
