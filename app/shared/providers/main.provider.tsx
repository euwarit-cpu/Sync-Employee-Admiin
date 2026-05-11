import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { App, ConfigProvider } from "antd"
import { antdConfig } from "../configs"
import { AppEnvProvider } from "."

type TProps = {
	children: React.ReactNode
}

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			staleTime: 1000 * 60 * 30, // 5 minutes
		},
		mutations: {
			retry: 1,
		},
	},
})

function MainProvider({ children }: TProps) {
	return (
		<AppEnvProvider>
			<ConfigProvider theme={antdConfig}>
				<App>
					<QueryClientProvider client={queryClient}>
						{children}
						<ReactQueryDevtools buttonPosition="bottom-right" />
					</QueryClientProvider>
				</App>
			</ConfigProvider>
		</AppEnvProvider>
	)
}

export { MainProvider, queryClient }
