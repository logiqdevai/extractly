import { StreamStates, type StreamState } from "@/features/batches/interfaces/batches.interfaces";

export const StreamStateOptions: { id: StreamState; label: string }[] = [
  { id: StreamStates.CONNECTING, label: "Connecting…" },
  { id: StreamStates.LIVE, label: "Live" },
  { id: StreamStates.RECONNECTING, label: "Reconnecting…" },
];
