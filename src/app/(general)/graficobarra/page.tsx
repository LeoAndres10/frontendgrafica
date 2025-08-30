'use client'
import { fetchConteoTipoMoneda } from '@/app/Services/Api'
import React, { useEffect, useState } from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { error } from 'console';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
export default function Page() {
  const [charData,setCharData] = useState({

    labels:[],
    datasets:[{
    label:'',
    data: [],
    backgroundColor:[]
    }]
  });
  
  useEffect(()=>{
    fetchConteoTipoMoneda()
    .then(data =>{

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const monedalabel= data.data.map((item:any) => item.valueCurrency);
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
         const conteo= data.data.map((item:any) => item.TipoMoneda);

         setCharData({
            labels:monedalabel,
            datasets:[{
                label:'Conteo de productos por tipo de moneda',
                data:conteo,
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
    .catch((error)=> alert('Ocurrio un error en el servicio' + error));
  },[]);
    return (
    <div>
        {
            charData ? (
                <div>
                    <h5>Grafico de Barras</h5>
                    <Bar data={charData}></Bar>
                </div>
            )
            :
            <p>Cargando Info</p>

        }
        </div>
  )
}
