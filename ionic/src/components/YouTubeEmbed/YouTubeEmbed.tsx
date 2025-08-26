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
import "./YouTubeEmbed.css";

interface IAddGoalFormParams {
  videoId: string;
}

const YouTubeEmbed: React.FC<IAddGoalFormParams> = ({ videoId }) => {
    return (
      <div className="video-container">
        <iframe
          width="100%"
          height="315"
          src={`https://www.youtube.com/embed/${videoId}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    );
  };

export default YouTubeEmbed;