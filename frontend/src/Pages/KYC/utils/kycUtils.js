// utils/kycUtils.js - KYC Utility Functions

// Get status information with colors and icons
export const getStatusInfo = (status) => {
  const statusMap = {
    Pending: {
      className: "status-pending",
      color: "#F59E0B",
      icon: "⏳",
      bg: "#FEF3C7",
      text: "#92400E",
    },
    "Under Review": {
      className: "status-under-review",
      color: "#3B82F6",
      icon: "🔍",
      bg: "#DBEAFE",
      text: "#1E40AF",
    },
    Approved: {
      className: "status-approved",
      color: "#10B981",
      icon: "✅",
      bg: "#D1FAE5",
      text: "#047857",
    },
    Rejected: {
      className: "status-rejected",
      color: "#EF4444",
      icon: "❌",
      bg: "#FEE2E2",
      text: "#DC2626",
    },
  };

  return (
    statusMap[status] || {
      className: "status-default",
      color: "#6B7280",
      icon: "ℹ️",
      bg: "#F3F4F6",
      text: "#4B5563",
    }
  );
};

// Get priority color
export const getPriorityColor = (priority) => {
  const priorityMap = {
    High: "#DC2626",
    Medium: "#D97706",
    Low: "#059669",
  };
  return priorityMap[priority] || "#6B7280";
};

// Get risk score color
export const getRiskColor = (riskScore) => {
  if (riskScore <= 1) return "#10B981";
  if (riskScore === 2) return "#F59E0B";
  return "#EF4444";
};

// Format date for display
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // If within last 7 days, show relative time
  if (diffDays <= 7) {
    if (diffDays === 1) return "Yesterday";
    if (diffDays === 0) return "Today";
    return `${diffDays} days ago`;
  }

  // Otherwise show formatted date
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format date for display (short version)
export const formatDateShort = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "2-digit",
  });
};

// Calculate processing time in hours
export const calculateProcessingTime = (submittedAt, completedAt) => {
  if (!completedAt) return null;

  const submitTime = new Date(submittedAt);
  const completeTime = new Date(completedAt);
  const diffMs = completeTime - submitTime;

  return Math.round(diffMs / (1000 * 60 * 60)); // Convert to hours
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number format
export const isValidPhone = (phone) => {
  const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
  return phoneRegex.test(phone);
};

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Calculate document completion percentage
export const calculateDocumentCompletion = (documents) => {
  const totalDocs = Object.keys(documents).length;
  if (totalDocs === 0) return 0;

  const verifiedDocs = Object.values(documents).filter(
    (doc) => doc.status === "Verified"
  ).length;

  return Math.round((verifiedDocs / totalDocs) * 100);
};

// Get document type icon
export const getDocumentTypeIcon = (docType) => {
  const iconMap = {
    "Aadhaar Card": "🆔",
    "PAN Card": "💳",
    "Income Proof": "💰",
    "Address Proof": "🏠",
    "Bank Statement": "🏦",
    Passport: "📘",
    "Driving License": "🚗",
    "Voter ID": "🗳️",
  };
  return iconMap[docType] || "📄";
};

// Get file size in readable format
export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Sort function for KYC data
export const sortKYCData = (data, sortKey, sortDirection = "asc") => {
  return [...data].sort((a, b) => {
    let aValue = a[sortKey];
    let bValue = b[sortKey];

    // Handle date sorting
    if (sortKey.includes("At") || sortKey === "submittedAt") {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    // Handle string sorting
    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) {
      return sortDirection === "asc" ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortDirection === "asc" ? 1 : -1;
    }
    return 0;
  });
};

// Filter KYC data based on criteria
export const filterKYCData = (data, filters) => {
  return data.filter((item) => {
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const searchFields = [
        item.customerName,
        item.email,
        item.phone,
        item.leadId,
      ];

      if (
        !searchFields.some((field) => field.toLowerCase().includes(searchTerm))
      ) {
        return false;
      }
    }

    // Status filter
    if (filters.status && filters.status !== "All") {
      if (item.status !== filters.status) return false;
    }

    // Priority filter
    if (filters.priority && filters.priority !== "All") {
      if (item.priority !== filters.priority) return false;
    }

    // Risk level filter
    if (filters.riskLevel && filters.riskLevel !== "All") {
      const riskMap = {
        Low: [0, 1],
        Medium: [2],
        High: [3, 4, 5],
      };

      if (
        riskMap[filters.riskLevel] &&
        !riskMap[filters.riskLevel].includes(item.riskScore)
      ) {
        return false;
      }
    }

    // Date range filter
    if (filters.dateRange?.start || filters.dateRange?.end) {
      const itemDate = new Date(item.submittedAt);

      if (filters.dateRange.start && itemDate < filters.dateRange.start) {
        return false;
      }

      if (filters.dateRange.end && itemDate > filters.dateRange.end) {
        return false;
      }
    }

    // Assigned to filter
    if (filters.assignedTo && filters.assignedTo !== "All") {
      if (item.assignedTo !== filters.assignedTo) return false;
    }

    return true;
  });
};

// Generate KYC summary statistics
export const generateKYCStats = (data) => {
  const stats = {
    total: data.length,
    pending: data.filter((item) => item.status === "Pending").length,
    underReview: data.filter((item) => item.status === "Under Review").length,
    approved: data.filter((item) => item.status === "Approved").length,
    rejected: data.filter((item) => item.status === "Rejected").length,
    highPriority: data.filter((item) => item.priority === "High").length,
    highRisk: data.filter((item) => item.riskScore >= 3).length,
  };

  // Calculate rates
  const processedItems = stats.approved + stats.rejected;
  stats.approvalRate =
    processedItems > 0
      ? Math.round((stats.approved / processedItems) * 100)
      : 0;

  // Calculate average processing time
  const approvedItems = data.filter(
    (item) => item.status === "Approved" && item.approvedAt
  );

  if (approvedItems.length > 0) {
    const totalProcessingTime = approvedItems.reduce((acc, item) => {
      return acc + calculateProcessingTime(item.submittedAt, item.approvedAt);
    }, 0);

    stats.avgProcessingTime = Math.round(
      totalProcessingTime / approvedItems.length
    );
  } else {
    stats.avgProcessingTime = 0;
  }

  return stats;
};

// Validate KYC data structure
export const validateKYCData = (kycData) => {
  const requiredFields = [
    "id",
    "leadId",
    "customerName",
    "email",
    "phone",
    "status",
    "submittedAt",
    "priority",
    "documents",
  ];

  const errors = [];

  requiredFields.forEach((field) => {
    if (!kycData[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  });

  if (kycData.email && !isValidEmail(kycData.email)) {
    errors.push("Invalid email format");
  }

  if (kycData.phone && !isValidPhone(kycData.phone)) {
    errors.push("Invalid phone format");
  }

  const validStatuses = ["Pending", "Under Review", "Approved", "Rejected"];
  if (kycData.status && !validStatuses.includes(kycData.status)) {
    errors.push("Invalid status");
  }

  const validPriorities = ["High", "Medium", "Low"];
  if (kycData.priority && !validPriorities.includes(kycData.priority)) {
    errors.push("Invalid priority");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Export data to CSV format
export const exportToCSV = (data, filename = "kyc-data.csv") => {
  const headers = [
    "Lead ID",
    "Customer Name",
    "Email",
    "Phone",
    "Status",
    "Priority",
    "Risk Score",
    "Submitted At",
    "Assigned To",
    "Documents Count",
    "Verified Documents",
  ];

  const csvData = data.map((item) => {
    const docCount = Object.keys(item.documents).length;
    const verifiedCount = Object.values(item.documents).filter(
      (doc) => doc.status === "Verified"
    ).length;

    return [
      item.leadId,
      item.customerName,
      item.email,
      item.phone,
      item.status,
      item.priority,
      item.riskScore,
      formatDate(item.submittedAt),
      item.assignedTo,
      docCount,
      verifiedCount,
    ];
  });

  const csvContent = [headers, ...csvData]
    .map((row) => row.map((field) => `"${field}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

// Deep clone object utility
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== "object") return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map((item) => deepClone(item));

  const clonedObj = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
};

// Check if two objects are equal (shallow comparison)
export const isEqual = (obj1, obj2) => {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (let key of keys1) {
    if (obj1[key] !== obj2[key]) return false;
  }

  return true;
};

// Debounce function for search inputs
export const debounce = (func, wait) => {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
