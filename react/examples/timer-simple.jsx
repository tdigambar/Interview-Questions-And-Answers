import { useState, useEffect } from 'react';

/**
 * Simple Timer Component
 * Minimal version with just Start/Stop/Reset functionality
 */
function SimpleTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    // Functional update: the interval never reads a stale `seconds`
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup runs on stop, reset and unmount
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div>
      <h2>
        Timer: <span role="timer">{seconds}</span> seconds
      </h2>
      <button type="button" onClick={() => setIsRunning(true)} disabled={isRunning}>
        Start
      </button>
      <button type="button" onClick={() => setIsRunning(false)} disabled={!isRunning}>
        Stop
      </button>
      <button
        type="button"
        onClick={() => {
          setIsRunning(false);
          setSeconds(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default SimpleTimer;
