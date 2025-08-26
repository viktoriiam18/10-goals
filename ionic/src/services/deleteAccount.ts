import axios, { AxiosResponse } from "axios";

/**
 * Deletes the authenticated user's account.
 * Requires a valid authentication token.
 *
 * @param {string} token - User's authentication token (Sanctum)
 * @returns {Promise<AxiosResponse>} - API response
 * @throws {Error} - If the request fails
 */
const deleteAccount = (token: string): Promise<AxiosResponse> => {
  return axios
    .request({
      method: "DELETE",
      url: "http://174.138.94.4/api/user/delete-account",
      //url: "http://127.0.0.1/api/user/delete-account",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, // Include user token for authentication
      },
    })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      console.error(error);
      throw error;
    });
};

export default deleteAccount;
