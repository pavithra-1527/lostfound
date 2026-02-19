import { useEffect, useState } from "react";
import { getAllItems } from "../services/api";
import { Link } from "react-router-dom";

function Home() {

  const [items, setItems] = useState([]);

  useEffect(() => {

    getAllItems()
      .then(res => setItems(res.data))
      .catch(err => console.log(err));

  }, []);

  return (

    <div className="container mt-4">

      <h2>All Items</h2>

      {items.map(item => (

        <div key={item.id} className="card p-3 mt-2">

          <h4>{item.title}</h4>

          <p>{item.description}</p>

          <p>Status: {item.status}</p>

          <Link
            to={`/item/${item.id}`}
            className="btn btn-primary"
          >
            View Details
          </Link>

        </div>

      ))}

    </div>

  );
}

export default Home;
