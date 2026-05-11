export default function HydrateFallbackSpinner() {
	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-100">
			<div className="w-10 h-10 border-4 border-gray-300 border-t-4 border-t-blue-500 rounded-full animate-spin"></div>

			<style>{`
				@keyframes spin {
					0% { transform: rotate(0deg); }
					100% { transform: rotate(360deg); }
				}
			`}</style>
		</div>
	)
}
