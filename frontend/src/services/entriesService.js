import api from "./api"

export async function getEntries() {
  const response = await api.get("/entries")
  return response.data
}

export async function getMyEntries() {
  const response = await api.get("/entries/my-entries")
  return response.data
}

export async function getEntryById(entryId) {
  const response = await api.get(`/entries/${entryId}`)
  return response.data
}

export async function createEntry(entryBody) {
  const response = await api.post("/entries", entryBody)
  return response.data
}

export async function updateEntry(entryId, entryBody) {
  const response = await api.put(`/entries/${entryId}`, entryBody)
  return response.data
}

export async function deleteEntry(entryId) {
  await api.delete(`/entries/${entryId}`)
}
