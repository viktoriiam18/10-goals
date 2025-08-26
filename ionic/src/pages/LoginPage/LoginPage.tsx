import React, { useEffect, useState } from "react";
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonText,
  isPlatform,
  IonFooter,
  IonGrid,
  IonRow,
  IonCol,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { useHistory } from "react-router-dom";
import customerLogin from "../../services/customerLogin";
import sendFcmTokenToServer from "../../services/sendFcmTokenToServer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  console.log("email in the beginning", email);
  console.log("password in the beginning", password);

  const history = useHistory();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      history.push("/home");
    }
  }, [history]);

  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();
    console.log("login is working");
    console.log("email", email);
    console.log("password", password);

    console.log("password", password);
    console.log(typeof password);

    customerLogin(email, password)
      .then((response) => {
        console.log("response from customerLogin", response);
        console.log("access token", response.data.access_token);
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        //setToken(response.data.access_token);
        //setUser(response.data.user);
        //sendFcmTokenToServer(response.data.access_token);
        if (!isPlatform("desktop")) {
          console.log("sendFcmTokenToServer is working");
          sendFcmTokenToServer(response.data.access_token);
        }
        console.log("Login successful", response.data);
        history.push("/home");
      })
      .catch((error) => {
        console.log("error from customerLogin 2", error.response.data.message);
        setErrorMessage(error.response.data.message);
      });
  };

  const handleRegisterNavigation = () => {
    history.push("/register");
  };

  const handleForgotPasswordNavigation = () => {
    history.push("/forgot-password");
  };

  return (
    <IonPage>
      <Header headerTitle="Login" />
      <IonContent className="ion-padding">
        {errorMessage && (
          <IonText color="warning">
            <p>{errorMessage}</p>
          </IonText>
        )}
        <form onSubmit={handleLogin}>
          <IonList>
            <IonItem>
              <IonInput
                value={email}
                onIonInput={(e: any) => setEmail(e.detail.value!)}
                placeholder="Email"
                type="email"
                required
              />
            </IonItem>
            <IonItem>
              <IonInput
                value={password}
                onIonInput={(e: any) => setPassword(e.detail.value!)}
                placeholder="Password"
                type="password"
                required
              />
            </IonItem>
          </IonList>
          <IonGrid>
            <IonRow>
              <IonCol>
                <IonButton expand="block" type="submit" color="secondary">
                  Login
                </IonButton>
              </IonCol>
            </IonRow>
          </IonGrid>
        </form>

        <IonList>
          <IonItem lines="none">
            <IonLabel>Forgot your password?</IonLabel>
            <IonButton
              fill="clear"
              onClick={handleForgotPasswordNavigation}
              size="default"
              color="secondary"
            >
              Reset here
            </IonButton>
          </IonItem>
          <IonItem lines="none">
            <IonLabel>Don&apos;t have an account?</IonLabel>
            <IonButton
              fill="clear"
              onClick={handleRegisterNavigation}
              size="default"
              color="secondary"
            >
              Register here
            </IonButton>
          </IonItem>
        </IonList>
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default LoginPage;
