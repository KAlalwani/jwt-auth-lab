import { useState, useEffect } from "react"
import { getAllUsers, toggleAdmin, deleteUser } from "../services/adminService"
import { useAuth } from "../context/AuthContext"

function AdminPage() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState("")

  const { user } = useAuth()

  async function loadUsers() {
    try {
      const response = await getAllUsers()
      setUsers(response)
    } catch (err) {
      setError("Could not load users")
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  async function handleToggle(userId) {
    try {
      await toggleAdmin(userId)
      loadUsers()
    } catch (err) {
      setError("Could not update user")
    }
  }

  async function handleDelete(userId) {
    try {
      await deleteUser(userId)
      loadUsers()
    } catch (err) {
      setError("Could not delete user")
    }
  }

  return (
    <div>
      <h1>Admin Page</h1>
      <p className="error">{error}</p>

      {users.map((oneUser) => (
        <div key={oneUser._id}>
          <h2>{oneUser.username}</h2>
          <p>Role: {oneUser.role}</p>

          {oneUser._id !== user._id ? (
            <>
              <button onClick={() => handleToggle(oneUser._id)}>
                {oneUser.role === "admin" ? "Remove Admin" : "Make Admin"}
              </button>
              <button onClick={() => handleDelete(oneUser._id)}>Delete</button>
            </>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export default AdminPage
