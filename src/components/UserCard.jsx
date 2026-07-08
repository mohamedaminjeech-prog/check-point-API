import React from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const UserCard = ({ user }) => {
    const navigate=useNavigate()
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        variant="top"
        src="https://tse3.mm.bing.net/th/id/OIP.ui_ifJCuDjNUY8wsVOzvTAAAAA?r=0&w=300&h=319&rs=1&pid=ImgDetMain&o=7&rm=3"
      />
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>
          <strong>Username:</strong> {user.username}
        </Card.Text>
        <Card.Text>
          <strong>Email:</strong> {user.email}
        </Card.Text>
        <Card.Text>
          <strong>Phone:</strong> {user.phone}
        </Card.Text>
        <Button className="mt-3 d-block w-100"
          variant="primary"
          onClick={() => navigate(`/DonneUser/${user.id}`)}
        >
          More Details
        </Button>
      </Card.Body>
    </Card>
  );
};

export default UserCard;
