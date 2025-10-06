import { Protected } from "../components/protected"

const Dashboard = () => {
  return (
    <Protected onUnauthenticatedRedirectTo="/auth/signin">
      <div>Dashboard</div>
    </Protected>
  )
}

export default Dashboard
