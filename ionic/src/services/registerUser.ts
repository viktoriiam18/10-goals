import axios, { AxiosResponse } from "axios";

const registerUser = (name: string, email: string, password: string, password_confirmation: string): Promise<AxiosResponse> => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return axios.request({
    method: "POST",
    url: "http://174.138.94.4/api/register",
    //url: "http://127.0.0.1/api/register",
    //url: "http://127.0.0.1:8000/api/user/delete-account",
    headers: {
      "Content-Type": "application/json",
    },
    data: { name, email, password, password_confirmation, timezone },
  }).then((response) => {
    return response;
  })
  .catch((error) => {
    console.error(error);
    throw error;
  });
};

export default registerUser;
