import { useState } from "react";
import { reportLostItem } from "../services/api";

function ReportLost() {

  const [item, setItem] = useState({
    title: "",
    description: "",
    category: "",
    location: ""
  });

  const handleChange = (e) => {

    setItem({
      ...item,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = () => {

    reportLostItem({
      ...item,
      status: "LOST"
    })
    .then(() => alert("Lost Item Reported"))
    .catch(err => console.log(err));

  };

  return (

    <div className="container mt-4">

      <h2>Report Lost Item</h2>

      <input
        name="title"
        placeholder="Title"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Description"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <input
        name="category"
        placeholder="Category"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Location"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <button
        className="btn btn-danger mt-3"
        onClick={handleSubmit}
      >
        Submit
      </button>

    </div>

  );
}

export default ReportLost;
