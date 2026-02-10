import React, { useState } from "react";

export default function ToggleTextApp() {
  const [isVisible, setIsVisible] = useState(true);

  const Toggle = () => {
    setIsVisible(!isVisible);
  };
  return (
    <div>
      {isVisible && <h2>Hello World</h2>}
      
      <button onClick={Toggle}>{isVisible ? "Hide" : "Show"}</button>
      <hr />
    </div>
  );
}
