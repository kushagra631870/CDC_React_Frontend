// src/App.js
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Routing from './routes'; // your existing routes logic
import './assets/css/bootstrap.min.css';
import './assets/css/animate.min.css';
import './assets/css/magnific-popup.css';
import './assets/fontawesome/css/all.min.css';
import './assets/css/dripicons.css';
import './assets/css/slick.css';
import './assets/css/meanmenu.css';
import './assets/css/default.css';
import './assets/css/style.css';
import './assets/css/responsive.css';
  

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        {/* Your existing routes */}
        <Routing />

     
      </AuthProvider>
    </Router>
  );
}

export default App;
