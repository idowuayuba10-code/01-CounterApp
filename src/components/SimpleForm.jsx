import React, { useState } from "react";

export default function SimpleForm() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState({});
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setData({ username });
        }}
      >
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {data.username && (
        <div>
          <p>hello {data.username}</p>
        </div>
      )}
      <hr />
    </div>
  );
}
