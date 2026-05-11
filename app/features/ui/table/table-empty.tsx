import type { VcTableEmptyProps } from "./table.types"

function DefaultEmptyIcon() {
	return (
		<svg className="vc-table__empty-icon-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path
				d="M8 3.75h5.5L19.25 9.5V20a1.25 1.25 0 0 1-1.25 1.25H8A1.25 1.25 0 0 1 6.75 20V5A1.25 1.25 0 0 1 8 3.75Z"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<path d="M13.5 3.75V9.5h5.75" stroke="currentColor" strokeWidth="1.5" />
		</svg>
	)
}

function VcTableEmpty(props: VcTableEmptyProps) {
	const { colSpan, text = "No data to show", icon } = props

	return (
		<tr className="vc-table__empty-row">
			<td className="vc-table__empty-cell" colSpan={colSpan}>
				<div className="vc-table__empty">
					<div className="vc-table__empty-icon">{icon ?? <DefaultEmptyIcon />}</div>
					<div className="vc-table__empty-text">{text}</div>
				</div>
			</td>
		</tr>
	)
}

export { VcTableEmpty }
