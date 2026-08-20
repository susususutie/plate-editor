import type { Value } from "platejs";

import { getCommentKeyId, getTransientCommentKey, isCommentKey } from "@platejs/comment";
import { KEYS } from "platejs";

const DATABASE_NAME = "plate-spa";
const DOCUMENT_KEY = "editor-ai-v1";
const STORE_NAME = "documents";

let databasePromise: Promise<IDBDatabase> | undefined;

type StoredNode = Record<string, unknown> & {
  children?: StoredNode[];
  type?: string;
};

function removeOrphanCommentMarks(node: StoredNode, discussionIds: Set<string>): StoredNode {
  let changed = false;
  const nextNode: StoredNode = {};
  const commentKeys = Object.keys(node).filter(isCommentKey);
  const hasKnownComment = commentKeys.some((key) => discussionIds.has(getCommentKeyId(key)));

  for (const [key, value] of Object.entries(node)) {
    if (
      key === getTransientCommentKey() ||
      (key === KEYS.comment && !hasKnownComment) ||
      (isCommentKey(key) && !discussionIds.has(getCommentKeyId(key)))
    ) {
      changed = true;
      continue;
    }

    if (key === "children" && Array.isArray(value)) {
      const children = value.map((child) =>
        removeOrphanCommentMarks(child as StoredNode, discussionIds),
      );

      nextNode.children = children;
      changed ||= children.some((child, index) => child !== value[index]);
      continue;
    }

    nextNode[key] = value;
  }

  return changed ? nextNode : node;
}

export function repairPersistedEditorValue(value: Value, discussionIds: readonly string[]): Value {
  const knownDiscussionIds = new Set(discussionIds);
  const repairedValue = value.map((node) =>
    removeOrphanCommentMarks(node as StoredNode, knownDiscussionIds),
  );

  return repairedValue.some((node, index) => node !== value[index])
    ? (repairedValue as Value)
    : value;
}

function openDatabase() {
  if (!databasePromise) {
    databasePromise = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(DATABASE_NAME, 1);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE_NAME)) {
          request.result.createObjectStore(STORE_NAME);
        }
      };
    });
  }

  return databasePromise;
}

export async function loadEditorValue(discussionIds: readonly string[]) {
  if (typeof indexedDB === "undefined") return null;

  const database = await openDatabase();

  const savedValue = await new Promise<Value | null>((resolve, reject) => {
    const request = database
      .transaction(STORE_NAME, "readonly")
      .objectStore(STORE_NAME)
      .get(DOCUMENT_KEY);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : null);
  });

  if (!savedValue) return null;

  const repairedValue = repairPersistedEditorValue(savedValue, discussionIds);

  if (repairedValue !== savedValue) {
    await saveEditorValue(repairedValue);
  }

  return repairedValue;
}

export async function saveEditorValue(value: Value) {
  if (typeof indexedDB === "undefined") return;

  const database = await openDatabase();

  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");

    transaction.onerror = () => reject(transaction.error);
    transaction.oncomplete = () => resolve();
    transaction.objectStore(STORE_NAME).put(value, DOCUMENT_KEY);
  });
}
