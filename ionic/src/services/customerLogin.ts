import axios, { AxiosResponse } from "axios";

const customerLogin = (email: string, password: string): Promise<AxiosResponse> => {
  return axios.request({
    method: "POST",
    url: "http://174.138.94.4/api/login",
    //url: "http://127.0.0.1/api/login",
    headers: {
      "Content-Type": "application/json",
    },
    data: { email, password },
  }).then((response) => {
    return response;
  })
  .catch((error) => {
    console.error(error);
    throw error;
  });
};

export default customerLogin;
