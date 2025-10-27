// src/utils/notificationUtils.js
import { parse, isBefore, addMinutes } from "date-fns";

/**
 * Parses a date string in 'yyyy-MM-dd HH:mm:ss' format to a Date object.
 * @param {string} dateString
 * @returns {Date}
 */
export const parseDateString = (dateString) => {
  return parse(dateString, "yyyy-MM-dd HH:mm:ss", new Date());
};

/**
 * Checks if a date is within the next specified minutes.
 * @param {Date} targetDate
 * @param {number} minutes
 * @returns {boolean}
 */
export const isWithinNextMinutes = (targetDate, minutes) => {
  const now = new Date();
  const future = addMinutes(now, minutes);
  return isBefore(now, targetDate) && isBefore(targetDate, future);
};

/**
 * Retrieves shown notifications from localStorage.
 * @returns {Array<string>}
 */
export const getShownNotifications = () => {
  const data = localStorage.getItem("shownNotifications");
  return data ? JSON.parse(data) : [];
};

/**
 * Saves shown notifications to localStorage.
 * @param {Array<string>} shownIds
 */
export const saveShownNotifications = (shownIds) => {
  localStorage.setItem("shownNotifications", JSON.stringify(shownIds));
};

export const getSeenNotifications = () => {
  const seen = localStorage.getItem("seenNotifications");
  return seen ? JSON.parse(seen) : [];
};

export const saveSeenNotifications = (seenNotifications) => {
  localStorage.setItem("seenNotifications", JSON.stringify(seenNotifications));
};

// Sample notification objects for testing the Notifications component
const sampleNotifications = [
  {
    id: 1001,
    action: "Client follow-up required",
    lead_id: "LEAD-2025-04-001",
    remarks: "Client requested additional information about pricing plans",
    next_update_time: "2025-04-09T14:30:00",
    severity: "info",
  },
  {
    id: 1002,
    action: "Contract pending signature",
    lead_id: "LEAD-2025-03-045",
    remarks: "Contract sent 2 days ago - follows up needed",
    next_update_time: "2025-04-09T15:15:00",
    severity: "warning",
  },
  {
    id: 1003,
    action: "Deal closed successfully!",
    lead_id: "LEAD-2025-04-012",
    remarks: "Client signed the annual subscription package",
    next_update_time: "2025-04-09T16:00:00",
    severity: "success",
  },
  {
    id: 1004,
    action: "Missed follow-up call",
    lead_id: "LEAD-2025-03-078",
    remarks: "Client called twice - urgent callback required",
    next_update_time: "2025-04-09T11:45:00",
    severity: "error",
  },
  {
    id: 1005,
    action: "Demo session scheduled",
    lead_id: "LEAD-2025-04-023",
    remarks: "Prepare product demo for enterprise client",
    next_update_time: "2025-04-09T17:30:00",
    severity: "info",
  },
  {
    id: 1006,
    action: "Payment verification needed",
    lead_id: "LEAD-2025-03-099",
    remarks: "Client reported payment issues - check with accounting",
    next_update_time: "2025-04-09T13:20:00",
    severity: "warning",
  },
];

// To use with the component, you would typically receive this data from the API
// The sample structure matches what your component expects from the API response
const mockApiResponse = {
  status: true,
  data: {
    historyList: sampleNotifications,
  },
};

// Mock utility functions required by the component
// These functions handle notification tracking in localStorage
const notificationUtils = {
  parseDateString: (dateString) => {
    return new Date(dateString);
  },

  isWithinNextMinutes: (date, minutes) => {
    const now = new Date();
    const futureTime = new Date(now.getTime() + minutes * 60000);
    return date > now && date <= futureTime;
  },

  getShownNotifications: () => {
    try {
      const stored = localStorage.getItem("shownNotifications");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Error retrieving shown notifications:", e);
      return [];
    }
  },

  saveShownNotifications: (notifications) => {
    try {
      localStorage.setItem("shownNotifications", JSON.stringify(notifications));
    } catch (e) {
      console.error("Error saving shown notifications:", e);
    }
  },

  getSeenNotifications: () => {
    try {
      const stored = localStorage.getItem("seenNotifications");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Error retrieving seen notifications:", e);
      return [];
    }
  },

  saveSeenNotifications: (notifications) => {
    try {
      localStorage.setItem("seenNotifications", JSON.stringify(notifications));
    } catch (e) {
      console.error("Error saving seen notifications:", e);
    }
  },
};

// Usage example:
// 1. Import this mock data and utils in your test environment
// 2. Mock axios to return mockApiResponse when API.getNotification is called
// 3. Mock the utility functions using Jest or similar testing framework
