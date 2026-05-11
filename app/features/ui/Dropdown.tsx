import clsx from "clsx"
import { Check, ChevronDown } from "lucide-react"
import type { ButtonHTMLAttributes, ReactNode } from "react"
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react"

export type DropdownTheme = "light" | "dark"
export type DropdownCheckMode = "none" | "checkmark" | "checkbox-start" | "checkbox-end"
export type DropdownOptionState = "default" | "hover" | "active" | "disabled"
export type DropdownValue = string | string[]

export type DropdownOption = {
	value: string
	label: ReactNode
	disabled?: boolean
	state?: DropdownOptionState
}

export interface DropdownProps {
	options: DropdownOption[]
	value?: DropdownValue
	defaultValue?: DropdownValue
	multiple?: boolean
	checkMode?: DropdownCheckMode
	theme?: DropdownTheme
	placeholder?: ReactNode
	disabled?: boolean
	open?: boolean
	defaultOpen?: boolean
	panelOnly?: boolean
	ariaLabel?: string
	className?: string
	panelClassName?: string
	triggerClassName?: string
	triggerProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "disabled">
	onOpenChange?: (open: boolean) => void
	onValueChange?: (value: DropdownValue, option: DropdownOption) => void
}

const isCheckboxMode = (checkMode: DropdownCheckMode) => checkMode === "checkbox-start" || checkMode === "checkbox-end"

const getSelectedValues = (value: DropdownValue | undefined) => {
	if (Array.isArray(value)) return value
	if (value) return [value]
	return []
}

function Dropdown(props: DropdownProps) {
	const {
		options,
		value,
		defaultValue,
		multiple = false,
		checkMode = "checkmark",
		theme = "light",
		placeholder = "Select option",
		disabled = false,
		open,
		defaultOpen = false,
		panelOnly = false,
		ariaLabel = "Dropdown options",
		className,
		panelClassName,
		triggerClassName,
		triggerProps,
		onOpenChange,
		onValueChange,
	} = props

	const generatedId = useId()
	const dropdownRef = useRef<HTMLDivElement | null>(null)
	const isValueControlled = value !== undefined
	const isOpenControlled = open !== undefined
	const [internalValue, setInternalValue] = useState<DropdownValue>(defaultValue ?? (multiple ? [] : ""))
	const [internalOpen, setInternalOpen] = useState(defaultOpen)

	const selectedValues = getSelectedValues(isValueControlled ? value : internalValue)
	const setDropdownOpen = useCallback(
		(nextOpen: boolean) => {
			if (!isOpenControlled) {
				setInternalOpen(nextOpen)
			}

			onOpenChange?.(nextOpen)
		},
		[isOpenControlled, onOpenChange]
	)
	const selectedLabel = useMemo(() => {
		const selectedOptions = options.filter((option) => selectedValues.includes(option.value))

		if (selectedOptions.length === 0) return placeholder
		if (!multiple) return selectedOptions[0]?.label ?? placeholder

		return `${selectedOptions.length} selected`
	}, [multiple, options, placeholder, selectedValues])

	const currentOpen = panelOnly || (isOpenControlled ? open : internalOpen)

	useEffect(() => {
		if (panelOnly || !currentOpen) return

		const handlePointerDown = (event: PointerEvent) => {
			if (!dropdownRef.current?.contains(event.target as Node)) {
				setDropdownOpen(false)
			}
		}

		document.addEventListener("pointerdown", handlePointerDown)

		return () => document.removeEventListener("pointerdown", handlePointerDown)
	}, [currentOpen, panelOnly, setDropdownOpen])

	const handleOptionClick = (option: DropdownOption) => {
		if (disabled || option.disabled || option.state === "disabled") return

		const nextValue = multiple
			? selectedValues.includes(option.value)
				? selectedValues.filter((selectedValue) => selectedValue !== option.value)
				: [...selectedValues, option.value]
			: option.value

		if (!isValueControlled) {
			setInternalValue(nextValue)
		}

		onValueChange?.(nextValue, option)

		if (!multiple && !panelOnly) {
			setDropdownOpen(false)
		}
	}

	return (
		<div
			ref={dropdownRef}
			className={clsx(
				"vc-dropdown",
				`vc-dropdown--${theme}`,
				panelOnly && "vc-dropdown--panel-only",
				disabled && "vc-dropdown--disabled",
				className
			)}
			data-theme={theme}
		>
			{panelOnly ? null : (
				<button
					{...triggerProps}
					type="button"
					className={clsx("vc-dropdown__trigger", triggerClassName)}
					disabled={disabled}
					aria-haspopup="listbox"
					aria-expanded={currentOpen}
					aria-controls={generatedId}
					onClick={(event) => {
						triggerProps?.onClick?.(event)
						setDropdownOpen(!currentOpen)
					}}
				>
					<span className="vc-dropdown__trigger-label">{selectedLabel}</span>
					<ChevronDown className="vc-dropdown__trigger-icon" aria-hidden="true" />
				</button>
			)}

			{currentOpen ? (
				<div
					id={generatedId}
					className={clsx("vc-dropdown__panel", panelClassName)}
					role="listbox"
					aria-label={ariaLabel}
				>
					{options.map((option) => {
						const isSelected = selectedValues.includes(option.value)
						const optionState = option.disabled ? "disabled" : option.state
						const optionClassName = clsx(
							"vc-dropdown__option",
							isSelected && "is-selected",
							optionState && `is-${optionState}`,
							isCheckboxMode(checkMode) && "vc-dropdown__option--checkbox",
							checkMode === "checkbox-end" && "vc-dropdown__option--checkbox-end"
						)

						return (
							<button
								key={option.value}
								type="button"
								className={optionClassName}
								role="option"
								aria-selected={isSelected}
								disabled={disabled || option.disabled || option.state === "disabled"}
								onClick={() => handleOptionClick(option)}
							>
								{checkMode === "checkbox-start" ? (
									<span className="vc-dropdown__checkbox" aria-hidden="true">
										{isSelected ? <Check className="vc-dropdown__checkbox-icon" /> : null}
									</span>
								) : null}

								<span className="vc-dropdown__option-label">{option.label}</span>

								{checkMode === "checkmark" ? (
									<span className="vc-dropdown__checkmark" aria-hidden="true">
										{isSelected ? <Check className="vc-dropdown__checkmark-icon" /> : null}
									</span>
								) : null}

								{checkMode === "checkbox-end" ? (
									<span className="vc-dropdown__checkbox" aria-hidden="true">
										{isSelected ? <Check className="vc-dropdown__checkbox-icon" /> : null}
									</span>
								) : null}
							</button>
						)
					})}
				</div>
			) : null}
		</div>
	)
}

export { Dropdown }
export default Dropdown
