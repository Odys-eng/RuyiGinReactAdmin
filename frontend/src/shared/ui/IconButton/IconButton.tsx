import { Button, Tooltip } from 'antd'
import type { IconButtonProps } from './IconButton.types'

export function IconButton({ icon, label, tooltip = label, ...props }: IconButtonProps) {
  const button = <Button {...props} type={props.type ?? 'text'} icon={icon} aria-label={label} />
  return tooltip === false ? button : <Tooltip title={tooltip}>{button}</Tooltip>
}
