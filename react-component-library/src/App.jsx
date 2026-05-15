import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";
import "./styling/components.css";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="container">
      <h1>React Components Library</h1>

      <Button text="Open Modal" onClick={() => setOpen(true)} />

      <Card
        title="Reusable Card"
        description="This is a reusable card component."
      />

      <Modal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}

export default App;
