import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getEntries, deleteEntry } from "../../services/entriesService"
import { useAuth } from "../../context/AuthContext"

function EntriesList() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const { user } = useAuth()

  async function loadEntries() {
    try {
      const response = await getEntries()
      setEntries(response)
    } catch (err) {
      setError("Could not load entries")
    }
    setLoading(false)
  }

  useEffect(() => {
    loadEntries()
  }, [])

  async function handleDelete(entryId) {
    try {
      await deleteEntry(entryId)
      loadEntries()
    } catch (err) {
      setError("Could not delete entry")
    }
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>All Entries</h1>
      {entries.length === 0 ? <p>No Entries made yet</p> : null}

      {entries.map((oneEntry) => (
        <div key={oneEntry._id}>
          <h2>{oneEntry.title}</h2>
          <p>{oneEntry.entryBody}</p>

          {user && user._id === oneEntry.owner ? (
            <>
              <Link to={`/entries/${oneEntry._id}/edit`}>
                <button>Edit</button>
              </Link>
              <button onClick={() => handleDelete(oneEntry._id)}>Delete</button>
            </>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export default EntriesList
