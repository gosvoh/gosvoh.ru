"use client";

import type { ComponentProps } from "react";

export default function ProjectLink({
  sequence,
  ...props
}: ComponentProps<"a"> & { sequence?: string[] }) {
  if (!props.href?.startsWith("/projects/")) return <a {...props} />;
  return (
    <a
      {...props}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        history.pushState(
          { projectDialog: true, sequence },
          "",
          event.currentTarget.href,
        );
      }}
    />
  );
}
