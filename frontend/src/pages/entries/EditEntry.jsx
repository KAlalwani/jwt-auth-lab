import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { getEntryById, updateEntry } from "../../services/entriesService"

function EditEntry() {
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    entryBody: "",
    isPublic: false,
  })

  const navigate = useNavigate()
  const { entryId } = useParams()

  async function loadEntry() {
    try {
      const response = await getEntryById(entryId)
      setFormData(response)
    } catch (err) {
      setError(err?.response?.data?.message)
    }
  }

  useEffect(() => {
    loadEntry()
  }, [])

  function handleChange(event) {
    const { name, type, value, checked } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      await updateEntry(entryId, formData)
      navigate("/my-entries")
    } catch (err) {
      setError(err?.response?.data?.message)
    }
  }

  return (
    <div>
      <h1>Edit Entry</h1>
      <p className="error">{error}</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <br />
        <br />

        <label htmlFor="entryBody">Entry:</label>
        <textarea
          id="entryBody"
          name="entryBody"
          value={formData.entryBody}
          onChange={handleChange}
          maxLength={350}
        />

        <br />
        <br />

        <label htmlFor="isPublic">Public:</label>
        <input
          type="checkbox"
          id="isPublic"
          name="isPublic"
          checked={formData.isPublic}
          onChange={handleChange}
        />

        <br />
        <br />

        <button>Edit</button>
      </form>
    </div>
  )
}

export default EditEntry
