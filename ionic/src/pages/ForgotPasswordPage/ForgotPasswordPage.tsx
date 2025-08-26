import React, { useState } from "react";
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonText,
  IonLabel,
  IonList,
  IonItem,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";
import { useHistory } from "react-router-dom";
import sendPasswordResetEmail from "../../services/sendPasswordResetEmail";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const history = useHistory();

  const handleForgotPassword = async (e: any) => {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    try {
      await sendPasswordResetEmail(email);
      setMessage("Password reset email sent. Please check your inbox.");
    } catch (error: any) {
      console.error("Forgot password error", error);
      if (error.response && error.response.data.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("An error occurred. Please try again.");
      }
    }
  };

  return (
    <IonPage>
      <Header headerTitle="Forgot Password" />
      <IonContent className="ion-padding">
        <form onSubmit={handleForgotPassword}>
          <IonList>
            <IonItem>
              <IonInput
                value={email}
                onIonInput={(e) => setEmail(e.detail.value!)}
                placeholder="Email"
                type="email"
                required
              />
            </IonItem>
          </IonList>
          <IonGrid>
            <IonRow>
              <IonCol>
                <IonButton expand="block" type="submit" color="secondary">
                  Send Reset Email
                </IonButton>
              </IonCol>
            </IonRow>
          </IonGrid>
        </form>
        {message && (
          <IonText color="success">
            <p>{message}</p>
          </IonText>
        )}
        {errorMessage && (
          <IonText color="danger">
            <p>{errorMessage}</p>
          </IonText>
        )}
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default ForgotPasswordPage;
