import { useState, type FormEvent } from "react";

function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(`Booking request received for ${name} on ${date}.`);
  }

  return (
    <main>
      <h1>Online Booking Platform</h1>
      <p>Book your next appointment with us.</p>

      <form onSubmit={handleBooking}>
        <label>Your name</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label>Booking date</label>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />

        <button type="submit">Book now</button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}

export default App;
