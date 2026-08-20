import type { PlateElementProps } from "platejs/react";

import { PlateElement, useEditorPlugin } from "platejs/react";

import { MyAPlugin, type TMyAElement } from "@/components/editor/plugins/my-a-kit";
import { cn } from "@/lib/utils";
import { inlineSuggestionVariants } from "@/lib/suggestion";

export function MyAElement(props: PlateElementProps<TMyAElement>) {
  const { editor, tf } = useEditorPlugin(MyAPlugin);

  return (
    <PlateElement
      {...props}
      as="span"
      className={cn(
        "cursor-pointer rounded-sm bg-emerald-100 px-1 text-emerald-950 underline decoration-emerald-500 underline-offset-4 dark:bg-emerald-950 dark:text-emerald-100",
        inlineSuggestionVariants(),
      )}
      attributes={{
        ...props.attributes,
        "data-my-a-value": props.element.value,
        onClick: () => {
          const path = editor.api.findPath(props.element);

          if (path) tf["my-a"].openEdit(path, props.element);
        },
      }}
    >
      {props.children}
    </PlateElement>
  );
}
