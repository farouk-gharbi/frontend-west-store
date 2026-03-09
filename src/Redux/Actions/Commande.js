import axios from 'axios'
import { GETALLCOMMAND, GETONECOMMAND } from '../ActionsTypes/Commande'

const API_URL = process.env.REACT_APP_API_URL


export const addCommande=( navigate)=>async(dispatch)=>{
    try {
        console.log(localStorage.getItem('token'))
        await axios.get(`${API_URL}/api/commande/addcommande`,  {
            headers : {
                authorized : localStorage.getItem('token')
            }
        }
)
        
        dispatch(GetUserCommande())
        navigate('/UserCommande')
    } catch (error) {
        console.log(error.response.data)
    }
        
}

export const getallcommande=()=>async(dispatch)=>{
    try {
        const res = await axios.get(`${API_URL}/api/commande/getallcommande`) 
        dispatch({
            type: GETALLCOMMAND, 
            payload: res.data.commandes
        })
    } catch (error) {
        console.log(error)
    }
}

export const GetUserCommande=(id)=>async(dispatch)=>{
    try {
        const config = {
            headers: {
                authorized: localStorage.getItem('token'),
            },
        };
        const res = await axios.get(`${API_URL}/api/commande/commandeuser/${id}`, config);
        dispatch({
            type: GETONECOMMAND,
            payload: res.data.commandes,
        });
    } catch (error) {
        console.log(error);
    }
}

export const commandDelete =(id,navigate)=>async(dispatch)=>{
    try {
        await axios.delete(`${API_URL}/api/commande/deletecommande/${id}`)
        dispatch(getallcommande())
        navigate('/ListCommande')
    } catch (error) {
        console.log(error)
    }
}
export const acceptCommande = (id, navigate) => async (dispatch) => {
    try {
        const res = await axios.put(`${API_URL}/api/commande/acceptcommande/${id}`)
        dispatch(GetUserCommande())
        if (res.data.commande && res.data.commande.owner && res.data.commande.owner._id) {
            dispatch(GetUserCommande(res.data.commande.owner._id))
        }
        if (navigate) navigate('/UserCommande')
    } catch (error) {
        console.log(error)
    }
}

