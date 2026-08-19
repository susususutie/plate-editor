import type { ExtendConfig, Path } from "platejs";

import { type BaseCommentConfig, BaseCommentPlugin, getDraftCommentKey } from "@platejs/comment";
import { CommentPlugin } from "@platejs/comment/react";
import { toTPlatePlugin } from "platejs/react";

import { CommentLeaf } from "@/components/ui/comment-node";
import { getDiscussionClickTarget } from "./discussion-kit";

type CommentConfig = ExtendConfig<
  BaseCommentConfig,
  {
    activeId: string | null;
    commentingBlock: Path | null;
    hoverId: string | null;
  }
>;

export const commentPlugin = toTPlatePlugin<CommentConfig>(BaseCommentPlugin, {
  handlers: {
    onClick: ({ api, event, setOption, type }) => {
      const activeTarget = getDiscussionClickTarget({
        selector: `.slate-${type}`,
        target: event.target,
      });

      if (!activeTarget) {
        setOption("activeId", null);
        return;
      }

      const commentEntry = api.comment?.node();

      setOption("activeId", commentEntry ? (api.comment?.nodeId(commentEntry[0]) ?? null) : null);
    },
  },
  options: {
    activeId: null,
    commentingBlock: null,
    hoverId: null,
  },
})
  .extendTransforms(
    ({
      editor,
      setOption,
      tf: {
        comment: { setDraft },
      },
    }) => ({
      setDraft: () => {
        editor.tf.unsetNodes(getDraftCommentKey(), {
          at: [],
          mode: "lowest",
          match: (node) => node[getDraftCommentKey()],
        });

        if (editor.api.isCollapsed()) {
          editor.tf.select(editor.api.block()![1]);
        }

        const focusBlockIndex = editor.selection!.focus.path[0];

        setDraft();

        const draftCommentNodes = editor
          .getApi(CommentPlugin)
          .comment.nodes({ at: [], isDraft: true });
        const closestDraftNode = draftCommentNodes.reduce<
          (typeof draftCommentNodes)[number] | null
        >((closest, entry) => {
          if (!closest) return entry;

          const currentDistance = Math.abs(entry[1][0] - focusBlockIndex);
          const closestDistance = Math.abs(closest[1][0] - focusBlockIndex);

          return currentDistance < closestDistance ? entry : closest;
        }, null);

        editor.tf.collapse({ edge: "focus" });
        setOption("activeId", closestDraftNode ? getDraftCommentKey() : null);
        setOption("commentingBlock", closestDraftNode?.[1].slice(0, 1) ?? null);
      },
    }),
  )
  .configure({
    node: { component: CommentLeaf },
    shortcuts: {
      setDraft: { keys: "mod+shift+m" },
    },
  });

export const CommentKit = [commentPlugin];
