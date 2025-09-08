import React from "react";
import Header from "./Header";
import "./App.css";
 
function App() {
  const myName = "Hemang";

  return (
    <div>
      {/* Functional component with props */}
      <Header title="This is my Header Component" />

      {/* Using className from CSS */}
      <h1 className="title">Welcome!</h1>

      {/* Inline styling + JS embedding */}
      <h1 style={{ color: "blue", fontSize: "20px" }}>
        Hello, {myName}!
      </h1>

      {/* Another className example */}
      <h1 className="title">Styled with CSS</h1>

      {/* Button with attribute + event */}
      <button onClick={() => alert("Button Clicked!")}>Click Me</button>

      {/* Form example with attributes */}
      <h2>Gender</h2>
      <label>
        <input type="radio" name="gender" defaultChecked /> Male
      </label>
      <label>
        <input type="radio" name="gender" /> Female
      </label>
      <label>
        <input type="radio" name="gender" /> Other
      </label>


      
    </div>
  );
}

export default App;
