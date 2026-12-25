import { Icon, type IconProps } from "./Icon";

export const ClockIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="9" cy="9" r="7.25" />
    <polyline points="9 4.75 9 9 12.25 11.25" />
  </Icon>
);
