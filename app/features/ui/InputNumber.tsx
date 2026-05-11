import { InputNumber as AntdInputNumber, type InputNumberProps as AntdInputNumberProps } from "antd"

export type InputNumberProps = AntdInputNumberProps

export function InputNumber(props: InputNumberProps) {
	return <AntdInputNumber {...props} />
}
