import { Select as AntdAsyncSelect, type SelectProps as AntdAsyncSelectProps } from "antd"
import type { DefaultOptionType } from "antd/es/select"
import React from "react"

type SelectProps = AntdAsyncSelectProps & {
	maybeOptions: Promise<DefaultOptionType[]>
}

export function AsyncSelect(props: SelectProps) {
	const { maybeOptions, ...rest } = props
	const maybeValues = React.use(maybeOptions)

	return <AntdAsyncSelect {...rest} options={maybeValues} />
}
