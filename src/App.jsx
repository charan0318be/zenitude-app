
import React from "react";
import Navbar from "./Code/Navbar";
import Home from "./Code/Home";


const App = () => {
  return (
    <div className="App">
      {/* Navbar is fixed, so we just render it */}
      <Navbar />

      {/* Add top padding equal to Navbar height so content doesn't go under it */}
      <main className="pt-18">
        <Home />
      </main>
    </div>
  );
};

export default App;
