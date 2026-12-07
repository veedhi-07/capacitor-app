// import React from "react";
// import Login from "./routes/login";

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>Learn Capacitor</h1>
//         <div></div>
//       </header>
//     </div>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { IonApp } from "@ionic/react";

import Welcome from "./routes/welcome";
import Login from "./routes/login";
import Dashboard from "./routes/dashboard";

// import "./App.css";

function App() {
  return (
    <IonApp>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </IonApp>
  );
}

export default App;
