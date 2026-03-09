import { useEffect, useState } from "react";
import { Card, Button, Modal, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {DeleteProduct,GetOneProduct as fetchOneProduct,} from "../Redux/Actions/ProductActions";
import { currentUser } from "../Redux/Actions/UserActions";
import { updatePanier } from "../Redux/Actions/PanierAction";


const GetOneProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) dispatch(fetchOneProduct(id));
    dispatch(currentUser());
  }, [dispatch, id]);

  const product = useSelector(
    (state) => state.ProductReducer.editproduct
  );

  const user = useSelector(
    (state) => state.UserReducer.user
  );

  if (!product)
    return <h3 className="loading">Loading product...</h3>;

  return (
    <Container className="one-product-container">
      <Card className="product-details-card">
        <Row>
          <Col md={6} className="image-section">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
          </Col>

          <Col md={6} className="info-section">
            <h2>{product.name}</h2>
            <h4 className="price">{product.prix} DT</h4>

            <p className="description">
              {product.description}
            </p>

            <div className="quantity-box">
              <Button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
                -
              </Button>

              <span>{quantity}</span>

              <Button
                onClick={() => setQuantity(quantity + 1)}>
                +
              </Button>
            </div>

            <div className="product-actions">
              <Button className="add-btn" onClick={() =>  dispatch(updatePanier(user._id,{quantity,price:quantity * product.prix,product: product._id,local: "add",}, navigate
)
                  )
                }
              >
                Add To Panier
              </Button>

              {user?.role === 'admin' && (
                <>
                  <Link to={`/EditProduct/${product._id}`}>
                    <Button className="edit-btn">
                      Edit
                    </Button>
                  </Link>

                  <Button
                    className="delete-btn" 
                    variant="danger"
                    onClick={() => setShowModal(true)}
                  >
                    Delete
                  </Button>
                </>
              )}
            </div>
          </Col>
        </Row>
      </Card>

      <Modal
        centered
        show={showModal}
        onHide={() => setShowModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Delete Product
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to delete this product?
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              dispatch(
                DeleteProduct(
                  product._id,
                  navigate
                )
              )
            }
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default GetOneProduct;