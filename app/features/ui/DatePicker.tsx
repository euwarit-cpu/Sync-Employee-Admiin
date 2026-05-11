import { DatePicker as AntdDatePicker, type DatePickerProps as AntdDatePickerProps } from "antd"

export type DatePickerProps = AntdDatePickerProps

export function DatePicker(props: DatePickerProps) {
	return <AntdDatePicker {...props} />
}

export const RangePicker = AntdDatePicker.RangePicker
