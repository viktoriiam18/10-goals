import React from 'react';
import { IonList, IonItem, IonLabel, IonText } from '@ionic/react';

interface IGoalParams {
  goals: { text: string }[];
}

const GoalList: React.FC<IGoalParams> = ({ goals }) => {
  return (
    <IonList className="goal-list">
      {goals.map((goal:any, index) => (
        <IonItem key={index} className="goal-item">
          <IonLabel className="goal-label">
            <IonText>{goal.text}</IonText>
          </IonLabel>
        </IonItem>
      ))}
    </IonList>
  );
};

export default GoalList;
