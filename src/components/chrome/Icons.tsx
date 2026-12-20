import type { IconBaseProps } from "react-icons";
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiDownload,
} from "react-icons/fi";

type IconProps = Omit<IconBaseProps, "aria-hidden">;

const iconStyle = { flexShrink: 0 } as const;

export function IconDownload({ style, ...props }: IconProps) {
  return (
    <FiDownload
      {...props}
      style={{ ...iconStyle, ...style }}
      aria-hidden="true"
    />
  );
}

export function IconInternalArrow({ style, ...props }: IconProps) {
  return (
    <FiArrowRight
      {...props}
      style={{ ...iconStyle, ...style }}
      aria-hidden="true"
    />
  );
}

export function IconExternalArrow({ style, ...props }: IconProps) {
  return (
    <FiArrowUpRight
      {...props}
      style={{ ...iconStyle, ...style }}
      aria-hidden="true"
    />
  );
}

export function IconAnchorDown({ style, ...props }: IconProps) {
  return (
    <FiArrowDown
      {...props}
      style={{ ...iconStyle, ...style }}
      aria-hidden="true"
    />
  );
}
