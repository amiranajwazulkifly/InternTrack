import type { HTMLAttributes } from "react";

import { cn } from "../../utils/cn";

function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("ui-card", className)} {...props} />;
}

export default Card;
