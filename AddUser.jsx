import axios from "axios";
import { useState } from "react";

function AddUser() {
  const [user, setUser] = useState({ name: "", email: "", age: "" });

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/api/users", user);
    window.location.reload();
  };

  return (
    <>
      <input placeholder="Name" onChange={e => setUser({...user, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setUser({...user, email: e.target.value})}/>
      <input placeholder="Age" onChange={e => setUser({...user, age: e.target.value})}/>
      <button onClick={handleSubmit}>Add</button>
    </>
  );
}

export default AddUser;
