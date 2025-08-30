import axios from "axios";

const apiURL = "http://localhost:5000";

export async function fetchConteoTipoMoneda() {
    
    const response = await axios.get(`${apiURL}/conteo-tipo-moneda`);

    return response.data;
} 

export async function fetchSumaTipoProducto() {
    
    const response = await axios.get(`${apiURL}/suma-tipo-producto`);

    return response.data;
}

export async function fetchConteoProductoDisponible(idActive: string) {
    
    const response = await axios.get(`${apiURL}/conteo-producto-disponible/${idActive}`);

    return response.data;
}
