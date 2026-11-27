import type { ExecutionRecord } from "../interfaces"

export default function RecentExecutions({ records }: { records: ExecutionRecord[] }) {
	if (records.length === 0) return null
	return (
		<section className="rl-panel">
			<div className="rl-panel-heading">
				Recent executions
				<span className="rl-meta">{records.length}</span>
			</div>
			<div className="rl-scroll">
				<table className="rl-table">
					<thead>
						<tr>
							<th>Result</th>
							<th>Job</th>
							<th className="rl-actions-col">Time</th>
						</tr>
					</thead>
					<tbody>
						{records.map((r) => (
							<tr key={r.id}>
								<td>
									<span className={`rl-pill ${r.status === "success" ? "success" : "failed"}`}>
										<span className={`rl-dot ${r.status === "success" ? "success" : "failed"}`} />
										{r.status === "success" ? "Success" : "Error"}
									</span>
								</td>
								<td>{r.name}</td>
								<td className="rl-actions-col rl-muted">{r.timestamp}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	)
}
