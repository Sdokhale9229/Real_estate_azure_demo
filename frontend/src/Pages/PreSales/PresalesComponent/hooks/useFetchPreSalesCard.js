import { useState } from "react";
import Cookies from "js-cookie";
import API from "../../../../call_api/BaseURL";
import { useDataCardContext } from "../preSales_Context/DataCardContext";
import { userInfo } from "../../../../common_component/CurrentUserDetails";

const useFetchPreSalesData = () => {
  const [loading, setLoading] = useState(false);
  const { setSalesData, setCardSalesData } = useDataCardContext();

  const fetchPreSalesCardData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        API.preSalesDataCardAPI + `?emp_id=${JSON.parse(userInfo).emp_id}`
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("Card Response data:", data);
      setSalesData([...data.data.salesData]);
      setCardSalesData({
        ...data.data.cardSalesData,
      });
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, fetchPreSalesCardData };
};

export default useFetchPreSalesData;
