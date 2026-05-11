import { Link } from "react-router-dom"

function HomePage() {
	return (
		<div className="space-y-4">
			<div>Home Page</div>

			<Link to="/workbench">Go to Workbench</Link>
		</div>
	)
}

export default HomePage
