
import React from "react";
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonIcon,
} from "@ionic/react";
import "./Header.css";

interface IHeaderParams {
  headerTitle: string;
}

const Header: React.FC<IHeaderParams> = ({ headerTitle }) => {
  return (
    <IonHeader color="primary">
      <IonToolbar className="header-tool-bar">
        <IonTitle color="light">{headerTitle}</IonTitle>
      </IonToolbar>
    </IonHeader>
  );
};

export default Header;
