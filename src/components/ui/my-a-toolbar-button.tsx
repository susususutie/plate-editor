import { SquareMousePointerIcon } from "lucide-react";
import { useEditorRef } from "platejs/react";

import { MyAPlugin } from "@/components/editor/plugins/my-a-kit";
import { ToolbarButton } from "@/components/ui/toolbar";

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
