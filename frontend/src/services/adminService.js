import api from "./api"

export async function getAllUsers() {
  const response = await api.get("/admin")
  return response.data
}

export async function toggleAdmin(userId) {
  const response = await api.post(`/admin/toggle-admin/${userId}`)
  return response.data
}

export async function deleteUser(userId) {
  const response = await api.post(`/admin/delete-user/${userId}`)
  return response.data
}
