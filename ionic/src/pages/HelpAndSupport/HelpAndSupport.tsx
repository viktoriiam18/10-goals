import React from "react";
import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const HelpAndSupport = () => {
  return (
    <IonPage>
      <Header headerTitle="Help & Support" />
      <IonContent className="ion-padding">
        <IonList>
          {/*<IonItem>
            <IonLabel>
              <h2>FAQs</h2>
              <p>Find answers to frequently asked questions about our app.</p>
            </IonLabel>
  </IonItem>*/}
          <IonItem>
            <IonLabel>
              <h2>Contact Support</h2>
              <p>
                If you need further assistance, please contact our support team
                at support@example.com.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem routerLink="/guide">
            <IonLabel>
              <h2>User Guide</h2>
              <p>Learn how to use the app with our detailed user guide.</p>
            </IonLabel>
          </IonItem>
          {/*<IonItem>
            <IonLabel>
              <h2>Troubleshooting</h2>
              <p>Having issues? Check out our troubleshooting tips.</p>
            </IonLabel>
  </IonItem>*/}
        </IonList>
        <IonGrid>
          <IonRow>
            <IonCol>
              {" "}
              <IonButton
                expand="block"
                color="secondary"
                href="mailto:support@example.com"
              >
                Contact Support
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default HelpAndSupport;
