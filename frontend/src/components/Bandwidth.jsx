import { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';

const API_URL = import.meta.env.VITE_API_URL;

function Bandwidth() {
  const [bandwidth, setBandwidth] = useState([]);

  useEffect( () => {
    const fetchBandwidth = async () => {
      try {
        const res = await fetch(`${API_URL}/bandwidth`);
        const data = await res.json();
        setBandwidth(data);
        console.log("bandwidth :", data);
      } catch (error) {
        console.log("error :", error);
      }
    };

    fetchBandwidth();
  }, []);

  return(
    <div>
      <h1>Bandwidth data :</h1>
      
      <ul>
        {bandwidth.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  )
}

export default Bandwidth