import { Icon, type IconProps } from "./Icon";

export const PlusIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="9" y1="3.25" x2="9" y2="14.75" />
    <line x1="3.25" y1="9" x2="14.75" y2="9" />
  </Icon>
);
