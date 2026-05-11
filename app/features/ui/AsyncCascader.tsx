import { Cascader as AntdCascader, type CascaderAutoProps as AntdCascaderProps } from "antd"
import type { DefaultOptionType } from "antd/es/cascader"
import React from "react"

export type CascaderProps = AntdCascaderProps & {
	maybeOptions: Promise<DefaultOptionType[]>
}

export function AsyncCascader(props: CascaderProps) {
	const { maybeOptions, ...rest } = props
	const values = React.use(maybeOptions)
	return <AntdCascader {...rest} options={values} />
}
