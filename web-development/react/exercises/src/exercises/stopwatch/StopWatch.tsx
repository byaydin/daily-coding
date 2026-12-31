import './StopWatch.css';

import { useEffect, useState } from 'react';

interface Time {
  minutes: number;
  seconds: number;
  milliseconds: number;
}

function StopWatch() {
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const initialTime = {
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  };
  const [time, setTime] = useState<Time>(initialTime);
  const [startText, setStartText] = useState('Start');

  function padZero(time: number) {
    return (time < 10 ? '0' : '') + String(time);
  }

  function start() {
    if (isRunning) return;

    setStartTime(
      (prev) =>
        Date.now() -
        (time.minutes * 60000 + time.seconds * 1000 + time.milliseconds),
    );

    setIsRunning((prev) => true);
  }

  function stop() {
    if (!isRunning) return;

    setStartText((prev) => 'Resume');

    setIsRunning((prev) => false);
  }

  function reset() {
    stop();
    setStartText((prev) => 'Start');
    setTime((prev) => initialTime);
  }

  useEffect(() => {
    if (!isRunning) return;

    const elapsedTime = Date.now() - startTime;

    setTime((prev) => ({
      minutes: Math.floor(elapsedTime / 60000),
      seconds: Math.floor((elapsedTime % 60000) / 1000),
      milliseconds: elapsedTime % 1000,
    }));
  });

  return (
    <div className='stop-watch'>
      <div className='times-container'>
        <span className='time-box'>{padZero(time.minutes)}</span>
        <span className='time-box'>{padZero(time.seconds)}</span>
        <span className='time-box'>{padZero(time.milliseconds)}</span>
      </div>

      <div className='controls'>
        {isRunning ? (
          <button onClick={stop}>Stop</button>
        ) : (
          <button onClick={start}>{startText}</button>
        )}
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default StopWatch;
