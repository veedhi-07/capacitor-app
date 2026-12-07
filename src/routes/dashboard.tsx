import React from "react";
import { useNavigate } from "react-router-dom";

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonText,
} from "@ionic/react";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "User";

  const handleLogout = () => {
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>My Dashboard</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="dashboard-header">
          <h2>Hello, {username}!</h2>

          <IonText color="medium">Welcome to your home screen.</IonText>
        </div>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Welcome Card</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            This is your first Ionic Card. You can display information about
            your application here.
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>About Capacitor</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            Capacitor allows you to convert your React application into native
            Android and iOS applications.
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>About Ionic</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            Ionic provides reusable UI components for building mobile-friendly
            applications.
          </IonCardContent>
        </IonCard>

        <IonButton expand="block" color="danger" onClick={handleLogout}>
          Logout
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;
