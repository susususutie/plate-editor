import * as React from "react";
import { createPortal } from "react-dom";

import { useEditorPlugin, usePluginOption } from "platejs/react";

import { MyAPlugin } from "@/components/editor/plugins/my-a-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function MyAPopup() {
  const { setOption, tf } = useEditorPlugin(MyAPlugin);
  const draft = usePluginOption(MyAPlugin, "draft");
  const open = usePluginOption(MyAPlugin, "open");

  React.useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") tf["my-a"].close();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, tf]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/20 px-4 pt-[15vh]"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) tf["my-a"].close();
      }}
    >
      <form
        aria-label="Edit custom inline element"
        className="w-full max-w-sm rounded-md border bg-popover p-4 text-popover-foreground shadow-lg"
        data-plate-focus
        onSubmit={(event) => {
          event.preventDefault();
          tf["my-a"].save(draft);
        }}
      >
        <label className="mb-2 block font-medium text-sm" htmlFor="my-a-value">
          My A value
        </label>
        <Input
          autoFocus
          id="my-a-value"
          value={draft}
          onChange={(event) => setOption("draft", event.target.value)}
        />
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={() => tf["my-a"].close()} type="button" variant="outline">
            Cancel
          </Button>
          <Button disabled={!draft.trim()} type="submit">
            Save
          </Button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
