import { StreamStates, type StreamState } from "@/features/batches/interfaces/batches.interfaces";

export const StreamStateOptions: { id: StreamState; labelKey: string }[] = [
  { id: StreamStates.CONNECTING, labelKey: "streamState.connecting" },
  { id: StreamStates.LIVE, labelKey: "streamState.live" },
  { id: StreamStates.RECONNECTING, labelKey: "streamState.reconnecting" },
];
