import axios from 'axios'
import { GETUSERPANIER } from '../ActionsTypes/PanierTypes'

const API_URL = process.env.REACT_APP_API_URL


export const updatePanier=(id, panierData, navigate)=>async(dispatch)=>{
    try {
        console.log(panierData)
        await axios.put(`${API_URL}/api/panier/updatepanier/${id}`, panierData)
        dispatch(GetUserPanier())
       navigate('/ListPanier')
    } catch (error) {
        console.log(error)
    }
}

export const GetUserPanier=()=>async(dispatch)=>{
    try {
        
        const config = {
            headers : {
                authorized : localStorage.getItem('token')
            }
        }
        const res = await axios.get(`${API_URL}/api/panier/panieruser`, config)

        console.log(res.data)
            dispatch({ 
                type: GETUSERPANIER, payload: res.data.panier.items 
            })
        
    } catch (error) {
        console.log(error)
    }
}
export const deletePanier=(ownerId, navigate)=>async(dispatch)=>{
    try {
        const config = {
            headers: {
                authorized: localStorage.getItem('token')
            }
        };
      await axios.delete(`${API_URL}/api/panier/deletepanier/${ownerId}`, config);
        dispatch(GetUserPanier());

        navigate('/ListPanier');
    } catch (error) {
        console.log(error)
    }
}

export const deleteOnePanier=(ownerId, productId, navigate)=>async(dispatch)=>{
    try {
        const config = {
            headers: {
                authorized: localStorage.getItem('token')
            },
            data: { product: productId }
        };
      await axios.delete(`${API_URL}/api/panier/deleteonepanier/${ownerId}`, config);
        dispatch(GetUserPanier());

        navigate('/ListPanier');
    } catch (error) {
        console.log(error)
    }
}

