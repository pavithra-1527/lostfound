import { useState } from "react";
import { searchItems } from "../services/api";

function Search() {

  const [keyword, setKeyword] = useState("");
  const [items, setItems] = useState([]);

  const handleSearch = () => {

    searchItems(keyword)
      .then(res => setItems(res.data))
      .catch(err => console.log(err));

  };

  return (

    <div className="container mt-4">

      <h2>Search Items</h2>

      <input
        className="form-control"
        placeholder="Enter keyword"
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button
        className="btn btn-primary mt-2"
        onClick={handleSearch}
      >
        Search
      </button>

      {items.map(item => (

        <div key={item.id} className="card p-2 mt-2">

          {item.title}

        </div>

      ))}

    </div>

  );
}

export default Search;
