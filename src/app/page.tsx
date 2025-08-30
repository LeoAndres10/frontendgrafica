import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
    <Link href='/graficobarra'>Ir al grafico de barra/ Conteo por tipo de Moneda</Link> <br />
     <Link href='/graficolineal'>Ir al grafico de Lineal/ Conteo de Productos Disponibles</Link> 

     <Link href='/graficodona'>Ir al grafico de Dona/  Suma tipo de Productos</Link> 
    </div>
  );
}
