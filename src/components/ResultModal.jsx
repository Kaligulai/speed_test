import { useRef, useImperativeHandle } from "react";
import { createPortal } from "react-dom";

export default function ResultModal({ ref, time, remainingTime, onReset }) {
  const dialog = useRef(null);

  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (time * 1000)) * 100);


  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog ref={dialog} className="result-modal" onClose={onReset}>
      {userLost && <h2>You lost!</h2>}
      {!userLost && <h2>Your Score: {score}%</h2>}
      <p>The target time was: <strong>{time} seconds</strong></p>
      <p>
        You stopped the timer with{" "}
        <strong>{formattedRemainingTime} seconds remaining.</strong>
      </p>
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>, document.getElementById("modal")
  );
}
