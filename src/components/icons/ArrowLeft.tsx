import { Icon, type IconProps } from "./Icon";

export const ArrowLeftIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="2.75" y1="9" x2="15.25" y2="9" />
    <polyline points="7 13.25 2.75 9 7 4.75" />
  </Icon>
);
