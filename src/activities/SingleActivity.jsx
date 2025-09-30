import { useParams, useNavigate } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"

const BASE = import.meta.env.VITE_API

async function fetchActivity(id) {
  const res = await fetch(`${BASE}/activities/${id}`)
  if (!res.ok) throw new Error("Failed to load activity")
  const data = await res.json()
  return data.activity ?? data
}

export default function SingleActivity() {
  const { activityId } = useParams()
  const navigate = useNavigate()

  const { data: activity, isLoading, error } = useQuery({
    queryKey: ["activity", activityId],
    queryFn: () => fetchActivity(activityId),
  })

  async function handleDelete() {
    const token = localStorage.getItem("token")
    if (!token) { alert("You must be logged in to delete."); return }
    const res = await fetch(`${BASE}/activities/${activityId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    })
    if (!res.ok) { alert("Delete failed."); return }
    navigate("/activities")
  }

  if (isLoading) return <p>Loading…</p>
  if (error) return <p>Could not load activity.</p>

  return (
    <section>
      <h2>{activity.name}</h2>
      <p>{activity.description}</p>
      {activity.creatorName && <p><em>by {activity.creatorName}</em></p>}
      <button onClick={handleDelete}>Delete Activity</button>
    </section>
  )
}
