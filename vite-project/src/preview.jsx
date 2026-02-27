import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("OOP");
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const htmlCode = `
<!DOCTYPE html>
<html>
<head>
  <title>OOP Principles</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="tabs">
    <button>OOP</button>
    <button>HTML</button>
    <button>CSS</button>
  </div>

  <h1>OOP PRINCIPLE</h1>

  <h2>Inheritance</h2>
  <p>Allows a class to inherit from another class.</p>

  <h2>Abstraction</h2>
  <p>Hides implementation details.</p>

  <h2>Polymorphism</h2>
  <p>One interface, multiple implementations.</p>

  <h2>Encapsulation</h2>
  <p>Protects data inside a class.</p>
</body>
</html>
`;

  const cssCode = `
body {
  font-family: Arial;
  text-align: center;
}

.tabs {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

button {
  padding: 10px 20px;
  margin: 5px;
  cursor: pointer;
}

h1 {
  margin-top: 20px;
}

h2 {
  cursor: pointer;
  color: blue;
}
`;

  return (
    <div className="container">
      {/* Tabs */}
      <div className="tabs">
        <button onClick={() => setActiveTab("OOP")}>OOP</button>
        <button onClick={() => setActiveTab("HTML")}>HTML</button>
        <button onClick={() => setActiveTab("CSS")}>CSS</button>
      </div>

      {/* OOP TAB */}
      {activeTab === "OOP" && (
        <div className="content">
          <h1>OOP PRINCIPLE</h1>

          {["Inheritance", "Abstraction", "Polymorphism", "Encapsulation"].map(
            (item) => (
              <div key={item}>
                <h2 onClick={() => toggleSection(item)}>{item}</h2>
                {openSection === item && (
                  <p>
                    {item === "Inheritance" &&
                      "Inheritance allows a class to inherit properties and methods from another class."}
                    {item === "Abstraction" &&
                      "Abstraction hides complex implementation details and shows only essential features."}
                    {item === "Polymorphism" &&
                      "Polymorphism allows methods to behave differently depending on the object."}
                    {item === "Encapsulation" &&
                      "Encapsulation restricts direct access to data and protects it within a class."}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* HTML TAB */}
      {activeTab === "HTML" && (
        <pre className="code-block">{htmlCode}</pre>
      )}

      {/* CSS TAB */}
      {activeTab === "CSS" && (
        <pre className="code-block">{cssCode}</pre>
      )}
    </div>
  );
}

export default App;