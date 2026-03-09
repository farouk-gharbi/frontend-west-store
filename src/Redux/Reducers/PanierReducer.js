import { GETUSERPANIER, UPDATEPANIER } from "../ActionsTypes/PanierTypes"


const initialState = {
    panier : []

}

const PanierReducer=(state = initialState, action)=>{
    switch (action.type) {

        case UPDATEPANIER : return {...state, panier : action.payload}
        
        case GETUSERPANIER : return {...state, panier : action.payload}


       

        default: return state
    }
}

export default PanierReducer