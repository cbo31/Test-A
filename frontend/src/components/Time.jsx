import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function Time() {
  const [time, setTime] = useState("");

  useEffect( () => {
    const fetchTime = async () => {
      try {
        const res = await fetch(`${API_URL}/time`);
        const data = await res.json();
        setTime(data.time);
      } catch (error) {
        console.log("error :", error);
      }
    }

    fetchTime();
  }, []);

  return(
    <div>
      <h1>Current Time</h1>
      <p>{time}</p>
    </div>
  )
};

export default Time 