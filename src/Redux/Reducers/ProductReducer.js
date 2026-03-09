import { DECREMENT, GETALLPRODUCTS, GETONEPRODUCT, INCREMENT, UPDATEPRODUCTS, SET_LOADING } from "../ActionsTypes/ProductTypes"

const initialState = {
    products : [],
    product : {},
    errors : [],
    editproduct : {},
    count : 0,
    loading : false

}

const ProductReducer=(state = initialState, action)=>{
    switch (action.type) {

        case SET_LOADING : return {...state, loading : action.payload}

        case GETALLPRODUCTS : return {...state, products : action.payload, loading : false}
        
        case GETONEPRODUCT : return {...state, editproduct : action.payload}

        case UPDATEPRODUCTS: return {...state}

        case INCREMENT : return {...state, count : state.count + 1}

        case DECREMENT : return {...state, count : state.count - 1 }

        default: return state
    }
}

export default ProductReducer