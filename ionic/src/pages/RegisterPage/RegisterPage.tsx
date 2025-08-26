import React, { useEffect, useState } from "react";
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonLabel,
  IonText,
  isPlatform,
  IonList,
  IonItem,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";
import { useHistory } from "react-router-dom";
import registerUser from "../../services/registerUser";
import sendFcmTokenToServer from "../../services/sendFcmTokenToServer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const history = useHistory();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      history.push("/home");
    }
    
    
  }, [history]);

  const handleRegister = (e: any) => {
    e.preventDefault();
    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }
    if (password !== passwordConfirmation) {
      setErrorMessage("Passwords do not match. Please try again.");
      return;
    }

    registerUser(name, email, password, passwordConfirmation)
      .then((response) => {
        console.log("response from registerUser", response);
        console.log("access token", response.data.access_token);
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        //Call sendFcmTokenToServer if needed
        if (!isPlatform("desktop")) {
          sendFcmTokenToServer(response.data.access_token);
        }

        console.log("Registration successful", response.data);
        history.push("/guide");
      })
      .catch((error) => {
        console.error("Registration error", error);
        if (error.response && error.response.data.errors) {
          setErrorMessage(
            "Registration failed. Please check your details and try again."
          );
        } else {
          setErrorMessage("An error occurred. Please try again.");
        }
      });
  };

  const handleLoginNavigation = () => {
    history.push("/login");
  };

  return (
    <IonPage>
      <Header headerTitle="Register" />
      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonInput
              value={name}
              onIonInput={(e) => setName(e.detail.value!)}
              placeholder="Name"
              type="text"
              required
            />
          </IonItem>
          <IonItem>
            <IonInput
              value={email}
              onIonInput={(e) => setEmail(e.detail.value!)}
              placeholder="Email"
              type="email"
              required
            />
          </IonItem>
          <IonItem>
            <IonInput
              value={password}
              onIonInput={(e) => setPassword(e.detail.value!)}
              placeholder="Password"
              type="password"
              required
            />
          </IonItem>
          <IonItem>
            <IonInput
              value={passwordConfirmation}
              onIonInput={(e) => setPasswordConfirmation(e.detail.value!)}
              placeholder="Confirm Password"
              type="password"
              required
            />
          </IonItem>
        </IonList>
        
        {errorMessage && (
          <IonGrid><IonRow><IonCol><IonLabel color="danger">
          <p>{errorMessage}</p>
        </IonLabel>
        </IonCol></IonRow></IonGrid>
        )}
        <IonGrid>
          <IonRow>
            <IonCol>
              <IonButton expand="block" onClick={handleRegister} color="secondary">
                Register
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
        <IonList>
          <IonItem lines="none">
            <IonLabel>Already have an account?</IonLabel>
            <IonButton
              fill="clear"
              onClick={handleLoginNavigation}
              size="default"
              color="secondary"
            >
              Login here
            </IonButton>
          </IonItem>
        </IonList>
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default RegisterPage;
