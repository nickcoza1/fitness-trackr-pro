import { useQuery } from "@tanstack/react-query"
import ActivityList from "./ActivityList"

const BASE = import.meta.env.VITE_API

async function fetchActivities() {
  const res = await fetch(`${BASE}/activities`)
  if (!res.ok) throw new Error("Failed to load activities")
  const data = await res.json()
  return data
}

export default function ActivitiesPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["activities"],
    queryFn: fetchActivities,
  })

  if (isLoading) return <p>Loading…</p>
  if (error) return <p>Could not fetch activities.</p>

  return (
    <section>
      <h2>Activities</h2>
      <ActivityList activities={data} />
    </section>
  )
}
