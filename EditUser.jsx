import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    age: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/users/${id}`)
      .then(res => setUser(res.data));
  }, [id]);

  const updateUser = async () => {
    await axios.put(`http://localhost:5000/api/users/${id}`, user);
    navigate("/");
  };

  return (
    <div>
      <h2>Edit User</h2>

      <input
        value={user.name}
        onChange={e => setUser({ ...user, name: e.target.value })}
        placeholder="Name"
      />

      <input
        value={user.email}
        onChange={e => setUser({ ...user, email: e.target.value })}
        placeholder="Email"
      />

      <input
        value={user.age}
        onChange={e => setUser({ ...user, age: e.target.value })}
        placeholder="Age"
      />

      <button onClick={updateUser}>Update</button>
    </div>
  );
}

export default EditUser;
