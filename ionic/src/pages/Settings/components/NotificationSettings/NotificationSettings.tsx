import React, { useState, useEffect } from 'react';
import { IonList, IonItem, IonLabel, IonToggle } from '@ionic/react';
import { PushNotifications } from '@capacitor/push-notifications';

const NotificationSettings = () => {
  const [notificationsEnabled, setNotificationsEnabled] = localStorage.getItem('notificationsEnabled') === 'true' ? useState(true) : useState(false);

  const handleNotificationsToggle = async (e: CustomEvent) => {
    const checked = e.detail.checked;
    //setNotificationsEnabled(checked);

    if (checked) {
      // Register with the push notification service
      PushNotifications.register();
      localStorage.setItem('notificationsEnabled', 'true');
    } else {
      // Unregister from the push notification service
      PushNotifications.unregister();
      localStorage.removeItem('notificationsEnabled');
      setNotificationsEnabled(false);
    }
  };

  return (
    <IonList>
      <IonItem>
        <IonLabel>Enable Notifications</IonLabel>
        <IonToggle
          slot="end"
          checked={notificationsEnabled}
          onIonChange={handleNotificationsToggle}
        />
      </IonItem>
    </IonList>
  );
};

export default NotificationSettings;

