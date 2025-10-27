import axios from "axios";

export const createAxiosInstance = (baseURL) => {
  return axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

// GET request function with error handling
export const get = async (url, params = {}) => {
  const axiosInstance = createAxiosInstance(url);

  try {
    const response = await axiosInstance.get(url, { params });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error(
        "Server responded with an error:",
        error.response.status,
        error.response.data
      );
      throw new Error("Server error");
    } else if (error.request) {
      console.error("No response from the server");
      throw new Error("No response from the server");
    } else {
      console.error("Error:", error.message);
      throw new Error("Network error");
    }
  }
};

export const post = async (url, data = {}) => {
  const axiosInstance = createAxiosInstance(url);
  try {
    const response = await axiosInstance.post(url, data);
    // console.log(`data :` + JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error(
        "Server responded with an error:",
        error.response.status,
        error.response.data
      );
      throw new Error("Server error");
    } else if (error.request) {
      console.error("No response from the server");
      throw new Error("No response from the server");
    } else {
      console.error("Error:", error.message);
      throw new Error("Network error");
    }
  }
};

export const put = async (url, data = {}) => {
  const axiosInstance = createAxiosInstance(url);
  try {
    const response = await axiosInstance.put(url, data);
    // console.log(`data :` + JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error(
        "Server responded with an error:",
        error.response.status,
        error.response.data
      );
      throw new Error("Server error");
    } else if (error.request) {
      console.error("No response from the server");
      throw new Error("No response from the server");
    } else {
      console.error("Error:", error.message);
      throw new Error("Network error");
    }
  }
};
