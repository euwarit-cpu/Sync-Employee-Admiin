import { Select as AntdSelect, type SelectProps as AntdSelectProps } from "antd"

type SelectProps = AntdSelectProps

export function Select(props: SelectProps) {
	const { ...rest } = props

	return <AntdSelect {...rest} />
}
