import { useState , useRef } from "react";

export default function Player() {
const nameInput = useRef(null);

  const [name, setName] = useState("");

  function handleClick(event) {
       setName( nameInput.current.value) ;
       nameInput.current.value = "";
  }
  return (
    <section id="player">
      <h2>Welcome {name || "unknown player"}</h2>
      <p>
        <input ref={nameInput} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
