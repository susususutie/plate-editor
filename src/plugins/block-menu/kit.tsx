import { BlockMenuPlugin } from "@platejs/selection/react";

import { BlockContextMenu } from "./context-menu";

import { BlockSelectionKit } from "@/plugins/block-selection/kit";

export const BlockMenuKit = [
  ...BlockSelectionKit,
  BlockMenuPlugin.configure({
    render: { aboveEditable: BlockContextMenu },
  }),
];
