import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import SignupPage from "./pages/auth/SignupPage"
import Homepage from "./pages/Homepage"
import SignInPage from "./pages/auth/SigninPage"
import Dashboard from "./pages/Dashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import IsAdmin from "./components/isAdmin"
import AdminPage from "./pages/AdminPage"
import MyEntries from "./pages/entries/MyEntries"
import EntriesList from "./pages/entries/EntriesList"
import CreateEntry from "./pages/entries/CreateEntry"
import EditEntry from "./pages/entries/EditEntry"
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/entries" element={<EntriesList />} />
        <Route
          path="/my-entries"
          element={
            <ProtectedRoute>
              <MyEntries />
            </ProtectedRoute>
          }
        />
        <Route
          path="/entries/create"
          element={
            <ProtectedRoute>
              <CreateEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/entries/:entryId/edit"
          element={
            <ProtectedRoute>
              <EditEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <IsAdmin>
              <AdminPage />
            </IsAdmin>
          }
        />
      </Routes>
    </div>
  )
}

export default App
