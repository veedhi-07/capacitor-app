import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonButton,
  IonText,
} from "@ionic/react";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password");
      return;
    }

    // Demo login: accepts any non-empty username and password
    localStorage.setItem("username", username);

    navigate("/dashboard");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          {/* <IonTitle>Login</IonTitle> */}
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="login-container">
          <h2>Welcome Back!</h2>
          <p>Login to continue</p>

          <form onSubmit={handleLogin}>
            <IonItem>
              <IonLabel position="stacked">Username</IonLabel>

              <IonInput
                type="text"
                placeholder="Enter username"
                value={username}
                onIonInput={(event) => setUsername(event.detail.value ?? "")}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Password</IonLabel>

              <IonInput
                type="password"
                placeholder="Enter password"
                value={password}
                onIonInput={(event) => setPassword(event.detail.value ?? "")}
              />
            </IonItem>

            {error && (
              <IonText color="danger">
                <p>{error}</p>
              </IonText>
            )}

            <IonButton expand="block" type="submit" className="login-button">
              Login
            </IonButton>
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
