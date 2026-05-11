import { InfoCircleFilled } from "@ant-design/icons"
import { css } from "@emotion/css"
import { Alert, type AlertProps, theme } from "antd"

type VcAlertType = "success" | "error" | "info" | "warning" | "primary"

type VcAlertProps = AlertProps & {
	vcType: VcAlertType
}

const useStyle = (type: VcAlertType) => {
	const { token } = theme.useToken()
	if (type === "primary") {
		return css`
			border-color: ${token.colorPrimary};
			background-color: #E6EEF6;
		`
	}

	return ""
}

const BbVcAlert: React.FC<VcAlertProps> = ({
	vcType,
	message,
	description,
	showIcon = true,
	closable = false,
	onClose,
	...rest
}) => {
	const { token } = theme.useToken()
	const classNames = useStyle(vcType)
	const type = vcType === "primary" ? "info" : vcType
	const isPrimary = vcType === "primary"
	const alertProps = {
		message,
		description,
		showIcon,
		closable,
		...rest,
		...(onClose && { onClose }),
	}

	if (isPrimary) {
		return (
			<Alert
				className={classNames}
				type={type}
				{...alertProps}
				icon={<InfoCircleFilled style={{ color: token.colorPrimary }} />}
			/>
		)
	}

	return <Alert className={classNames} type={type} {...alertProps} />
}

export { BbVcAlert }
