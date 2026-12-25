import { Icon, type IconProps } from "./Icon";

export const ArrowUpRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="14.25" y1="3.75" x2="3.75" y2="14.25" />
    <polyline points="8.24 3.75 14.25 3.75 14.25 9.76" />
  </Icon>
);
