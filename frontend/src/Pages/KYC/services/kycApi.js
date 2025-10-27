// services/kycApi.js
const API_BASE_URL =
  "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/";

export const kycApi = {
  async getKYCData(
    filters = {},
    searchQuery = "",
    pageNumber = 1,
    pageSize = 20,
    empIds = []
  ) {
    try {
      const response = await fetch(`${API_BASE_URL}/kyc/kyc.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filters,
          searchQuery,
          page_number: pageNumber,
          page_size: pageSize,
          emp_ids: empIds,
        }),
      });
      const data = await response.json();
      if (data.status === true || data.status_code === 200) {
        return data.data;
      }
      throw new Error(data.message || "Failed to fetch KYC data");
    } catch (error) {
      console.error("Error fetching KYC data:", error);
      throw error;
    }
  },

  async getFilterOptions(empId = []) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/kyc/kyc.php?emp_id=${
          Array.isArray(empId) ? empId.join(",") : empId
        }`
      );
      const data = await response.json();
      if (data.status === true || data.status_code === 200) {
        return data.data;
      }
      throw new Error(data.message || "Failed to fetch filter options");
    } catch (error) {
      console.error("Error fetching filter options:", error);
      throw error;
    }
  },

  async getKYCDetails(kycId) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/kyc/kyc_details.php?kyc_id=${kycId}`
      );
      const data = await response.json();
      if (data.status === true || data.status_code === 200) {
        return data.data;
      }
      throw new Error(data.message || "Failed to fetch KYC details");
    } catch (error) {
      console.error("Error fetching KYC details:", error);
      throw error;
    }
  },

  async updateKYCStatus(kycId, action, comment, userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/kyc/kyc_actions.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kyc_id: kycId,
          action,
          comment,
          user_id: userId,
        }),
      });
      const data = await response.json();
      if (data.status === true || data.status_code === 200) {
        return data.data;
      }
      throw new Error(data.message || `Failed to ${action} KYC`);
    } catch (error) {
      console.error(`Error ${action}ing KYC:`, error);
      throw error;
    }
  },

  async addComment(kycId, comment, userId, commentType = "comment") {
    try {
      const response = await fetch(`${API_BASE_URL}/kyc/kyc_comments.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kyc_id: kycId,
          comment,
          user_id: userId,
          comment_type: commentType,
        }),
      });
      const data = await response.json();
      if (data.status === true || data.status_code === 200) {
        return data.data;
      }
      throw new Error(data.message || "Failed to add comment");
    } catch (error) {
      console.error("Error adding comment:", error);
      throw error;
    }
  },

  async getComments(kycId) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/kyc/kyc_comments.php?kyc_id=${kycId}`
      );
      const data = await response.json();
      if (data.status === true || data.status_code === 200) {
        return data.data.comments;
      }
      throw new Error(data.message || "Failed to fetch comments");
    } catch (error) {
      console.error("Error fetching comments:", error);
      throw error;
    }
  },
};
