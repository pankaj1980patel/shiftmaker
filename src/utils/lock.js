// One lock for every "punch, then record it" sequence, held in the
// background worker: automation (tick, auto clock-in, break end,
// notification buttons), the popup's manual punches (which it sends to the
// background) and the self-update reload. Web Locks are per-origin, so the
// popup can also see whether it's held.
//
// - Each automation guard reads a "done today" marker and then punches;
//   without the lock, two runs could both pass the guard.
// - The self-update reload takes it too, so a restart never lands between a
//   punch reaching Keka and ShiftMate saving what it did (e.g. punched OUT
//   for a break, but the break and its return alarm not yet stored).
export const AUTOMATION_LOCK = 'shiftmate-automation';

export function withAutomationLock(fn) {
  return navigator.locks.request(AUTOMATION_LOCK, fn);
}
