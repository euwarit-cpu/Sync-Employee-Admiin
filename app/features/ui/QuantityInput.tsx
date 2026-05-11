import { MinusOutlined, PlusOutlined } from "@ant-design/icons"
import { ConfigProvider, Input } from "antd"
import { useCallback, useEffect, useState } from "react"

export default function QuantityInput({
	initial = 1,
	min = 1,
	max,
	onChange,
}: {
	id?: string
	initial?: number
	min: number
	max: number
	buttonColor?: string
	onChange: (value: number) => void
}) {
	const clamp = useCallback(
		(v: number) => (typeof max === "number" ? Math.min(Math.max(min, v), max) : Math.max(min, v)),
		[min, max]
	)

	const [value, setValue] = useState<number>(clamp(initial))
	const [inputValue, setInputValue] = useState<string>(String(clamp(initial)))
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const n = clamp(initial)
		setValue(n)
		setInputValue(String(n))
	}, [initial, clamp])

	const setAndNotify = (v: number) => {
		const next = clamp(Math.trunc(v))
		setValue(next)
		setInputValue(String(next))
		onChange?.(next)
	}

	const decrease = () => setAndNotify(value - 1)
	const increase = () => setAndNotify(value + 1)

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const cleaned = e.target.value.replace(/[^\d]/g, "")
		setInputValue(cleaned)
	}

	const commitInput = () => {
		const parsed = inputValue === "" ? min : parseInt(inputValue, 10)
		if (Number.isNaN(parsed)) {
			setAndNotify(min)
		} else {
			setAndNotify(parsed)
		}
	}

	return (
		<ConfigProvider
			theme={{
				components: {
					Input: {
						borderRadius: 0,
					},
				},
			}}
		>
			<div className="inline-flex items-center">
				<button
					type="button"
					onClick={decrease}
					aria-label="Decrease quantity"
					className="w-12 h-10 flex items-center justify-center text-orange-500 border border-r-0 border-orange-500 bg-white"
				>
					<MinusOutlined />
				</button>

				<Input
					value={inputValue}
					onChange={handleInputChange}
					onBlur={commitInput}
					onPressEnter={commitInput}
					inputMode="numeric"
					pattern="[0-9]*"
					max={max}
					style={{
						width: 64,
						height: 40,
						background: "#FF7A35",
						color: "#fff",
						textAlign: "center" as const,
						fontWeight: 600,
						border: "none",
						padding: 0,
					}}
				/>

				<button
					type="button"
					onClick={increase}
					aria-label="Increase quantity"
					className="w-12 h-10 flex items-center justify-center text-orange-500 border border-l-0 border-orange-500 bg-white hover:bg-orange-50"
				>
					<PlusOutlined />
				</button>
			</div>
		</ConfigProvider>
	)
}
