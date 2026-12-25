import { Icon, type IconProps } from "./Icon";

export const SnowflakeIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="9" y1="1.75" x2="9" y2="16.25" />
    <polyline points="7 3 9 5 11 3" />
    <polyline points="7 15 9 13 11 15" />
    <line x1="2.721" y1="5.375" x2="15.279" y2="12.625" />
    <polyline points="2.804 7.732 5.536 7 4.804 4.268" />
    <polyline points="13.196 13.732 12.464 11 15.196 10.268" />
    <line x1="2.721" y1="12.625" x2="15.279" y2="5.375" />
    <polyline points="4.804 13.732 5.536 11 2.804 10.268" />
    <polyline points="15.196 7.732 12.464 7 13.196 4.268" />
  </Icon>
);
