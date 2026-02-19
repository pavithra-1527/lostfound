import { useParams } from "react-router-dom";
import { useState } from "react";
import { getContact } from "../services/api";

function ItemDetails() {

  const { id } = useParams();

  const [contact, setContact] = useState(null);

  const handleContact = () => {

    getContact(id)
      .then(res => setContact(res.data))
      .catch(err => console.log(err));

  };

  return (

    <div className="container mt-4">

      <h2>Item Details</h2>

      <button
        className="btn btn-success"
        onClick={handleContact}
      >
        Contact Owner
      </button>

      {contact && (

        <div className="mt-3">

          <p>Name: {contact.name}</p>

          <p>Email: {contact.email}</p>

          <p>Phone: {contact.phone}</p>

        </div>

      )}

    </div>

  );
}

export default ItemDetails;
