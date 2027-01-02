import { lastAuditId, undoSince } from '../db/repo';

/**
 * Remove + Undo (v0.65). `offerUndo` shows the app's toast with an Undo button; the shell listens for the event.
 * `removeAudited` runs a removal that writes through the repository (so it's in the audit log) and offers to put
 * back everything it changed. For things kept in preferences, pass your own `undo` to `offerUndo`.
 */
export interface UndoOffer { message: string; undo: () => Promise<void> | void }

export function offerUndo(message: string, undo: UndoOffer['undo']) {
  window.dispatchEvent(new CustomEvent<UndoOffer>('northstar:undo', { detail: { message, undo } }));
}

export async function removeAudited(message: string, run: () => Promise<unknown>) {
  const mark = await lastAuditId();
  await run();
  offerUndo(message, () => undoSince(mark));
}
