import React, { useEffect, useState } from "react";
import axios from "axios";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editedUser, setEditedUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/admin/all-users`,
        { withCredentials: true }
      );
      if (response.data.success) {
        setUsers(response.data.users);
      } else {
        setError("Failed to fetch users");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditingUserId(user._id);
    setEditedUser({ ...user });
  };

  const handleSave = async (userId) => {
    try {
      const response = await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}/admin/user/${userId}`,
        editedUser,
        { withCredentials: true }
      );
      if (response.data.success) {
        const updatedUsers = users.map((u) =>
          u._id === userId ? response.data.user : u
        );
        setUsers(updatedUsers);
        setEditingUserId(null);
      } else {
        setError("Failed to update user");
      }
    } catch (err) {
      console.error(err);
      setError("Error updating user");
    }
  };

  if (loading) return <div className="text-center mt-5">Loading users...</div>;
  if (error) return <div className="text-danger mt-5 text-center">{error}</div>;

  return (
    <div className="container py-4">
      <h2 className="mb-4">All Registered Users</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Phone No.</th>
              <th>Year</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user, index) => {
                const isEditing = editingUserId === user._id;
                return (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editedUser.name}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              name: e.target.value,
                            })
                          }
                          className="form-control"
                        />
                      ) : (
                        user.name
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editedUser.email}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              email: e.target.value,
                            })
                          }
                          className="form-control"
                        />
                      ) : (
                        user.email
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editedUser.department || ""}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              department: e.target.value,
                            })
                          }
                          className="form-control"
                        />
                      ) : (
                        user.department || "-"
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editedUser.phone || ""}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              phone: e.target.value,
                            })
                          }
                          className="form-control"
                        />
                      ) : (
                        user.phone || "-"
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editedUser.year || ""}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              year: e.target.value,
                            })
                          }
                          className="form-control"
                        />
                      ) : (
                        user.year || "-"
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <select
                          className="form-select"
                          value={editedUser.role}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              role: e.target.value,
                            })
                          }
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                          <option value="shopowner">shopowner</option>
                        </select>
                      ) : (
                        user.role
                      )}
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      {isEditing ? (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleSave(user._id)}
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleEdit(user)}
                        >
                          Edit
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
