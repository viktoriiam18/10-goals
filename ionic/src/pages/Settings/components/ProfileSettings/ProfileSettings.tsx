import React, { useEffect, useState } from "react";
import {
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonToast,
} from "@ionic/react";
import updateProfile from "../../../../services/updateProfile";
import changePassword from "../../../../services/changePassword";

const ProfileSettings: React.FC = () => {
  // State management for profile update
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [currentPass, setCurrentPass] = useState<string>("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    console.log("currentPassword", currentPassword);
  }, [currentPassword]);

  // State management for password change
  const [newPassword, setNewPassword] = useState<string>("");
  const [newPasswordConfirmation, setNewPasswordConfirmation] =
    useState<string>("");

  // State for toast notifications
  const [showToast, setShowToast] = useState<{
    show: boolean;
    message: string;
  }>({ show: false, message: "" });

  // Handle profile update
  const handleSaveChanges = async () => {
    if (token === null) {
      return;
    }
    try {
      const response = await updateProfile(
        username,
        email,
        currentPassword,
        token
      );
      setShowToast({ show: true, message: "Profile updated successfully" });
    } catch (error) {
      setShowToast({ show: true, message: "Failed to update profile" });
    }
  };

  // Handle password change
  const handleChangePassword = async () => {
    if (token === null) {
      return;
    }
    try {
      if (newPassword !== newPasswordConfirmation) {
        setShowToast({ show: true, message: "Passwords do not match" });
        return;
      }
      const response = await changePassword(
        currentPass,
        newPassword,
        newPasswordConfirmation,
        token
      );
      setShowToast({ show: true, message: "Password changed successfully" });
    } catch (error) {
      setShowToast({ show: true, message: "Failed to change password" });
    }
  };

  return (
    <>
      <IonList>
        <IonItem>
          <IonLabel position="stacked">Username</IonLabel>
          <IonInput
            value={username}
            onIonInput={(e) => setUsername(e.detail.value!)}
            placeholder="Enter your username"
          />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Email</IonLabel>
          <IonInput
            type="email"
            value={email}
            onIonInput={(e) => setEmail(e.detail.value!)}
            placeholder="Enter your email"
          />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Current Password</IonLabel>
          <IonInput
            type="password"
            value={currentPassword}
            onIonInput={(e) => setCurrentPassword(e.detail.value!)}
            placeholder="Enter your current password"
          />
        </IonItem>
        <IonButton
          expand="block"
          color="primary"
          fill="outline"
          onClick={handleSaveChanges}
        >
          Save Changes
        </IonButton>
      </IonList>

      <IonList>
        <IonItem>
          <IonLabel position="stacked">Current Password</IonLabel>
          <IonInput
            type="password"
            value={currentPass}
            onIonInput={(e) => setCurrentPass(e.detail.value!)}
            placeholder="Enter your current password"
          />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">New Password</IonLabel>
          <IonInput
            type="password"
            value={newPassword}
            onIonInput={(e) => setNewPassword(e.detail.value!)}
            placeholder="Enter new password"
          />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Confirm New Password</IonLabel>
          <IonInput
            type="password"
            value={newPasswordConfirmation}
            onIonInput={(e) => setNewPasswordConfirmation(e.detail.value!)}
            placeholder="Confirm new password"
          />
        </IonItem>
        <IonButton
          expand="block"
          color="primary"
          fill="outline"
          onClick={handleChangePassword}
        >
          Change Password
        </IonButton>
      </IonList>

      {/* Toast notification */}
      <IonToast
        isOpen={showToast.show}
        message={showToast.message}
        duration={2000}
        onDidDismiss={() => setShowToast({ show: false, message: "" })}
      />
    </>
  );
};

export default ProfileSettings;
