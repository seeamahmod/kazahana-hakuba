import { Icon, type IconProps } from "./Icon";

export const MenuIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="2.25" y1="9" x2="15.75" y2="9" />
    <line x1="2.25" y1="3.75" x2="15.75" y2="3.75" />
    <line x1="2.25" y1="14.25" x2="15.75" y2="14.25" />
  </Icon>
);
