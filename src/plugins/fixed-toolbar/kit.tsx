import { createPlatePlugin } from "platejs/react";

import { FixedToolbar } from "@/components/fixed-toolbar";
import { FixedToolbarButtons } from "./buttons";

export const FixedToolbarKit = [
  createPlatePlugin({
    key: "fixed-toolbar",
    render: {
      beforeEditable: () => (
        <FixedToolbar>
          <FixedToolbarButtons />
        </FixedToolbar>
      ),
    },
  }),
];
