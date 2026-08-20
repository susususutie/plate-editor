import { SquareMousePointerIcon } from "lucide-react";
import { useEditorRef } from "platejs/react";

import { ToolbarButton } from "@/components/toolbar";

import { MyAPlugin } from "./kit";

export function MyAToolbarButton() {
  const editor = useEditorRef();

  return (
    <ToolbarButton
      onClick={() => editor.getTransforms(MyAPlugin)["my-a"].openCreate()}
      onMouseDown={(event) => event.preventDefault()}
      data-plate-focus
      tooltip="Custom inline element"
    >
      <SquareMousePointerIcon />
    </ToolbarButton>
  );
}
