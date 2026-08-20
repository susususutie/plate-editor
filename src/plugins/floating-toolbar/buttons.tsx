import {
  BoldIcon,
  Code2Icon,
  ItalicIcon,
  StrikethroughIcon,
  UnderlineIcon,
  WandSparklesIcon,
} from "lucide-react";
import { KEYS } from "platejs";
import { useEditorReadOnly } from "platejs/react";

import { AIFloatingToolbarButton } from "@/plugins/ai/floating-toolbar-button";
import { MarkFloatingToolbarButton } from "@/plugins/basic-marks/floating-toolbar-button";
import { CommentFloatingToolbarButton } from "@/plugins/comment/floating-toolbar-button";
import { LinkFloatingToolbarButton } from "@/plugins/link/floating-toolbar-button";
import { InlineEquationFloatingToolbarButton } from "@/plugins/math/floating-toolbar-button";
import { SuggestionFloatingToolbarButton } from "@/plugins/suggestion/floating-toolbar-button";
import { MoreToolbarButton } from "@/editor/toolbar/more-button";
import { ToolbarGroup } from "@/components/toolbar";
import { TurnIntoToolbarButton } from "@/editor/toolbar/turn-into-button";

export function FloatingToolbarButtons() {
  const readOnly = useEditorReadOnly();

  return (
    <>
      {!readOnly && (
        <>
          <ToolbarGroup>
            <AIFloatingToolbarButton tooltip="AI commands">
              <WandSparklesIcon />
              Ask AI
            </AIFloatingToolbarButton>
          </ToolbarGroup>

          <ToolbarGroup>
            <TurnIntoToolbarButton />

            <MarkFloatingToolbarButton nodeType={KEYS.bold} tooltip="Bold (⌘+B)">
              <BoldIcon />
            </MarkFloatingToolbarButton>

            <MarkFloatingToolbarButton nodeType={KEYS.italic} tooltip="Italic (⌘+I)">
              <ItalicIcon />
            </MarkFloatingToolbarButton>

            <MarkFloatingToolbarButton nodeType={KEYS.underline} tooltip="Underline (⌘+U)">
              <UnderlineIcon />
            </MarkFloatingToolbarButton>

            <MarkFloatingToolbarButton
              nodeType={KEYS.strikethrough}
              tooltip="Strikethrough (⌘+⇧+M)"
            >
              <StrikethroughIcon />
            </MarkFloatingToolbarButton>

            <MarkFloatingToolbarButton nodeType={KEYS.code} tooltip="Code (⌘+E)">
              <Code2Icon />
            </MarkFloatingToolbarButton>

            <InlineEquationFloatingToolbarButton />

            <LinkFloatingToolbarButton />
          </ToolbarGroup>
        </>
      )}

      <ToolbarGroup>
        <CommentFloatingToolbarButton />
        <SuggestionFloatingToolbarButton />

        {!readOnly && <MoreToolbarButton />}
      </ToolbarGroup>
    </>
  );
}
