import React, { useEffect, useState } from "react";
import {
  IonPage,
  IonContent,
  IonItem,
  IonLabel,
  IonList,
  IonButton,
  IonAlert,
} from "@ionic/react";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { useHistory } from "react-router";
import deleteAccount from "../../services/deleteAccount";
import axios, { AxiosError } from "axios";

const Account = () => {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const history = useHistory();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing user from localStorage", error);
      }
    }
    if (storedToken) {
      setToken(storedToken);
    }

    if (!storedUser && !storedToken) {
      history.push("/login");
    }
  }, [history]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    history.push("/login");
    console.log("User logged out");
  };

  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDeleteAccount = async () => {
    if (!token) return;
  
    setLoading(true);
    try {
      await deleteAccount(token);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      history.push("/login");
      alert("Your account has been deleted.");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Error deleting account:", error.response?.data || error.message);
        alert(error.response?.data?.message || "Failed to delete account.");
      } else {
        console.error("Unexpected error:", error);
        alert("An unexpected error occurred.");
      }
    }
    setLoading(false);
  };

  return (
    <IonPage>
      <Header headerTitle="Account" />

      <IonContent className="ion-padding">
        <IonList>
          {user && token && (
            <>
            <IonItem>
              <IonLabel>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
              </IonLabel>
            </IonItem>
            <IonItem>
            <IonButton fill="outline" onClick={() => setShowAlert(true)} disabled={loading}>
            Delete Account
          </IonButton>

          {/* Confirm Alert Before Deleting */}
          <IonAlert
            isOpen={showAlert}
            onDidDismiss={() => setShowAlert(false)}
            header="Delete Account"
            message="Are you sure you want to delete your account? This action cannot be undone."
            buttons={[
              { text: "Cancel", role: "cancel" },
              { text: "Delete", handler: handleDeleteAccount, cssClass: "alert-danger" },
            ]}
          />
            </IonItem>
            
            </>
          )}

          <IonItem routerLink="/privacy">
            <IonLabel>Privacy</IonLabel>
          </IonItem>
          <IonItem routerLink="/settings">
            <IonLabel>Settings</IonLabel>
          </IonItem>
          <IonItem routerLink="/help">
            <IonLabel>Help & Support</IonLabel>
          </IonItem>
        </IonList>
        <IonButton expand="block" onClick={handleLogout} color="light">
          Logout
        </IonButton>
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default Account;
