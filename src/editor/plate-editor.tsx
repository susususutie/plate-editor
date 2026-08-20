import * as React from "react";

import type { Value } from "platejs";

import { Plate, usePlateEditor } from "platejs/react";

import { INITIAL_DISCUSSION_IDS } from "@/plugins/discussion/kit";

import { Editor, EditorContainer } from "./editable";
import { initialValue } from "./initial-value";
import { EditorKit } from "./kit";
import { loadEditorValue, saveEditorValue } from "./storage";

export function PlateEditor() {
  const pendingValueRef = React.useRef<Value | null>(null);
  const saveTimerRef = React.useRef<number | undefined>(undefined);
  const editor = usePlateEditor({
    plugins: EditorKit,
    value: async () => {
      try {
        return (await loadEditorValue(INITIAL_DISCUSSION_IDS)) ?? initialValue;
      } catch (error) {
        console.error("Failed to load the saved editor document", error);
        return initialValue;
      }
    },
  });

  const persistValue = React.useCallback((nextValue: Value) => {
    pendingValueRef.current = nextValue;
    window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      void saveEditorValue(nextValue).catch((error) => {
        console.error("Failed to save the editor document", error);
      });
    }, 400);
  }, []);

  React.useEffect(() => {
    return () => {
      window.clearTimeout(saveTimerRef.current);

      if (pendingValueRef.current) {
        void saveEditorValue(pendingValueRef.current).catch((error) => {
          console.error("Failed to save the editor document", error);
        });
      }
    };
  }, []);

  return (
    <Plate editor={editor} onValueChange={({ value }) => persistValue(value)}>
      <EditorContainer>
        <Editor variant="demo" />
      </EditorContainer>
    </Plate>
  );
}
