import axios, { AxiosResponse } from "axios";

const changePassword = (
  current_password: string,
  new_password: string,
  new_password_confirmation: string,
  token: string
): Promise<AxiosResponse> => {
  return axios
    .request({
      method: "PUT",
      url: "http://174.138.94.4/api/user/change-password",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      data: { current_password, new_password, new_password_confirmation },
    })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
};

export default changePassword;
