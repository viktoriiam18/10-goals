import axios, { AxiosResponse } from "axios";

const findGoalsByDate = (date: Date, token: string): Promise<AxiosResponse> => {
  console.log("date in findGoalsByDate", date);
  //const formattedDate = date.toISOString().split('T')[0]; // Format the date correctly
  const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  console.log("formattedDate", formattedDate);

  return axios
    .request({
      method: "GET",
      url: `http://174.138.94.4/api/goals/by-date?date=${formattedDate}`, // Send date as query parameter
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
};

export default findGoalsByDate;
