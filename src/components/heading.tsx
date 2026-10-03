import { HashIcon } from "lucide-react";
import { isValidElement } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { toHeadingId } from "~/lib/heading-id";

const getNodeText = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map((child: ReactNode) => getNodeText(child)).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getNodeText(node.props.children);
  }

  return "";
};

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  level: 2 | 3;
};

const Heading = ({ children, level, ...props }: HeadingProps) => {
  const Tag = level === 2 ? "h2" : "h3";
  const id = props.id ?? toHeadingId(getNodeText(children));

  return (
    <Tag className="group/heading relative" id={id} {...props}>
      <a
        aria-label="この見出しへのリンク"
        className="absolute top-[0.3em] -left-7 hidden rounded-sm text-subtle opacity-0 transition-opacity duration-120 ease-soft group-hover/heading:opacity-100 focus-visible:opacity-100 sm:block"
        data-heading-anchor=""
        href={`#${id}`}
      >
        <HashIcon aria-hidden="true" className="size-[18px]" />
      </a>
      {children}
    </Tag>
  );
};

export { Heading };
