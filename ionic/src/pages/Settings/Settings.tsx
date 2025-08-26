import React, { useState } from "react";
import { IonPage, IonContent } from "@ionic/react";
import ProfileSettings from "./components/ProfileSettings/ProfileSettings";
import NotificationSettings from "./components/NotificationSettings/NotificationSettings";
import AccountManagement from "./components/AccountManagement/AccountManagement";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { useHistory } from "react-router";

const Settings = () => {
  const [token] = useState(localStorage.getItem("token"));
  const history = useHistory();
  if (!token) {
    history.push("/login");
  }
  return (
    <IonPage>
      <Header headerTitle="Settings" />
      <IonContent className="ion-padding">
        <ProfileSettings />
        <NotificationSettings />
        <AccountManagement />
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default Settings;
