import React, { useState, useEffect } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonModal,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonCol,
  IonGrid,
  IonRow,
  IonText,
} from "@ionic/react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./History.css";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";
import findGoalsByDate from "../../services/findGoalsByDate";
import { useHistory } from "react-router";

const History: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [goals, setGoals] = useState<any[]>([]);
  const [token] = useState(localStorage.getItem("token"));
  const history = useHistory();
  const normalizeDate = (date: Date): Date => {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };
  
  
  if (!token) {
    history.push("/login");
  }

  useEffect(() => {
    console.log("selectedDate is chosen", selectedDate);
    if (!selectedDate || !token) {
      return;
    }
    findGoalsByDate(selectedDate, token)
      .then((response) => {
        console.log("response from findGoals", response);

        setGoals(response.data.goals);
      })
      .catch((error) => {
        console.error("Registration error", error);
      });
  }, [selectedDate]);

  return (
    <IonPage>
      <Header headerTitle="Goals History" />
      <IonContent className="ion-padding justify-center">
        <IonGrid>
          <IonRow>
            <IonCol>
              <IonText>Track your progress by viewing your past goals.</IonText>
            </IonCol>
          </IonRow>
          <IonRow>
            <IonCol>
              <Calendar
                /*onClickDay={(value) => {
                  setSelectedDate(value);
                  setShowModal(true);
                }}*/
                onClickDay={(value) => {
                  const normalized = normalizeDate(value);
                  setSelectedDate(normalized);
                  setShowModal(true);
                }}
                //tileClassName={tileClassName}
              />
            </IonCol>
          </IonRow>
        </IonGrid>

        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle className="modal-window-title">
                Goals for {selectedDate?.toLocaleDateString()}
                
              </IonTitle>
              <IonButton slot="end" onClick={() => setShowModal(false)}>
                x
              </IonButton>
            </IonToolbar>
          </IonHeader>

          <IonContent>
            <IonList>
              {goals && goals.length > 0 ? (
                goals.map((goal, index) => (
                  <IonItem key={index}>
                    <IonLabel>{goal.text}</IonLabel>
                  </IonItem>
                ))
              ) : (
                <IonItem>
                  <IonLabel>No goals set for this day.</IonLabel>
                </IonItem>
              )}
            </IonList>
          </IonContent>
        </IonModal>
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default History;
