import React from "react";
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonIcon,
  IonFooter,
  IonButton,
  IonLabel,
} from "@ionic/react";
import {
  personCircle,
  menu,
  personCircleOutline,
  settingsOutline,
  documentTextOutline,
  listOutline,
  homeOutline,
  informationCircleOutline,
} from "ionicons/icons";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <IonFooter>
      <IonToolbar className="footer-toolbar">
        <IonButtons slot="start" className="footer-buttons">
          <IonButton routerLink="/home">
            <div className="footer-button">
              <IonIcon icon={homeOutline} />
              <IonLabel className="label">Home</IonLabel>
            </div>
          </IonButton>
          <IonButton routerLink="/account">
            <div className="footer-button">
              <IonIcon icon={personCircleOutline} />
              <IonLabel className="label">Account</IonLabel>
            </div>
          </IonButton>
          <IonButton routerLink="/settings">
            <div className="footer-button">
              <IonIcon icon={settingsOutline} />
              <IonLabel className="label">Settings</IonLabel>
            </div>
          </IonButton>
          <IonButton routerLink="/history" slot="icon-only">
            <div className="footer-button">
              <IonIcon icon={listOutline} />
              <IonLabel className="label">History</IonLabel>
            </div>
          </IonButton>
          <IonButton routerLink="/how-it-works">
        <div className="footer-button">
          <IonIcon icon={informationCircleOutline} />
          <IonLabel className="label">How it works</IonLabel>
        </div>
      </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonFooter>
  );
};

export default Footer;
