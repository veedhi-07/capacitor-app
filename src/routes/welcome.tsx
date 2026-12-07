import React from "react";
import { useNavigate } from "react-router-dom";

import { IonPage, IonContent, IonButton, IonIcon } from "@ionic/react";

import { arrowForwardOutline, phonePortraitOutline } from "ionicons/icons";

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonContent className="welcome-content">
        <div className="welcome-container">
          <IonIcon icon={phonePortraitOutline} className="welcome-icon" />

          <h1>Welcome to MyApp!</h1>

          <p>Explore our application built using React, Ionic and Capacitor.</p>

          <IonButton expand="block" onClick={() => navigate("/login")}>
            Get Started
            <IonIcon icon={arrowForwardOutline} slot="end" />
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Welcome;
