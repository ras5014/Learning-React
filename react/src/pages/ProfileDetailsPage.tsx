
import { useParams } from "react-router";

export default function ProfileDetailsPage() {
  const params = useParams<{ profileId: string }>();
  return (
    <div>
        <h1>Hello! {params.profileId} </h1>
    </div>
  )
}
