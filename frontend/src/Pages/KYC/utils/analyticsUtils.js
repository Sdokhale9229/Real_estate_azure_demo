// utils/analyticsUtils.js - Analytics Processing Functions

// Process KYC data for analytics charts
export const processKYCAnalytics = (data) => {
  if (!data || data.length === 0) {
    return {
      statusDistribution: [],
      priorityDistribution: [],
      riskDistribution: [],
      timelineData: [],
      documentStats: [],
      processingTimeData: [],
      trendsData: [],
      performanceMetrics: {},
    };
  }

  return {
    statusDistribution: generateStatusDistribution(data),
    priorityDistribution: generatePriorityDistribution(data),
    riskDistribution: generateRiskDistribution(data),
    timelineData: generateTimelineData(data),
    documentStats: generateDocumentStats(data),
    processingTimeData: generateProcessingTimeData(data),
    trendsData: generateTrendsData(data),
    performanceMetrics: calculatePerformanceMetrics(data),
  };
};

// Generate status distribution for pie charts
const generateStatusDistribution = (data) => {
  const statusCounts = data.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  const colors = {
    Pending: "#F59E0B",
    "Under Review": "#3B82F6",
    Approved: "#10B981",
    Rejected: "#EF4444",
  };

  return Object.entries(statusCounts).map(([status, count]) => ({
    name: status,
    value: count,
    color: colors[status] || "#6B7280",
    percentage: Math.round((count / data.length) * 100),
  }));
};

// Generate priority distribution
const generatePriorityDistribution = (data) => {
  const priorityCounts = data.reduce((acc, item) => {
    acc[item.priority] = (acc[item.priority] || 0) + 1;
    return acc;
  }, {});

  const colors = {
    High: "#DC2626",
    Medium: "#D97706",
    Low: "#059669",
  };

  return Object.entries(priorityCounts).map(([priority, count]) => ({
    name: priority,
    value: count,
    color: colors[priority] || "#6B7280",
    percentage: Math.round((count / data.length) * 100),
  }));
};

// Generate risk distribution
const generateRiskDistribution = (data) => {
  const riskCategories = {
    "Low Risk (0-1)": data.filter((item) => item.riskScore <= 1).length,
    "Medium Risk (2)": data.filter((item) => item.riskScore === 2).length,
    "High Risk (3+)": data.filter((item) => item.riskScore >= 3).length,
  };

  const colors = {
    "Low Risk (0-1)": "#10B981",
    "Medium Risk (2)": "#F59E0B",
    "High Risk (3+)": "#EF4444",
  };

  return Object.entries(riskCategories).map(([category, count]) => ({
    name: category,
    value: count,
    color: colors[category],
    percentage: Math.round((count / data.length) * 100),
  }));
};

// Generate timeline data for line/area charts
const generateTimelineData = (data, days = 30) => {
  const timelineData = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    const dayData = data.filter((item) => {
      const itemDate = new Date(item.submittedAt).toISOString().split("T")[0];
      return itemDate === dateStr;
    });

    timelineData.push({
      date: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      fullDate: dateStr,
      submitted: dayData.length,
      approved: dayData.filter((item) => {
        const approvedDate = item.approvedAt
          ? new Date(item.approvedAt).toISOString().split("T")[0]
          : null;
        return approvedDate === dateStr;
      }).length,
      rejected: dayData.filter((item) => {
        const rejectedDate = item.rejectedAt
          ? new Date(item.rejectedAt).toISOString().split("T")[0]
          : null;
        return rejectedDate === dateStr;
      }).length,
      pending: dayData.filter((item) => item.status === "Pending").length,
      underReview: dayData.filter((item) => item.status === "Under Review")
        .length,
    });
  }

  return timelineData;
};

// Generate document statistics
const generateDocumentStats = (data) => {
  const documentTypes = [
    "Aadhaar Card",
    "PAN Card",
    "Income Proof",
    "Address Proof",
    "Bank Statement",
  ];

  return documentTypes.map((docType) => {
    const totalDocs = data.filter((item) => item.documents[docType]).length;
    const verifiedDocs = data.filter(
      (item) =>
        item.documents[docType] && item.documents[docType].status === "Verified"
    ).length;
    const issuesDocs = data.filter(
      (item) =>
        item.documents[docType] &&
        (item.documents[docType].status === "Issues Found" ||
          item.documents[docType].status === "Not Readable")
    ).length;
    const uploadedDocs = data.filter(
      (item) =>
        item.documents[docType] && item.documents[docType].status === "Uploaded"
    ).length;

    return {
      name: docType.replace(" Card", "").replace(" Proof", ""),
      fullName: docType,
      total: totalDocs,
      verified: verifiedDocs,
      issues: issuesDocs,
      uploaded: uploadedDocs,
      verificationRate:
        totalDocs > 0 ? Math.round((verifiedDocs / totalDocs) * 100) : 0,
      issueRate: totalDocs > 0 ? Math.round((issuesDocs / totalDocs) * 100) : 0,
    };
  });
};

// Generate processing time data
const generateProcessingTimeData = (data) => {
  return data
    .filter((item) => item.status === "Approved" && item.approvedAt)
    .map((item) => {
      const submitTime = new Date(item.submittedAt);
      const approveTime = new Date(item.approvedAt);
      const processingHours = Math.round(
        (approveTime - submitTime) / (1000 * 60 * 60)
      );

      return {
        leadId: item.leadId,
        customerName: item.customerName,
        priority: item.priority,
        riskScore: item.riskScore,
        processingTime: processingHours,
        submittedAt: item.submittedAt,
        approvedAt: item.approvedAt,
        assignedTo: item.assignedTo,
      };
    })
    .sort((a, b) => a.processingTime - b.processingTime);
};

// Generate trends data for comparison charts
const generateTrendsData = (data) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Current month data
  const currentMonthData = data.filter((item) => {
    const itemDate = new Date(item.submittedAt);
    return (
      itemDate.getMonth() === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });

  // Previous month data
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  const previousMonthData = data.filter((item) => {
    const itemDate = new Date(item.submittedAt);
    return (
      itemDate.getMonth() === prevMonth && itemDate.getFullYear() === prevYear
    );
  });

  const calculateMonthStats = (monthData) => ({
    total: monthData.length,
    approved: monthData.filter((item) => item.status === "Approved").length,
    rejected: monthData.filter((item) => item.status === "Rejected").length,
    pending: monthData.filter((item) => item.status === "Pending").length,
    highPriority: monthData.filter((item) => item.priority === "High").length,
    averageRisk:
      monthData.length > 0
        ? Math.round(
            (monthData.reduce((sum, item) => sum + item.riskScore, 0) /
              monthData.length) *
              10
          ) / 10
        : 0,
  });

  const currentStats = calculateMonthStats(currentMonthData);
  const previousStats = calculateMonthStats(previousMonthData);

  // Calculate percentage changes
  const calculateChange = (current, previous) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - previous) / previous) * 100);
  };

  return {
    current: currentStats,
    previous: previousStats,
    changes: {
      total: calculateChange(currentStats.total, previousStats.total),
      approved: calculateChange(currentStats.approved, previousStats.approved),
      rejected: calculateChange(currentStats.rejected, previousStats.rejected),
      pending: calculateChange(currentStats.pending, previousStats.pending),
      highPriority: calculateChange(
        currentStats.highPriority,
        previousStats.highPriority
      ),
    },
  };
};

// Calculate performance metrics
const calculatePerformanceMetrics = (data) => {
  const approvedItems = data.filter((item) => item.status === "Approved");
  const rejectedItems = data.filter((item) => item.status === "Rejected");
  const processedItems = approvedItems.length + rejectedItems.length;

  // Approval rate
  const approvalRate =
    processedItems > 0
      ? Math.round((approvedItems.length / processedItems) * 100)
      : 0;

  // Average processing time for approved items
  const avgProcessingTime =
    approvedItems.length > 0
      ? Math.round(
          approvedItems.reduce((sum, item) => {
            if (!item.approvedAt) return sum;
            const processingTime =
              (new Date(item.approvedAt) - new Date(item.submittedAt)) /
              (1000 * 60 * 60);
            return sum + processingTime;
          }, 0) / approvedItems.length
        )
      : 0;

  // Document verification rate
  const totalDocuments = data.reduce(
    (sum, item) => sum + Object.keys(item.documents).length,
    0
  );
  const verifiedDocuments = data.reduce((sum, item) => {
    return (
      sum +
      Object.values(item.documents).filter((doc) => doc.status === "Verified")
        .length
    );
  }, 0);
  const documentVerificationRate =
    totalDocuments > 0
      ? Math.round((verifiedDocuments / totalDocuments) * 100)
      : 0;

  // Risk distribution
  const lowRisk = data.filter((item) => item.riskScore <= 1).length;
  const mediumRisk = data.filter((item) => item.riskScore === 2).length;
  const highRisk = data.filter((item) => item.riskScore >= 3).length;

  // Priority distribution
  const highPriorityItems = data.filter(
    (item) => item.priority === "High"
  ).length;
  const mediumPriorityItems = data.filter(
    (item) => item.priority === "Medium"
  ).length;
  const lowPriorityItems = data.filter(
    (item) => item.priority === "Low"
  ).length;

  // Pending items aging
  const pendingItems = data.filter((item) => item.status === "Pending");
  const pendingAging =
    pendingItems.length > 0
      ? Math.round(
          pendingItems.reduce((sum, item) => {
            const daysSinceSubmission = Math.floor(
              (new Date() - new Date(item.submittedAt)) / (1000 * 60 * 60 * 24)
            );
            return sum + daysSinceSubmission;
          }, 0) / pendingItems.length
        )
      : 0;

  return {
    approvalRate,
    avgProcessingTime,
    documentVerificationRate,
    totalSubmissions: data.length,
    processedSubmissions: processedItems,
    pendingSubmissions: data.filter((item) => item.status === "Pending").length,
    underReviewSubmissions: data.filter(
      (item) => item.status === "Under Review"
    ).length,
    riskDistribution: {
      low: Math.round((lowRisk / data.length) * 100),
      medium: Math.round((mediumRisk / data.length) * 100),
      high: Math.round((highRisk / data.length) * 100),
    },
    priorityDistribution: {
      high: Math.round((highPriorityItems / data.length) * 100),
      medium: Math.round((mediumPriorityItems / data.length) * 100),
      low: Math.round((lowPriorityItems / data.length) * 100),
    },
    pendingAging,
    averageRiskScore:
      data.length > 0
        ? Math.round(
            (data.reduce((sum, item) => sum + item.riskScore, 0) /
              data.length) *
              10
          ) / 10
        : 0,
  };
};

// Generate weekly comparison data
export const generateWeeklyComparison = (data) => {
  const weeks = [];
  const today = new Date();

  for (let i = 4; i >= 0; i--) {
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - i * 7 - today.getDay());
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    const weekData = data.filter((item) => {
      const itemDate = new Date(item.submittedAt);
      return itemDate >= weekStart && itemDate <= weekEnd;
    });

    weeks.push({
      week: `Week ${i === 0 ? "Current" : i === 1 ? "Last" : `${i} ago`}`,
      weekStart: weekStart.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      weekEnd: weekEnd.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      submitted: weekData.length,
      approved: weekData.filter((item) => {
        if (!item.approvedAt) return false;
        const approvedDate = new Date(item.approvedAt);
        return approvedDate >= weekStart && approvedDate <= weekEnd;
      }).length,
      rejected: weekData.filter((item) => {
        if (!item.rejectedAt) return false;
        const rejectedDate = new Date(item.rejectedAt);
        return rejectedDate >= weekStart && rejectedDate <= weekEnd;
      }).length,
    });
  }

  return weeks.reverse();
};

// Generate hourly activity data
export const generateHourlyActivity = (data) => {
  const hourlyData = Array.from({ length: 24 }, (_, hour) => ({
    hour: `${hour.toString().padStart(2, "0")}:00`,
    hourNumber: hour,
    submissions: 0,
    approvals: 0,
    rejections: 0,
  }));

  data.forEach((item) => {
    const submitHour = new Date(item.submittedAt).getHours();
    hourlyData[submitHour].submissions++;

    if (item.approvedAt) {
      const approveHour = new Date(item.approvedAt).getHours();
      hourlyData[approveHour].approvals++;
    }

    if (item.rejectedAt) {
      const rejectHour = new Date(item.rejectedAt).getHours();
      hourlyData[rejectHour].rejections++;
    }
  });

  return hourlyData;
};

// Calculate conversion funnel
export const calculateConversionFunnel = (data) => {
  const total = data.length;
  const underReview = data.filter(
    (item) =>
      item.status === "Under Review" ||
      item.status === "Approved" ||
      item.status === "Rejected"
  ).length;
  const processed = data.filter(
    (item) => item.status === "Approved" || item.status === "Rejected"
  ).length;
  const approved = data.filter((item) => item.status === "Approved").length;

  return [
    {
      stage: "Submitted",
      count: total,
      percentage: 100,
      color: "#3B82F6",
    },
    {
      stage: "Under Review",
      count: underReview,
      percentage: total > 0 ? Math.round((underReview / total) * 100) : 0,
      color: "#F59E0B",
    },
    {
      stage: "Processed",
      count: processed,
      percentage: total > 0 ? Math.round((processed / total) * 100) : 0,
      color: "#8B5CF6",
    },
    {
      stage: "Approved",
      count: approved,
      percentage: total > 0 ? Math.round((approved / total) * 100) : 0,
      color: "#10B981",
    },
  ];
};

// Generate assignee performance data
export const generateAssigneePerformance = (data) => {
  const assigneeStats = {};

  data.forEach((item) => {
    if (!assigneeStats[item.assignedTo]) {
      assigneeStats[item.assignedTo] = {
        name: item.assignedTo,
        total: 0,
        approved: 0,
        rejected: 0,
        pending: 0,
        underReview: 0,
        totalProcessingTime: 0,
        processedCount: 0,
      };
    }

    const stats = assigneeStats[item.assignedTo];
    stats.total++;

    if (item.status === "Approved") {
      stats.approved++;
      if (item.approvedAt) {
        const processingTime =
          (new Date(item.approvedAt) - new Date(item.submittedAt)) /
          (1000 * 60 * 60);
        stats.totalProcessingTime += processingTime;
        stats.processedCount++;
      }
    } else if (item.status === "Rejected") {
      stats.rejected++;
      if (item.rejectedAt) {
        const processingTime =
          (new Date(item.rejectedAt) - new Date(item.submittedAt)) /
          (1000 * 60 * 60);
        stats.totalProcessingTime += processingTime;
        stats.processedCount++;
      }
    } else if (item.status === "Pending") {
      stats.pending++;
    } else if (item.status === "Under Review") {
      stats.underReview++;
    }
  });

  return Object.values(assigneeStats).map((stats) => ({
    ...stats,
    approvalRate:
      stats.approved + stats.rejected > 0
        ? Math.round((stats.approved / (stats.approved + stats.rejected)) * 100)
        : 0,
    avgProcessingTime:
      stats.processedCount > 0
        ? Math.round(stats.totalProcessingTime / stats.processedCount)
        : 0,
    productivity: Math.round(
      ((stats.approved + stats.rejected) / stats.total) * 100
    ),
  }));
};
