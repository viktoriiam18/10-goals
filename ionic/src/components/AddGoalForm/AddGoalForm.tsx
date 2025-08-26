import React, { useEffect, useRef } from "react";
import { useState } from "react";

import {
  IonContent,
  IonHeader,
  IonLabel,
  IonInput,
  IonItem,
  IonDatetime,
  IonButton,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from "@ionic/react";
import "./AddGoalForm.css";

interface IAddGoalFormParams {
  addGoal: any;
}

const AddGoalForm: React.FC<IAddGoalFormParams> = ({ addGoal }) => {
  const [userInput, setUserInput] = useState("");
  const ionInputEl = useRef<HTMLIonInputElement>(null);

  const onInput = (ev: Event) => {
    const value = (ev.target as HTMLIonInputElement).value as string;

    // Removes non alphanumeric characters
    const filteredValue = value.replace(/[^a-zA-Z0-9]+/g, " ");

    /**
     * Update both the state variable and
     * the component to keep them in sync.
     */
    setUserInput(filteredValue);

    const inputCmp = ionInputEl.current;
    if (inputCmp !== null) {
      inputCmp.value = filteredValue;
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    addGoal(userInput);
    setUserInput("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <IonItem>
        <IonInput
          label="Enter your goal"
          fill="outline"
          labelPlacement="stacked"
          //clearInput={true}
          placeholder="Enter your goal"
          value={userInput}
          onIonInput={onInput}
          ref={ionInputEl}
        ></IonInput>
        <IonButton type="submit" fill="outline">Save</IonButton>
      </IonItem>
      
    </form>
  );
};

export default AddGoalForm;
