import React from "react";
import CounterApp from "./components/CounterApp";
import ToggleTextApp from "./components/ToggleTextApp";
import SimpleForm from "./components/SimpleForm";
import ColorChanger from "./components/ColorChanger";

export default function App() {
  return (
    <div>
      <CounterApp />
      <ToggleTextApp />
      <SimpleForm />
      <ColorChanger />
    </div>
  );
}
