'use client'
import React, { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,PointElement, LineElement } from 'chart.js';
import { fetchConteoProductoDisponible } from '@/app/Services/Api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,PointElement, LineElement);

export default function Page() {

  const [charData, setCharData] = useState({
    labels: [],
    datasets: [{
      label: '',
      data: [],
      borderColor: '',
      backgroundColor:[]
    
    }]
  });

  useEffect(()=>{

    fetchConteoProductoDisponible("ACTIVE")
    .then(data=>{

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const labelStatus= data.data.map((item:any)=> `${item.status}`)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const disponibles= data.data.map((item:any)=> `${item.ConteoProductoDisponible}`);

      setCharData({
        labels:labelStatus,
        datasets:[{
          label:'Conteo De Producto Disponible',
          data:disponibles,
          borderColor:'rgba(112, 103, 22, 1)',
          backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ] as never
        }]
      })
    })
    .catch((error)=>alert("Ocurrio un error" + error))

  },[]);

  return (
    <div>


      {
        charData ? (
          <div>
            <h2>Grafico lineal/ Conteo de Productos Disponibles</h2>
            <Line data={charData}></Line>
          </div>
        )
        :
        (
          <p>Info Cargando</p>
        )

      }
    </div>
  )
}
