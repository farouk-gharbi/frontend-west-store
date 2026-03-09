import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CardCommande from "../Components/CardCommande";
import { GetUserCommande } from "../Redux/Actions/Commande";

const UserCommande = () => {

  const dispatch = useDispatch();

  const commandes = useSelector(
    (state) => state.CommandeReducer.userCommande
  );

  const user = useSelector(
    (state) => state.UserReducer.user
  );

  useEffect(() => {
    if (user?._id) {
      dispatch(GetUserCommande(user._id));
    }
  }, [dispatch, user]);

  const hasAccepted = commandes && commandes.some(c => c.status === "Accepted");

  return (
    <>
      {hasAccepted && (
        <div style={{ textAlign: 'center', margin: '20px 0', color: 'green', fontWeight: 600 }}>
          Votre commande est acceptée
        </div>
      )}
      <div
        style={{display: "flex",gap: "20px",flexWrap: "wrap",justifyContent: "center",marginTop: "30px",}}>
        {commandes && commandes.length > 0 ? (
          commandes.map((el) => (
            <CardCommande key={el._id} el={el} />
          ))
        ) : (
          <h3 id="commandes">No commandes found</h3>
        )}
      </div>
    </>
  );
};

export default UserCommande;
