import { InfoIcon, LightbulbIcon, OctagonAlertIcon, TriangleAlertIcon } from "lucide-react";
import type { ComponentPropsWithoutRef, FC } from "react";

import { cn } from "~/lib/utils";

const variants = {
  caution: {
    className: "bg-destructive-soft",
    icon: OctagonAlertIcon,
    label: "警告",
    labelClassName: "text-destructive",
  },
  note: {
    className: "bg-primary-soft",
    icon: InfoIcon,
    label: "メモ",
    labelClassName: "text-link",
  },
  tip: {
    className: "bg-success-soft",
    icon: LightbulbIcon,
    label: "ヒント",
    labelClassName: "text-success",
  },
  warning: {
    className: "bg-warning-soft",
    icon: TriangleAlertIcon,
    label: "注意",
    labelClassName: "text-warning",
  },
};

export type CalloutProps = ComponentPropsWithoutRef<"aside"> & {
  variant?: keyof typeof variants;
};

const Callout: FC<CalloutProps> = ({ children, className, variant = "note", ...otherProps }) => {
  const { className: variantClassName, icon: Icon, label, labelClassName } = variants[variant];

  return (
    <aside
      className={cn(
        "flex flex-col gap-1 rounded-lg p-4 text-base leading-[1.75] tracking-[0.01em] text-foreground",
        variantClassName,
        className,
      )}
      {...otherProps}
    >
      <p
        className={cn(
          "flex items-center gap-2 text-sm leading-[1.4] font-semibold",
          labelClassName,
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </p>
      <div>{children}</div>
    </aside>
  );
};

export { Callout };
