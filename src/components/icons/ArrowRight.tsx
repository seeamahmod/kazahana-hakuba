import { Icon, type IconProps } from "./Icon";

export const ArrowRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="15.25" y1="9" x2="2.75" y2="9" />
    <polyline points="11 4.75 15.25 9 11 13.25" />
  </Icon>
);
