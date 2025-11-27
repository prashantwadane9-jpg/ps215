import React, { useState, useEffect } from "react";

export default function Pra() {
  const [text, setText] = useState("");
  const [length, setLength] = useState(0);

  useEffect(() => {
    setLength(text.length);
  }, [text]);

  return (
    <>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setText(e.target.value)}
      />
      <h2>Length: {length}</h2>
  </>
  );
}