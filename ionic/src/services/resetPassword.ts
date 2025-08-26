import axios from "axios";

const resetPassword = async (
  email: string,
  password: string,
  passwordConfirmation: string,
  token: string
): Promise<void> => {
  await axios.post("http://174.138.94.4/api/reset-password", {
    email,
    password,
    password_confirmation: passwordConfirmation,
    token,
  });
};

export default resetPassword;
