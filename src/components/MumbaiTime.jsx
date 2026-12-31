import { useEffect, useState } from "react";

const MINUTE = 60_000;

// Always the time in Mumbai, wherever the visitor is
const clock = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});
const getTime = () => clock.format(new Date()).toLowerCase();

const MumbaiTime = () => {
  const [time, setTime] = useState(getTime);

  // Waits until the next full minute, so it changes together with real clocks
  useEffect(() => {
    let timer;
    const wait = () => {
      timer = setTimeout(() => {
        setTime(getTime());
        wait();
      }, MINUTE - (Date.now() % MINUTE));
    };
    wait();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <h2 className="font-body text-base tracking-normal text-muted">Mumbai time</h2>
      <p className="mt-2 whitespace-nowrap py-1.5 tabular-nums">{time}</p>
    </div>
  );
};

export default MumbaiTime;
