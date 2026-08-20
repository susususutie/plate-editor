import { createPlatePlugin } from "platejs/react";

import { FloatingToolbar } from "./toolbar";
import { FloatingToolbarButtons } from "./buttons";

export const FloatingToolbarKit = [
  createPlatePlugin({
    key: "floating-toolbar",
    render: {
      afterEditable: () => (
        <FloatingToolbar>
          <FloatingToolbarButtons />
        </FloatingToolbar>
      ),
    },
  }),
];
