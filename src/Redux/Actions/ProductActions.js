import axios from 'axios'
import { handleError } from './ErrorActions'
import {  DECREMENT, GETALLPRODUCTS, GETONEPRODUCT, INCREMENT, SET_LOADING } from '../ActionsTypes/ProductTypes'

const API_URL = process.env.REACT_APP_API_URL


export const getAllProducts=()=>async(dispatch)=>{
    try {
        dispatch({ type: SET_LOADING, payload: true })
        const res = await axios.get(`${API_URL}/api/product/getAllProducts`)
        console.log(res.data)
        dispatch(
            {
                type : GETALLPRODUCTS,
                payload : res.data.products
            }
        )


    } catch (error) {
        dispatch({ type: SET_LOADING, payload: false })
        error.response?.data?.errors?.forEach(element => {
             dispatch(handleError(element.msg))
         });
    }
}
export const DeleteProduct=(id,navigate)=>async(dispatch)=>{
        try {
        await axios.delete(`${API_URL}/api/product/deleteProduct/${id}`)
        dispatch(getAllProducts())
        navigate('/productList')
    } catch (error) {
        console.log(error)
    }
}

export const addProduct=( newProduct, navigate)=>async(dispatch)=>{
     try {
        await axios.post(`${API_URL}/api/product/addProduct`, newProduct)

        dispatch(getAllProducts())
        navigate('/productList')
    } catch (error) {
        console.log(error)
    }
        
}

export const UpdateProduct=(id, newProduct, navigate)=>async(dispatch)=>{
    try {
        await axios.put(`${API_URL}/api/product/updateProduct/${id}`,  newProduct)
            dispatch(getAllProducts())
        navigate('/productList')
    } catch (error) {
        console.log(error)
           }
}
export const GetOneProduct=(id)=>async(dispatch)=>{
    try {
        const res = await axios.get(`${API_URL}/api/product/getOneProduct/${id}`)
        dispatch({ 
            type: GETONEPRODUCT, payload: res.data.product 
        })
    } catch (error) {
         error.response.data.errors.forEach(element => {
             dispatch(handleError(element.msg))
         });
       
    }
}
export const increment=()=>{
    return(
        {
            type : INCREMENT
        }
    )
}


export const decrement=()=>{
    return(
        {
            type : DECREMENT
        }
    )
}




