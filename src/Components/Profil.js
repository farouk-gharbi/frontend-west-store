import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { currentUser, deleteUser } from "../Redux/Actions/UserActions";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Button from "react-bootstrap/Button";
import { Link, useNavigate } from "react-router-dom";
import Modal from "react-bootstrap/Modal";

const Profil = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(currentUser());
  }, [dispatch]);

  const user = useSelector((state) => state.UserReducer.user);

  if (!user) {
    return (
      <div className="profile-container">
        <h3 style={{ color: "white" }}>Loading profile...</h3>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <Card className="profile-card">
        <Card.Body>
          <Card.Title id="User-Profile">
            👤 User Profile
          </Card.Title>
        </Card.Body>

        <ListGroup className="list-group-flush">
          <ListGroup.Item>
            Name: {user?.name}
          </ListGroup.Item>

          <ListGroup.Item>
            Email: {user?.email}
          </ListGroup.Item>
        </ListGroup>

        <Card.Body>
          <div className="profile-buttons">

            <Button
              as={Link}
              to={`/EditUser/${user._id}`}
              variant="outline-primary"
              className="edit-btn"
            >
              Edit Profile
            </Button>

            <Button
              variant="outline-danger"
              className="delete-btn"
              onClick={() => setShowModal(true)}
            >
              Delete Account
            </Button>

          </div>
        </Card.Body>
      </Card>

      <Modal
        centered
        show={showModal}
        onHide={() => setShowModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete Account</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to permanently delete your account?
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
            onClick={() => {
              setShowModal(false);
              dispatch(deleteUser(user._id, navigate));
            }}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Profil;