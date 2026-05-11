import { css } from "@emotion/css"
import { Button, type ButtonProps, type GlobalToken, theme } from "antd"

type VcButtonSize = "xs" | "sm" | "md" | "lg"
type VcButtonSizeProps = Record<VcButtonSize, number[]>

export type VcButtonProps = ButtonProps & {
	vcSize: VcButtonSize
}

const sizing: VcButtonSizeProps = {
	xs: [87, 24],
	sm: [118, 36],
	md: [140, 40],
	lg: [160, 46],
}

const calFontSize = (vcSize: VcButtonSize, token: GlobalToken) => {
	switch (vcSize) {
		case "xs":
			return 12
		case "sm":
			return token.fontSize
		case "md":
			return token.fontSize
		case "lg":
			return token.fontSizeLG
		default:
			return token.fontSize
	}
}

const useStyle = (vcSize: VcButtonSize) => {
	const { token } = theme.useToken()
	const [width, height] = sizing[vcSize]
	const fontSize = calFontSize(vcSize, token)

	return css`
    font-size: ${fontSize}px;
    width: ${width}px;
    height: ${height}px;
  `
}

export default function VcButton({ vcSize = "md", ...otherProps }: VcButtonProps) {
	const className = useStyle(vcSize)
	return (
		<Button className={className} {...otherProps}>
			{otherProps.children}
		</Button>
	)
}
