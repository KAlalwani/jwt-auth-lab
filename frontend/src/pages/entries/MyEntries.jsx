import { useState, useEffect } from "react"
import { getMyEntries } from "../../services/entriesService"

function MyEntries() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadEntries() {
    try {
      const response = await getMyEntries()
      setEntries(response)
    } catch (err) {
      setError("Could not load entries")
    }
    setLoading(false)
  }

  useEffect(() => {
    loadEntries()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>My Entries</h1>
      {entries.length === 0 ? <p>No Entries made yet</p> : null}

      {entries.map((oneEntry) => (
        <div key={oneEntry._id}>
          <h2>{oneEntry.title}</h2>
          <p>{oneEntry.entryBody}</p>
          <p>{oneEntry.isPublic ? "Public" : "Private"}</p>
        </div>
      ))}
    </div>
  )
}

export default MyEntries
