import { useState, useEffect } from 'react';

function Time() {
  const [time, setTime] = useState("");

  useEffect( () => {
    const fetchTime = async () => {
      try {
        const res = await fetch("http://192.168.81.130:5000/time");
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