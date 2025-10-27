import { post } from "../../call_api/Services"
import API from "../../call_api/BaseURL"

export async function excelSheetUploadData(data) {
    try {
        const response = await post(API.lead_bulk_upload_data, { list: data });
        return { success: true, data: response }
    } catch (error) {
        return { success: false, message: "Something went wrong" }

    }

}