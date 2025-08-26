import React, { useEffect } from "react";
import axios from "axios";
//import { FCM } from '@capacitor-community/fcm';
//import { Messaging } from '@capacitor-firebase/messaging';

import { Redirect, Route, useHistory } from "react-router-dom";
import { IonApp, IonRouterOutlet, setupIonicReact } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";
import { isPlatform } from "@ionic/react";

import {
  PushNotifications,
  PushNotificationSchema,
  Token,
  ActionPerformed,
} from "@capacitor/push-notifications";
import "./theme/variables.css";
import ForgotPasswordPage from "./pages/ForgotPasswordPage/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage/ResetPasswordPage";
import AppUrlListener from "./pages/AppUrlListener";
import UrlLogger from "./pages/UrlLogger";
import Account from "./pages/Account/Account";
import HelpAndSupport from "./pages/HelpAndSupport/HelpAndSupport";
import Settings from "./pages/Settings/Settings";
import HowItWorksPage from "./pages/HowItWorks/HowItWorksPage";
import UserGuide from "./pages/UserGuide/UserGuide";
import History from "./pages/History/History";
import PrivacyPolicy from "./pages/Privacy/Privacy";

setupIonicReact();

const App: React.FC = () => {
  // Listen for the FCM token from the AppDelegate

  useEffect(() => {
    console.log("App component mounted");

    if (isPlatform("hybrid")) {
      console.log("Platform is hybrid");

      window.addEventListener("FCMToken", (event: any) => {
        const token = event.detail.token;
        console.log("Token received from native code: ", token);
        // Use the token as needed in your application
      });

      // Request permission to use push notifications
      PushNotifications.requestPermissions().then((result) => {
        console.log("Push notification permission result:", result);
        if (result.receive === "granted") {
          console.log("Push notification permission granted");
          // Register with the push notification service
          PushNotifications.register();
          localStorage.setItem("notificationsEnabled", "true");
        } else {
          console.log("Push notification permission denied");
        }
      });

      // Listen for FCMToken notification from Swift
      window.addEventListener("FCMToken", (event: any) => {
        const token = event.detail.token;
        console.log("Received FCM token from native side:", token);
      });

      // On success, we should be able to receive notifications
      // Add listener for registration event
      PushNotifications.addListener("registration", (token) => {
        console.log("Push registration success, token: " + token.value);
        // Send the token to your Laravel backend
        //sendFcmTokenToServer(token.value);
        localStorage.setItem("fcm_token", token.value);
      });

      // Some issue with our setup and push will not work
      PushNotifications.addListener("registrationError", (error: any) => {
        console.error("Error on registration: " + JSON.stringify(error));
      });

      // Show us the notification payload if the app is open on our device
      PushNotifications.addListener(
        "pushNotificationReceived",
        (notification: PushNotificationSchema) => {
          console.log("Push received: " + JSON.stringify(notification));
          //alert("Push received: " + JSON.stringify(notification));
        }
      );

      // Method called when tapping on a notification
      PushNotifications.addListener(
        "pushNotificationActionPerformed",
        (notification: ActionPerformed) => {
          console.log("Push action performed: " + JSON.stringify(notification));
          //alert("Push action performed: " + JSON.stringify(notification));
        }
      );
    } else {
      console.log("Platform is not hybrid");
    }
  }, []);

  return (
    <IonApp>
      <IonReactRouter>
        <AppUrlListener />
        <IonRouterOutlet>
          <Route path="/register" exact={true}>
            <RegisterPage />
          </Route>
          <Route path="/home" exact={true}>
            <Home />
          </Route>
          <Route path="/login" exact={true}>
            <LoginPage />
          </Route>
          <Route path="/forgot-password" component={ForgotPasswordPage} exact />
          <Route path="/reset-password/:token" exact>
            <ResetPasswordPage />
          </Route>
          <Route path="/" exact={true}>
            <Redirect to="/login" />
          </Route>
          <Route path="/account" exact={true}>
            <Account />
          </Route>
          <Route path="/help" exact={true}>
            <HelpAndSupport />
          </Route>
          <Route path="/settings" exact={true}>
            <Settings />
          </Route>
          <Route path="/privacy" exact={true}>
            <PrivacyPolicy />
          </Route>
          <Route path="/how-it-works" exact={true}>
            <HowItWorksPage />
          </Route>
          <Route path="/guide" exact={true}>
            <UserGuide />
          </Route>
          <Route path="/history" exact={true}>
            <History />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
