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

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const response = await axios.delete(
        `${process.env.REACT_APP_BACKEND_URL}/admin/user/${userId}`,
        { withCredentials: true }
      );
      if (response.data.success) {
        setUsers(users.filter((u) => u._id !== userId));
      } else {
        setError("Failed to delete user");
      }
    } catch (err) {
      console.error(err);
      setError("Error deleting user");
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
              <th>Role</th>
              <th>Verified</th>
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
                          <option value="shopowner">Shop Owner</option>
                        </select>
                      ) : (
                        user.role
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <select
                          className="form-select"
                          value={editedUser.isVerified}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              isVerified: e.target.value === "true",
                            })
                          }
                        >
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </select>
                      ) : user.isVerified ? (
                        <span className="badge bg-success">Yes</span>
                      ) : (
                        <span className="badge bg-danger">No</span>
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => handleSave(user._id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setEditingUserId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => handleEdit(user)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(user._id)}
                          >
                            Delete
                          </button>
                        </>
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
