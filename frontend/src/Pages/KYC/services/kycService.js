// services/kycService.js - Service Layer and Mock Data

import { generateId, validateKYCData } from "../utils/kycUtils";

// Mock KYC Data
export const mockKYCData = [
  {
    id: 1,
    leadId: "LD001",
    customerName: "John Doe",
    email: "john.doe@example.com",
    phone: "+91-9876543210",
    status: "Pending",
    submittedAt: "2024-12-15T10:30:00",
    assignedTo: "Admin User",
    priority: "High",
    riskScore: 2,
    documents: {
      "Aadhaar Card": {
        name: "aadhaar_john.pdf",
        size: "2.5 MB",
        status: "Uploaded",
        uploadedAt: "2024-12-15T10:00:00",
      },
      "PAN Card": {
        name: "pan_john.pdf",
        size: "1.2 MB",
        status: "Uploaded",
        uploadedAt: "2024-12-15T10:05:00",
      },
      "Income Proof": {
        name: "salary_john.pdf",
        size: "3.1 MB",
        status: "Uploaded",
        uploadedAt: "2024-12-15T10:10:00",
      },
      "Address Proof": {
        name: "address_john.pdf",
        size: "1.8 MB",
        status: "Uploaded",
        uploadedAt: "2024-12-15T10:15:00",
      },
      "Bank Statement": {
        name: "bank_john.pdf",
        size: "4.2 MB",
        status: "Uploaded",
        uploadedAt: "2024-12-15T10:20:00",
      },
    },
    comments: [
      {
        id: 1,
        user: "Admin",
        message: "Documents look good, processing verification",
        timestamp: "2024-12-15T11:00:00",
      },
    ],
  },
  {
    id: 2,
    leadId: "LD002",
    customerName: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+91-9876543211",
    status: "Under Review",
    submittedAt: "2024-12-14T14:20:00",
    assignedTo: "Admin User",
    priority: "Medium",
    riskScore: 1,
    documents: {
      "Aadhaar Card": {
        name: "aadhaar_jane.pdf",
        size: "2.1 MB",
        status: "Verified",
        uploadedAt: "2024-12-14T14:00:00",
      },
      "PAN Card": {
        name: "pan_jane.pdf",
        size: "1.5 MB",
        status: "Verified",
        uploadedAt: "2024-12-14T14:05:00",
      },
      "Income Proof": {
        name: "income_jane.pdf",
        size: "2.8 MB",
        status: "Issues Found",
        uploadedAt: "2024-12-14T14:10:00",
      },
      "Address Proof": {
        name: "utility_jane.pdf",
        size: "1.9 MB",
        status: "Verified",
        uploadedAt: "2024-12-14T14:15:00",
      },
    },
    comments: [
      {
        id: 1,
        user: "Admin",
        message: "Income proof needs clarification",
        timestamp: "2024-12-14T15:00:00",
      },
      {
        id: 2,
        user: "Customer",
        message: "Updated income proof uploaded",
        timestamp: "2024-12-14T16:30:00",
      },
    ],
  },
  {
    id: 3,
    leadId: "LD003",
    customerName: "Mike Johnson",
    email: "mike.johnson@example.com",
    phone: "+91-9876543212",
    status: "Approved",
    submittedAt: "2024-12-13T09:15:00",
    approvedAt: "2024-12-13T18:45:00",
    assignedTo: "Admin User",
    priority: "Low",
    riskScore: 0,
    documents: {
      "Aadhaar Card": {
        name: "aadhaar_mike.pdf",
        size: "2.3 MB",
        status: "Verified",
        uploadedAt: "2024-12-13T09:00:00",
      },
      "PAN Card": {
        name: "pan_mike.pdf",
        size: "1.4 MB",
        status: "Verified",
        uploadedAt: "2024-12-13T09:05:00",
      },
      "Income Proof": {
        name: "salary_mike.pdf",
        size: "3.0 MB",
        status: "Verified",
        uploadedAt: "2024-12-13T09:10:00",
      },
      "Address Proof": {
        name: "lease_mike.pdf",
        size: "2.1 MB",
        status: "Verified",
        uploadedAt: "2024-12-13T09:15:00",
      },
    },
    comments: [
      {
        id: 1,
        user: "Admin",
        message: "All documents verified successfully",
        timestamp: "2024-12-13T18:45:00",
      },
    ],
  },
  {
    id: 4,
    leadId: "LD004",
    customerName: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    phone: "+91-9876543213",
    status: "Rejected",
    submittedAt: "2024-12-12T11:30:00",
    rejectedAt: "2024-12-12T16:20:00",
    assignedTo: "Admin User",
    priority: "Medium",
    riskScore: 3,
    documents: {
      "Aadhaar Card": {
        name: "aadhaar_sarah.pdf",
        size: "2.0 MB",
        status: "Issues Found",
        uploadedAt: "2024-12-12T11:00:00",
      },
      "PAN Card": {
        name: "pan_sarah.pdf",
        size: "1.1 MB",
        status: "Issues Found",
        uploadedAt: "2024-12-12T11:05:00",
      },
      "Income Proof": {
        name: "income_sarah.pdf",
        size: "2.5 MB",
        status: "Not Readable",
        uploadedAt: "2024-12-12T11:10:00",
      },
    },
    comments: [
      {
        id: 1,
        user: "Admin",
        message: "Documents are not clear, please resubmit with better quality",
        timestamp: "2024-12-12T16:20:00",
      },
    ],
  },
  {
    id: 5,
    leadId: "LD005",
    customerName: "David Brown",
    email: "david.brown@example.com",
    phone: "+91-9876543214",
    status: "Approved",
    submittedAt: "2024-12-11T08:30:00",
    approvedAt: "2024-12-11T17:15:00",
    assignedTo: "Admin User",
    priority: "High",
    riskScore: 1,
    documents: {
      "Aadhaar Card": {
        name: "aadhaar_david.pdf",
        size: "2.4 MB",
        status: "Verified",
        uploadedAt: "2024-12-11T08:00:00",
      },
      "PAN Card": {
        name: "pan_david.pdf",
        size: "1.3 MB",
        status: "Verified",
        uploadedAt: "2024-12-11T08:05:00",
      },
      "Income Proof": {
        name: "business_david.pdf",
        size: "4.1 MB",
        status: "Verified",
        uploadedAt: "2024-12-11T08:10:00",
      },
      "Address Proof": {
        name: "rent_david.pdf",
        size: "2.2 MB",
        status: "Verified",
        uploadedAt: "2024-12-11T08:15:00",
      },
    },
    comments: [
      {
        id: 1,
        user: "Admin",
        message: "Business documents verified successfully",
        timestamp: "2024-12-11T17:15:00",
      },
    ],
  },
  {
    id: 6,
    leadId: "LD006",
    customerName: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+91-9876543215",
    status: "Under Review",
    submittedAt: "2024-12-10T16:45:00",
    assignedTo: "Reviewer 2",
    priority: "Low",
    riskScore: 2,
    documents: {
      "Aadhaar Card": {
        name: "aadhaar_emily.pdf",
        size: "2.6 MB",
        status: "Verified",
        uploadedAt: "2024-12-10T16:00:00",
      },
      "PAN Card": {
        name: "pan_emily.pdf",
        size: "1.3 MB",
        status: "Under Review",
        uploadedAt: "2024-12-10T16:05:00",
      },
      "Income Proof": {
        name: "salary_emily.pdf",
        size: "3.2 MB",
        status: "Under Review",
        uploadedAt: "2024-12-10T16:10:00",
      },
      "Address Proof": {
        name: "utility_emily.pdf",
        size: "1.7 MB",
        status: "Verified",
        uploadedAt: "2024-12-10T16:15:00",
      },
    },
    comments: [
      {
        id: 1,
        user: "Reviewer 2",
        message: "Reviewing PAN and income documents",
        timestamp: "2024-12-10T17:00:00",
      },
    ],
  },
];

// API Service Class
export class KYCService {
  constructor() {
    this.baseURL = "/api";
    this.timeout = 10000; // 10 seconds
  }

  // Simulate API delay for demo purposes
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Get all KYC records
  async getAllKYC() {
    try {
      await this.delay(500); // Simulate network delay
      // In real app: const response = await fetch(`${this.baseURL}/kyc`);
      return {
        success: true,
        data: mockKYCData,
        message: "KYC records retrieved successfully",
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        message: "Failed to fetch KYC records",
        error: error.message,
      };
    }
  }

  // Get KYC by ID
  async getKYCById(id) {
    try {
      await this.delay(300);
      const kyc = mockKYCData.find((item) => item.id === id);

      if (!kyc) {
        return {
          success: false,
          data: null,
          message: "KYC record not found",
        };
      }

      return {
        success: true,
        data: kyc,
        message: "KYC record retrieved successfully",
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: "Failed to fetch KYC record",
        error: error.message,
      };
    }
  }

  // Create new KYC record
  async createKYC(kycData) {
    try {
      await this.delay(800);

      // Validate data
      const validation = validateKYCData(kycData);
      if (!validation.isValid) {
        return {
          success: false,
          data: null,
          message: "Validation failed",
          errors: validation.errors,
        };
      }

      const newKYC = {
        ...kycData,
        id: generateId(),
        submittedAt: new Date().toISOString(),
        comments: [],
      };

      // In real app: const response = await fetch(`${this.baseURL}/kyc`, { method: 'POST', body: JSON.stringify(newKYC) });
      mockKYCData.push(newKYC);

      return {
        success: true,
        data: newKYC,
        message: "KYC record created successfully",
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: "Failed to create KYC record",
        error: error.message,
      };
    }
  }

  // Update KYC status
  async updateKYCStatus(id, status, comment, userId = "Admin") {
    try {
      await this.delay(600);

      const kycIndex = mockKYCData.findIndex((item) => item.id === id);
      if (kycIndex === -1) {
        return {
          success: false,
          message: "KYC record not found",
        };
      }

      const timestamp = new Date().toISOString();
      const kyc = mockKYCData[kycIndex];

      // Update status and timestamp
      kyc.status = status;
      if (status === "Approved") {
        kyc.approvedAt = timestamp;
      } else if (status === "Rejected") {
        kyc.rejectedAt = timestamp;
      }

      // Add comment
      if (comment) {
        kyc.comments.push({
          id: generateId(),
          user: userId,
          message: comment,
          timestamp,
        });
      }

      mockKYCData[kycIndex] = kyc;

      return {
        success: true,
        data: kyc,
        message: `KYC ${status.toLowerCase()} successfully`,
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to update KYC status",
        error: error.message,
      };
    }
  }

  // Add comment to KYC
  async addComment(id, comment, userId = "Admin") {
    try {
      await this.delay(400);

      const kycIndex = mockKYCData.findIndex((item) => item.id === id);
      if (kycIndex === -1) {
        return {
          success: false,
          message: "KYC record not found",
        };
      }

      const newComment = {
        id: generateId(),
        user: userId,
        message: comment,
        timestamp: new Date().toISOString(),
      };

      mockKYCData[kycIndex].comments.push(newComment);

      return {
        success: true,
        data: newComment,
        message: "Comment added successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to add comment",
        error: error.message,
      };
    }
  }

  // Update document status
  async updateDocumentStatus(id, documentType, status) {
    try {
      await this.delay(500);

      const kycIndex = mockKYCData.findIndex((item) => item.id === id);
      if (kycIndex === -1) {
        return {
          success: false,
          message: "KYC record not found",
        };
      }

      const kyc = mockKYCData[kycIndex];
      if (!kyc.documents[documentType]) {
        return {
          success: false,
          message: "Document not found",
        };
      }

      kyc.documents[documentType].status = status;
      mockKYCData[kycIndex] = kyc;

      return {
        success: true,
        data: kyc,
        message: "Document status updated successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to update document status",
        error: error.message,
      };
    }
  }

  // Bulk update KYC records
  async bulkUpdateKYC(ids, action, comment, userId = "Admin") {
    try {
      await this.delay(1000);

      const updatedRecords = [];
      const failedRecords = [];

      for (const id of ids) {
        const result = await this.updateKYCStatus(id, action, comment, userId);
        if (result.success) {
          updatedRecords.push(result.data);
        } else {
          failedRecords.push({ id, error: result.message });
        }
      }

      return {
        success: failedRecords.length === 0,
        data: {
          updated: updatedRecords,
          failed: failedRecords,
        },
        message: `Bulk ${action.toLowerCase()} completed. ${
          updatedRecords.length
        } successful, ${failedRecords.length} failed.`,
      };
    } catch (error) {
      return {
        success: false,
        message: "Bulk update failed",
        error: error.message,
      };
    }
  }

  // Delete KYC record
  async deleteKYC(id) {
    try {
      await this.delay(400);

      const kycIndex = mockKYCData.findIndex((item) => item.id === id);
      if (kycIndex === -1) {
        return {
          success: false,
          message: "KYC record not found",
        };
      }

      const deletedKYC = mockKYCData.splice(kycIndex, 1)[0];

      return {
        success: true,
        data: deletedKYC,
        message: "KYC record deleted successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: "Failed to delete KYC record",
        error: error.message,
      };
    }
  }

  // Search KYC records
  async searchKYC(query, filters = {}) {
    try {
      await this.delay(300);

      let results = [...mockKYCData];

      // Apply text search
      if (query) {
        const searchQuery = query.toLowerCase();
        results = results.filter(
          (item) =>
            item.customerName.toLowerCase().includes(searchQuery) ||
            item.email.toLowerCase().includes(searchQuery) ||
            item.phone.includes(searchQuery) ||
            item.leadId.toLowerCase().includes(searchQuery)
        );
      }

      // Apply filters
      if (filters.status && filters.status !== "All") {
        results = results.filter((item) => item.status === filters.status);
      }

      if (filters.priority && filters.priority !== "All") {
        results = results.filter((item) => item.priority === filters.priority);
      }

      if (filters.riskLevel && filters.riskLevel !== "All") {
        const riskMap = {
          Low: [0, 1],
          Medium: [2],
          High: [3, 4, 5],
        };
        if (riskMap[filters.riskLevel]) {
          results = results.filter((item) =>
            riskMap[filters.riskLevel].includes(item.riskScore)
          );
        }
      }

      return {
        success: true,
        data: results,
        message: `Found ${results.length} matching records`,
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        message: "Search failed",
        error: error.message,
      };
    }
  }

  // Get KYC statistics
  async getKYCStatistics(dateRange = null) {
    try {
      await this.delay(400);

      let data = [...mockKYCData];

      // Apply date range filter if provided
      if (dateRange && dateRange.start && dateRange.end) {
        data = data.filter((item) => {
          const itemDate = new Date(item.submittedAt);
          return itemDate >= dateRange.start && itemDate <= dateRange.end;
        });
      }

      const stats = {
        total: data.length,
        pending: data.filter((item) => item.status === "Pending").length,
        underReview: data.filter((item) => item.status === "Under Review")
          .length,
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

      return {
        success: true,
        data: stats,
        message: "Statistics retrieved successfully",
      };
    } catch (error) {
      return {
        success: false,
        data: {},
        message: "Failed to retrieve statistics",
        error: error.message,
      };
    }
  }

  // Upload document
  async uploadDocument(kycId, documentType, file) {
    try {
      await this.delay(1500); // Simulate file upload time

      const kycIndex = mockKYCData.findIndex((item) => item.id === kycId);
      if (kycIndex === -1) {
        return {
          success: false,
          message: "KYC record not found",
        };
      }

      // Simulate file processing
      const documentData = {
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
        status: "Uploaded",
        uploadedAt: new Date().toISOString(),
      };

      mockKYCData[kycIndex].documents[documentType] = documentData;

      return {
        success: true,
        data: documentData,
        message: "Document uploaded successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: "Document upload failed",
        error: error.message,
      };
    }
  }

  // Download document
  async downloadDocument(kycId, documentType) {
    try {
      await this.delay(300);

      const kyc = mockKYCData.find((item) => item.id === kycId);
      if (!kyc || !kyc.documents[documentType]) {
        return {
          success: false,
          message: "Document not found",
        };
      }

      // In real app, this would return a file blob or URL
      return {
        success: true,
        data: {
          url: `/api/kyc/${kycId}/documents/${documentType}`,
          filename: kyc.documents[documentType].name,
        },
        message: "Document download link generated",
      };
    } catch (error) {
      return {
        success: false,
        message: "Document download failed",
        error: error.message,
      };
    }
  }

  // Get assignees list
  async getAssignees() {
    try {
      await this.delay(200);

      const assignees = [
        ...new Set(mockKYCData.map((item) => item.assignedTo)),
      ];

      return {
        success: true,
        data: assignees,
        message: "Assignees retrieved successfully",
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        message: "Failed to retrieve assignees",
        error: error.message,
      };
    }
  }

  // Reassign KYC records
  async reassignKYC(ids, newAssignee, userId = "Admin") {
    try {
      await this.delay(600);

      const updatedRecords = [];

      for (const id of ids) {
        const kycIndex = mockKYCData.findIndex((item) => item.id === id);
        if (kycIndex !== -1) {
          const oldAssignee = mockKYCData[kycIndex].assignedTo;
          mockKYCData[kycIndex].assignedTo = newAssignee;

          // Add comment about reassignment
          mockKYCData[kycIndex].comments.push({
            id: generateId(),
            user: userId,
            message: `Reassigned from ${oldAssignee} to ${newAssignee}`,
            timestamp: new Date().toISOString(),
          });

          updatedRecords.push(mockKYCData[kycIndex]);
        }
      }

      return {
        success: true,
        data: updatedRecords,
        message: `${updatedRecords.length} records reassigned successfully`,
      };
    } catch (error) {
      return {
        success: false,
        message: "Reassignment failed",
        error: error.message,
      };
    }
  }
}

// Export service instance
export const kycService = new KYCService();

// Export utility functions for working with KYC data
export const getKYCById = (id) => {
  return mockKYCData.find((item) => item.id === id);
};

export const getKYCByLeadId = (leadId) => {
  return mockKYCData.find((item) => item.leadId === leadId);
};

export const getKYCByStatus = (status) => {
  return mockKYCData.filter((item) => item.status === status);
};

export const getKYCByAssignee = (assignee) => {
  return mockKYCData.filter((item) => item.assignedTo === assignee);
};

export const getPendingKYCCount = () => {
  return mockKYCData.filter((item) => item.status === "Pending").length;
};

export const getHighPriorityKYCCount = () => {
  return mockKYCData.filter((item) => item.priority === "High").length;
};
