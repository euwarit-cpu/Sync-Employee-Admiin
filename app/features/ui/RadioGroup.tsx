import { type RadioGroupProps as AntdRadioGroupProps, Radio as AntRadio } from "antd"

type Options<T> = {
	value: T
	label: T
}

type RadioGroupProps = AntdRadioGroupProps & {
	options?: Options<string>[]
}

export function RadioGroup(props: RadioGroupProps) {
	const { options, ...rest } = props
	const typedOptions = options as Options<string>[] | undefined
	return (
		<AntRadio.Group {...rest}>
			{typedOptions?.map((option) => (
				<AntRadio key={option?.value} value={option?.value}>
					{option?.label}
				</AntRadio>
			))}
		</AntRadio.Group>
	)
}
