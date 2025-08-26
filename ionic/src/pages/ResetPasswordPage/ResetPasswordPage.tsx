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
import { useHistory, useParams } from "react-router-dom";
import resetPassword from "../../services/resetPassword";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";


const ResetPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const history = useHistory();
  let { token } = useParams<{ token: string }>();

  if (token?.startsWith('token=')) {
    token = token.split('token=')[1];
  }

  const handleResetPassword = async (e: any) => {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    try {
      await resetPassword(email, password, passwordConfirmation, token);
      setMessage("Password reset successful. You can now log in.");
      history.push("/login");
    } catch (error: any) {
      console.error("Reset password error", error);
      if (error.response && error.response.data.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("An error occurred. Please try again.");
      }
    }
  };

  return (
    <IonPage>
      <Header headerTitle="Reset Password" />
      <IonContent className="ion-padding">
        <form onSubmit={handleResetPassword}>
          <IonList>
            <IonItem> <IonInput
            value={email}
            onIonInput={(e) => setEmail(e.detail.value!)}
            placeholder="Email"
            type="email"
            required
          /></IonItem>
            <IonItem><IonInput
            value={password}
            onIonInput={(e) => setPassword(e.detail.value!)}
            placeholder="New Password"
            type="password"
            required
          /></IonItem>
            <IonItem>
            <IonInput
            value={passwordConfirmation}
            onIonInput={(e) => setPasswordConfirmation(e.detail.value!)}
            placeholder="Confirm New Password"
            type="password"
            required
          />
            </IonItem>


          </IonList>
         
          
          <IonGrid>
            <IonRow>
              <IonCol>
              <IonButton expand="block" type="submit" color="secondary">
            Reset Password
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
      <Footer/>
    </IonPage>
  );
};

export default ResetPasswordPage;
