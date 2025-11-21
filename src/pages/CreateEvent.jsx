import { useState } from "react";
import "../styles/form.css";

export default function CreateEvent({ addEvent }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addEvent({
      title,
      description: desc,
      price,
      image,
    });

    setTitle("");
    setDesc("");
    setPrice("");
    setImage("");
  };

  return (
    <div className="form-container">
      <h2>Create New Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          rows="4"
          placeholder="Event Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Ticket Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}
