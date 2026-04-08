import { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';

function Bandwidth() {
  const [bandwidth, setBandwidth] = useState([]);

  useEffect( () => {
    const fetchBandwidth = async () => {
      try {
        const res = await fetch("http://192.168.81.130:5000/bandwidth");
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
      
      <Plot
        data={[
          {
            y: bandwidth,
            type: 'scatter',
          },
        ]}
        layout={{ width: 600, height: 400, title: 'Network Bandwidth' }}
      />
    </div>
  )
}

export default Bandwidth