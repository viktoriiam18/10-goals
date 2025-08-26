import axios, { AxiosResponse } from "axios";

const updateProfile = (
  name: string,
  email: string,
  current_password: string,
  token: string,
): Promise<AxiosResponse> => {
  return axios
    .request({
      method: "PUT",
      url: "http://174.138.94.4/api/user/profile",
      headers: {
        "Content-Type": "application/json",
        // Add your authorization token if needed
        "Authorization": `Bearer ${token}`,
      },
      data: { name, email, current_password },
    })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
};

export default updateProfile;
