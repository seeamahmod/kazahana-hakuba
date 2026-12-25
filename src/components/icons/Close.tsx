import { Icon, type IconProps } from "./Icon";

export const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="14" y1="4" x2="4" y2="14" />
    <line x1="4" y1="4" x2="14" y2="14" />
  </Icon>
);
