const sendFcmTokenToServer = async (authToken: string) => {
    try {
      // Retrieve the token from storage
      
      const fcmToken = localStorage.getItem("fcm_token");
      //const fcmToken = "cxZeuBnAoEcLpXBYaVVtvq:APA91bE-VJBDpFEdQojI5cV2IV63QQx6cEDBZYqyzMazNi81vbhi09xjV9aR3nR9jBCasNncY03_XVXAQx4mwoj1MmvkYaZH8j_E8sAbneM4_h7pHCkHbotkKAseJQQPj_ZE-ipHEzUx"
      
  
      // Check if the token exists
      if (!authToken) {
        throw new Error("Authentication token not found");
      }
      console.log("fcmToken from function", fcmToken);
      console.log("auth Token from function", authToken);
      const response = await fetch("http://174.138.94.4/api/store-fcm-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`, // Include the token in the Authorization header
        },
        body: JSON.stringify({ fcm_token: fcmToken}),
      });
  
      console.log(response);
  
      if (!response.ok) {
        throw new Error("Error saving FCM token");
      }
  
      const data = await response.json();
      console.log(data.message);
  
      // Handle success (e.g., show a success message, clear the form)
    } catch (error) {
      console.error("There was an error saving the FCM token:", error);
      // Handle error (e.g., show an error message)
    }
  };

  export default sendFcmTokenToServer;
  