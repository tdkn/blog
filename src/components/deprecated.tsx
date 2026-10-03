import type { ComponentPropsWithoutRef } from "react";

import { Badge } from "~/components/ui/badge";

const Deprecated = ({ className }: ComponentPropsWithoutRef<"span">) => (
  <Badge className={className} variant="warning">
    Deprecated
  </Badge>
);

export { Deprecated };
