import Cookies from "js-cookie";

export const userInfo = Cookies.get("user_data");
export const user = userInfo ? JSON.parse(userInfo) : null;
export const isManager = user?.post?.toLowerCase().includes("manager") || false;
6;
