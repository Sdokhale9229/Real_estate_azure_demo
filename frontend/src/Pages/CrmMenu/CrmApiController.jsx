import { get } from "../../call_api/Services";
import API from "../../call_api/BaseURL";

export async function crmAllDataFetch(empid, empcode, lead_id) {
  const params = {
    user_emp_id: empid,
    user_emp_code: empcode,
    lead_id: lead_id,
  };
  try {
    const response = await get(API.crm_lms_reports_data, params);
    console.log(response);

    return { success: true, data: response };
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }
}
