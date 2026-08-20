import {
  BaselineIcon,
  BoldIcon,
  Code2Icon,
  HighlighterIcon,
  ItalicIcon,
  PaintBucketIcon,
  StrikethroughIcon,
  UnderlineIcon,
  WandSparklesIcon,
} from "lucide-react";
import { KEYS } from "platejs";
import { useEditorReadOnly } from "platejs/react";

import { LinkToolbarButton } from "@/plugins/link/toolbar-button";
import { MyAToolbarButton } from "@/plugins/my-a/toolbar-button";

import { AIToolbarButton } from "@/plugins/ai/toolbar-button";
import { AlignToolbarButton } from "@/plugins/align/toolbar-button";
import { CommentToolbarButton } from "@/plugins/comment/toolbar-button";
import { EmojiToolbarButton } from "@/plugins/emoji/toolbar-button";
import { ExportToolbarButton } from "@/editor/toolbar/export-button";
import { FontColorToolbarButton } from "@/plugins/font/color-toolbar-button";
import { FontSizeToolbarButton } from "@/plugins/font/size-toolbar-button";
import { RedoToolbarButton, UndoToolbarButton } from "@/editor/toolbar/history-button";
import { ImportToolbarButton } from "@/editor/toolbar/import-button";
import { IndentToolbarButton, OutdentToolbarButton } from "@/plugins/indent/toolbar-button";
import { InsertToolbarButton } from "@/editor/toolbar/insert-button";
import { LineHeightToolbarButton } from "@/plugins/line-height/toolbar-button";
import {
  BulletedListToolbarButton,
  NumberedListToolbarButton,
  TodoListToolbarButton,
} from "@/plugins/list/toolbar-button";
import { MarkToolbarButton } from "@/plugins/basic-marks/toolbar-button";
import { MediaToolbarButton } from "@/plugins/media/toolbar-button";
import { ModeToolbarButton } from "@/editor/toolbar/mode-button";
import { MoreToolbarButton } from "@/editor/toolbar/more-button";
import { TableToolbarButton } from "@/plugins/table/toolbar-button";
import { ToggleToolbarButton } from "@/plugins/toggle/toolbar-button";
import { ToolbarGroup } from "@/components/toolbar";
import { TurnIntoToolbarButton } from "@/editor/toolbar/turn-into-button";

export function FixedToolbarButtons() {
  const readOnly = useEditorReadOnly();

  return (
    <div className="flex w-full">
      {!readOnly && (
        <>
          <ToolbarGroup>
            <UndoToolbarButton />
            <RedoToolbarButton />
          </ToolbarGroup>

          <ToolbarGroup>
            <AIToolbarButton tooltip="AI commands">
              <WandSparklesIcon />
            </AIToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <ExportToolbarButton />

            <ImportToolbarButton />
          </ToolbarGroup>

          <ToolbarGroup>
            <InsertToolbarButton />
            <TurnIntoToolbarButton />
            <FontSizeToolbarButton />
          </ToolbarGroup>

          <ToolbarGroup>
            <MarkToolbarButton nodeType={KEYS.bold} tooltip="Bold (⌘+B)">
              <BoldIcon />
            </MarkToolbarButton>

            <MarkToolbarButton nodeType={KEYS.italic} tooltip="Italic (⌘+I)">
              <ItalicIcon />
            </MarkToolbarButton>

            <MarkToolbarButton nodeType={KEYS.underline} tooltip="Underline (⌘+U)">
              <UnderlineIcon />
            </MarkToolbarButton>

            <MarkToolbarButton nodeType={KEYS.strikethrough} tooltip="Strikethrough (⌘+⇧+M)">
              <StrikethroughIcon />
            </MarkToolbarButton>

            <MarkToolbarButton nodeType={KEYS.code} tooltip="Code (⌘+E)">
              <Code2Icon />
            </MarkToolbarButton>

            <FontColorToolbarButton nodeType={KEYS.color} tooltip="Text color">
              <BaselineIcon />
            </FontColorToolbarButton>

            <FontColorToolbarButton nodeType={KEYS.backgroundColor} tooltip="Background color">
              <PaintBucketIcon />
            </FontColorToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <AlignToolbarButton />

            <NumberedListToolbarButton />
            <BulletedListToolbarButton />
            <TodoListToolbarButton />
            <ToggleToolbarButton />
          </ToolbarGroup>

          <ToolbarGroup>
            <LinkToolbarButton />
            <MyAToolbarButton />
            <TableToolbarButton />
            <EmojiToolbarButton />
          </ToolbarGroup>

          <ToolbarGroup>
            <MediaToolbarButton nodeType={KEYS.img} />
            <MediaToolbarButton nodeType={KEYS.video} />
            <MediaToolbarButton nodeType={KEYS.audio} />
            <MediaToolbarButton nodeType={KEYS.file} />
          </ToolbarGroup>

          <ToolbarGroup>
            <LineHeightToolbarButton />
            <OutdentToolbarButton />
            <IndentToolbarButton />
          </ToolbarGroup>

          <ToolbarGroup>
            <MoreToolbarButton />
          </ToolbarGroup>
        </>
      )}

      <div className="grow" />

      <ToolbarGroup>
        <MarkToolbarButton nodeType={KEYS.highlight} tooltip="Highlight">
          <HighlighterIcon />
        </MarkToolbarButton>
        <CommentToolbarButton />
      </ToolbarGroup>

      <ToolbarGroup>
        <ModeToolbarButton />
      </ToolbarGroup>
    </div>
  );
}
