import { GETALLCOMMAND, GETONECOMMAND } from "../ActionsTypes/Commande"

const initialState = {
    commendes: [],
    userCommande: [],
};

const CommandeReducer = (state = initialState, action) => {
    switch (action.type) {
        case GETALLCOMMAND: return { ...state, commendes: action.payload };
        case GETONECOMMAND: return { ...state, userCommande: action.payload };
        default:
            return state;
    }
};

export default CommandeReducer