import type { Path, PluginConfig, TElement, TRange } from "platejs";

import { createTPlatePlugin } from "platejs/react";

import { MyAElement } from "@/components/ui/my-a-node";
import { MyAPopup } from "@/components/ui/my-a-popup";

export type TMyAElement = TElement & {
  type: "my-a";
  value: string;
};

type MyAOptions = {
  draft: string;
  editingPath: Path | null;
  open: boolean;
  targetRange: TRange | null;
};

type MyAConfig = PluginConfig<"my-a", MyAOptions>;

const closedOptions: MyAOptions = {
  draft: "",
  editingPath: null,
  open: false,
  targetRange: null,
};

export const MyAPlugin = createTPlatePlugin<MyAConfig>({
  key: "my-a",
  node: {
    isElement: true,
    isInline: true,
  },
  options: closedOptions,
})
  .extendTransforms(({ editor, getOptions, setOptions }) => ({
    close: () => {
      setOptions(closedOptions);
      editor.tf.focus();
    },
    openCreate: () => {
      if (!editor.selection) return;

      setOptions({
        draft: "",
        editingPath: null,
        open: true,
        targetRange: editor.selection,
      });
    },
    openEdit: (path: Path, element: TMyAElement) => {
      setOptions({
        draft: element.value,
        editingPath: path,
        open: true,
        targetRange: null,
      });
    },
    save: (value: string) => {
      const normalizedValue = value.trim();
      const { editingPath, targetRange } = getOptions();

      if (!normalizedValue) return;

      if (editingPath) {
        editor.tf.setNodes({ value: normalizedValue }, { at: editingPath });
      } else if (targetRange) {
        editor.tf.select(targetRange);

        if (editor.api.isCollapsed()) {
          editor.tf.insertNodes({
            children: [{ text: normalizedValue }],
            type: "my-a",
            value: normalizedValue,
          });
        } else {
          editor.tf.wrapNodes(
            {
              children: [],
              type: "my-a",
              value: normalizedValue,
            },
            { at: targetRange, split: true },
          );
        }
      }

      setOptions(closedOptions);
      editor.tf.focus();
    },
  }))
  .configure({
    render: {
      afterEditable: MyAPopup,
      node: MyAElement,
    },
  });

export const MyAKit = [MyAPlugin];
