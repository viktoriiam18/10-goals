import axios from "axios";

const sendPasswordResetEmail = async (email: string): Promise<void> => {
  await axios.post("http://174.138.94.4/api/forgot-password", { email });
};

export default sendPasswordResetEmail;
