import { PlusOutlined } from "@ant-design/icons"
import {
	Input as AntdInput,
	Checkbox,
	Col,
	ColorPicker,
	DatePicker,
	Form,
	InputNumber,
	Rate,
	Row,
	Slider,
	Spin,
	Switch,
	TreeSelect,
	Upload,
} from "antd"
import type { DefaultOptionType } from "antd/es/cascader"
import React, { useState } from "react"
import { FormItem } from "react-hook-form-antd"
import { useFetcher } from "react-router"
import { useRemixForm } from "remix-hook-form"
import { AsyncCascader, AsyncSelect, Button, Input, RadioGroup, Select } from "@/features/ui"

const { RangePicker } = DatePicker
const { TextArea } = AntdInput

const normFile = (e: any) => {
	if (Array.isArray(e)) {
		return e
	}
	return e?.fileList
}
export async function clientLoader() {
	const selectProgram = new Promise((resolve) => {
		setTimeout(() => {
			resolve([
				{ label: "Async Option 1", value: "async option1" },
				{ label: "Async Option 2", value: "async option2" },
			] as DefaultOptionType[])
		}, 2000)
	})

	const cascaderProgram = new Promise((resolve) => {
		setTimeout(() => {
			resolve([
				{
					value: "zhejiang",
					label: "Zhejiang",
					children: [
						{
							value: "hangzhou",
							label: "Hangzhou",
						},
					],
				},
			] as DefaultOptionType[])
		}, 2000)
	})

	const [cascaderOptions, selectOptions] = await Promise.all([selectProgram, cascaderProgram])

	return { cascaderOptions, selectOptions }
}

clientLoader.hydrate = true

import type { Route } from "./+types/form.page"

export async function clientAction({ request }: Route.ClientActionArgs) {
	const formData = await request.formData()
	const data = Object.fromEntries(formData)
	console.error("Form data received:", data)
}

function FormPage({ loaderData }: Route.ComponentProps) {
	const { cascaderOptions, selectOptions } = loaderData
	const fetcher = useFetcher()
	const [formData, setFormData] = useState<{
		[k: string]: any
	}>({
		disabled: false,
		radio: "",
		input: "",
		select: "",
		selectAsync: [],
		treeSelect: "",
		cascader: [],
		datePicker: null,
		rangePicker: null,
		inputNumber: null,
		textArea: "",
		switch: false,
		upload: [],
		slider: 0,
		colorPicker: "#000000",
		rate: 0,
	})
	const { control, setValue, getValues } = useRemixForm({
		values: { ...formData },
		resetOptions: { keepDirtyValues: true },
	})
	const [componentDisabled, setComponentDisabled] = useState<boolean>(false)

	const onSubmit = React.useCallback(
		(values: any) => {
			console.error(values)
			fetcher.submit(values, { method: "post", action: "/form" })
		},
		[fetcher]
	)

	const onSetFormData = React.useCallback((_changed: any, allValues: any) => {
		setFormData((prev) => ({ ...prev, ...allValues }))
	}, [])

	const onSelectAsyncChange = React.useCallback(
		(values: (string | number | null)[]) => {
			setValue("selectAsync", values)
		},
		[setValue]
	)

	const onSelectCascaderChange = React.useCallback(
		(values: (string | number | null)[]) => {
			setValue("cascader", values)
		},
		[setValue]
	)

	return (
		<div className="px-20 py-20">
			<Row>
				<Col span={12}>
					<Checkbox checked={componentDisabled} onChange={(e) => setComponentDisabled(e.target.checked)}>
						Form disabled
					</Checkbox>
					<Form
						labelCol={{ span: 10 }}
						wrapperCol={{ span: 20 }}
						layout="vertical"
						disabled={componentDisabled}
						style={{ maxWidth: 1024 }}
						onValuesChange={onSetFormData}
						onFinish={onSubmit}
					>
						<FormItem control={control} label="Checkbox" name="disabled" valuePropName="checked">
							<Checkbox>Checkbox</Checkbox>
						</FormItem>
						<FormItem control={control} label="Radio" name="radio">
							<RadioGroup
								options={[
									{ value: "apple", label: "Apple" },
									{ value: "pear", label: "Pear" },
								]}
							/>
						</FormItem>
						<FormItem control={control} label="Input" name="input">
							<Input />
						</FormItem>
						<FormItem control={control} label="Select" name="select">
							<Select
								allowClear
								options={[
									{ label: "Option 1", value: "option1" },
									{ label: "Option 2", value: "option2" },
								]}
							/>
						</FormItem>
						<FormItem
							control={control}
							label="Select Async"
							name="selectAsync"
							valuePropName="selectAsync"
							initialValue={[]}
							getValueFromEvent={(values: (string | number | null)[]) => values}
						>
							<React.Suspense fallback={<Spin />}>
								<AsyncSelect
									allowClear
									maybeOptions={selectOptions as Promise<DefaultOptionType[]>}
									onChange={onSelectAsyncChange}
								/>
							</React.Suspense>
						</FormItem>
						<FormItem control={control} label="TreeSelect" name="treeSelect">
							<TreeSelect
								treeData={[{ title: "Light", value: "light", children: [{ title: "Bamboo", value: "bamboo" }] }]}
							/>
						</FormItem>
						<FormItem control={control} label="Cascader" name="cascader" validateTrigger="onChange">
							<React.Suspense fallback={<Spin />}>
								<AsyncCascader
									maybeOptions={cascaderOptions as Promise<DefaultOptionType[]>}
									displayRender={(option) => <>{option.join(":")}</>}
									onChange={onSelectCascaderChange}
								/>
							</React.Suspense>
						</FormItem>
						<FormItem control={control} label="DatePicker" name="datePicker">
							<DatePicker />
						</FormItem>
						<FormItem control={control} label="RangePicker" name="rangePicker">
							<RangePicker />
						</FormItem>
						<FormItem control={control} label="InputNumber" name="inputNumber">
							<InputNumber />
						</FormItem>
						<FormItem control={control} label="TextArea" name="textArea">
							<TextArea rows={4} />
						</FormItem>
						<FormItem control={control} label="Switch" name="switch" valuePropName="checked">
							<Switch />
						</FormItem>
						<FormItem
							control={control}
							label="Upload"
							name="upload"
							valuePropName="fileList"
							getValueFromEvent={normFile}
						>
							<Upload action="/upload.do" listType="picture-card">
								<button style={{ color: "inherit", cursor: "inherit", border: 0, background: "none" }} type="button">
									<PlusOutlined />
									<div style={{ marginTop: 8 }}>Upload</div>
								</button>
							</Upload>
						</FormItem>
						<FormItem control={control} label="Slider" name="slider">
							<Slider />
						</FormItem>
						<FormItem control={control} label="ColorPicker" name="colorPicker">
							<ColorPicker />
						</FormItem>
						<FormItem control={control} label="Rate" name="rate">
							<Rate />
						</FormItem>

						<Form.Item>
							<Button className="uppercase" type="primary" htmlType="submit">
								submit
							</Button>
						</Form.Item>
					</Form>
				</Col>
				<Col span={12}>
					<div className="mt-6 p-4 bg-gray-50 rounded-lg">
						<h3 className="text-sm font-medium text-gray-700 mb-2">Form Values (Real-time)</h3>
						<pre className="text-xs text-gray-600 overflow-x-auto">{JSON.stringify(getValues(), null, 2)}</pre>
					</div>
				</Col>
			</Row>
		</div>
	)
}

export default FormPage
