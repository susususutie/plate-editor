import { CursorOverlayPlugin } from "@platejs/selection/react";

import { CursorOverlay } from "./overlay";

export const CursorOverlayKit = [
  CursorOverlayPlugin.configure({
    render: {
      afterEditable: () => <CursorOverlay />,
    },
  }),
];
