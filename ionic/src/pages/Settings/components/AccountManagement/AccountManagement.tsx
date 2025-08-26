import React from 'react';
import { IonList, IonItem, IonLabel } from '@ionic/react';

const AccountManagement = () => (
  <IonList>
    <IonItem button routerLink="/account">
      <IonLabel>Account Management</IonLabel>
    </IonItem>
    <IonItem button routerLink="/privacy">
      <IonLabel>Privacy</IonLabel>
    </IonItem>
  </IonList>
);

export default AccountManagement;
