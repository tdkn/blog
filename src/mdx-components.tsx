/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Scroll containers need keyboard focus for arrow-key scrolling. */

import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

import { Callout } from "~/components/callout";
import { CodeBlock } from "~/components/code-block";
import { Heading } from "~/components/heading";
import { Image } from "~/components/mdx-image";

const components = {
  Callout,
  Image,
  h2: (props: ComponentPropsWithoutRef<"h2">) => <Heading level={2} {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <Heading level={3} {...props} />,
  pre: CodeBlock,
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <section aria-label="表" className="overflow-x-auto" tabIndex={0}>
      <table {...props} />
    </section>
  ),
} satisfies MDXComponents;

export const useMDXComponents = (): MDXComponents => components;
