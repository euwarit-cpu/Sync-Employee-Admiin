import { ConfigProvider, Rate, type RateProps } from "antd"

export type TRateProps = RateProps & {
	margin?: number
	starColor?: string
	starSize?: number
}

export default function Rating(props: TRateProps) {
	const { value, count, disabled, margin, starColor, starSize } = props
	return (
		<ConfigProvider
			theme={{
				components: {
					Rate: {
						...(margin !== undefined ? { marginXS: margin } : {}),
						starColor: starColor ?? "#FFD700",
						starSize: starSize ?? 24,
					},
				},
			}}
		>
			<Rate value={value ?? 0} count={count ?? 5} disabled={disabled ?? false} />
		</ConfigProvider>
	)
}
