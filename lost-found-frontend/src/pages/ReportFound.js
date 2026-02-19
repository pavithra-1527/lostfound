import { useState } from "react";
import { reportFoundItem } from "../services/api";

function ReportFound() {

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

    reportFoundItem({
      ...item,
      status: "FOUND"
    })
    .then(() => alert("Found Item Reported"))
    .catch(err => console.log(err));

  };

  return (

    <div className="container mt-4">

      <h2>Report Found Item</h2>

      <input name="title"
        placeholder="Title"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <input name="description"
        placeholder="Description"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <input name="category"
        placeholder="Category"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <input name="location"
        placeholder="Location"
        className="form-control mt-2"
        onChange={handleChange}
      />

      <button
        className="btn btn-success mt-3"
        onClick={handleSubmit}
      >
        Submit
      </button>

    </div>

  );
}

export default ReportFound;
