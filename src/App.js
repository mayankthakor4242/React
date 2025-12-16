import { useState } from 'react';
import './App.css';
import About from './Componets/About';
import TextForm from './Componets/TextForm';
import Navbar from './Componets/Navbar';
import Alert from './Componets/Alert';
//import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [Mode, setMode] = useState("dark");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const toggleMode = () => {
    if (Mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "grey";
      showAlert("Dark Mode has been enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light Mode has been enabled", "success");
    }
  };

  return (
    // <Router>
    //   <Navbar title="DEMO Project" Mode={Mode} toggleMode={toggleMode} />
    //   <Alert alert={alert} />

    //   <div className="container my-4">
    //     <Routes>
    //       <Route
    //        exact path="/about"
    //         element={<About />}
    //       />
    //       <Route
    //          exact path="/"
    //         element={
    //           <TextForm
    //             header="Enter text here...."
    //             Mode={Mode}
    //             showAlert={showAlert}
    //           />
    //         }
    //       />
    //     </Routes>
    //   </div>
    // </Router>
    <>
    <Navbar title="DEMO Project" Mode={Mode} toggleMode={toggleMode} />
     <div className="container my-4">
      <About />
      <TextForm header="Enter text here...."  Mode={Mode} showAlert={showAlert}
      />

     </div>
    
    
    
    </>
  );
}

export default App;
