import { useState } from "react"
import { useNavigate } from "react-router"
import { createEntry } from "../../services/entriesService"

function CreateEntry() {
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    entryBody: "",
    isPublic: false,
  })

  const navigate = useNavigate()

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
      await createEntry(formData)
      navigate("/my-entries")
    } catch (err) {
      setError(err?.response?.data?.message)
    }
  }

  return (
    <div>
      <h1>Create Entry</h1>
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

        <button>Create</button>
      </form>
    </div>
  )
}

export default CreateEntry
