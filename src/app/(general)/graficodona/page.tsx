'use client'
import React, { useEffect, useState } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,ArcElement } from 'chart.js';
import { fetchSumaTipoProducto } from '@/app/Services/Api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,ArcElement);


export default function Page() {

  const [charData, setCharData]=useState({
    labels:[],
    datasets:[{
      data:[],
      backgroundColor:[],
      borderColor: '',
      fill: true
    }]
  });

   useEffect(()=>{
  fetchSumaTipoProducto()
  .then(data=>{

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const labelProducto= data.data.map((item:any)=> `${item.productType}`)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const suma= data.data.map((item:any)=> item.SumaProductType);

      setCharData({
        labels:labelProducto,
        datasets:[{
          data:suma,
          backgroundColor:[
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ]as never,
          borderColor: 'rgba(22, 41, 207, 0.2)',
          fill:true
        }]
      })

  })
    
  .catch(()=> alert('Ocurrio un error'))
  },[]);
  return (
    <div>

      {
        charData ? (
          <div>
            <h2>Grafico de Dona</h2>
            <Pie data={charData}></Pie>
          </div>
        )
        :
        (
          <p>Info Cargando...</p>
        )
      }

    </div>
  )
}
