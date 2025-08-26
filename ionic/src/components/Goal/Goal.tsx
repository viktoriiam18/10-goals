import React, { useEffect } from "react";
import { useState } from "react";

import {
  IonContent,
  IonHeader,
  IonLabel,
  IonInput,
  IonItem,
  IonDatetime,
  IonButton,
  IonIcon,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from "@ionic/react";
import { closeOutline } from "ionicons/icons";
import "./Goal.css";

interface IGoalParams {
  goal: any;
  removeGoal: any;
}

const Goal: React.FC<IGoalParams> = ({ goal, removeGoal }) => {
  return (
    <IonItem key={goal.id} lines="none" style={{ alignItems: 'center' }}>
    <p>
      {goal.task}
    </p>
    <IonButton slot="end" onClick={() => removeGoal(goal.id)} fill="clear">
      <IonIcon slot="icon-only" icon={closeOutline} />
    </IonButton>
  </IonItem>
  );
};

export default Goal;
