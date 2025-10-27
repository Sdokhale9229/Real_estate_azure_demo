// utils/formatters.js
export const formatKYCData = (apiData) => {
  if (!apiData) return [];
  return apiData.map((item) => ({
    id: item.ApplicationID,
    leadId: item.LeadID,
    customerName: item.CustomerName || "Unknown Customer",
    email: item.Email || "No email",
    phone: item.Phone || "No phone",
    status: item.Status,
    priority: item.Priority,
    riskScore: parseInt(item.RiskScore) || 0,
    completionPercentage: parseInt(item.CompletionPercentage) || 0,
    assignedTo: item.AssignedToName || "Unassigned",
    assignedToId: item.AssignedToID,
    submittedAt: item.SubmittedAt,
    createdAt: item.CreatedAt,
    updatedAt: item.UpdatedAt,
    approvedAt: item.ApprovedAt,
    rejectedAt: item.RejectedAt,
    totalDocuments: parseInt(item.TotalDocuments) || 0,
    verifiedDocuments: parseInt(item.VerifiedDocuments) || 0,
    documentsWithIssues: parseInt(item.DocumentsWithIssues) || 0,
    totalComments: parseInt(item.TotalComments) || 0,
    latestComment: item.LatestComment,
    latestCommentDate: item.LatestCommentDate,
  }));
};
