export type KennelStatus =
  | 'running'
  | 'paused'
  | 'completed'
  | 'killed'
  | 'budget_exceeded'
  | 'timeout_exceeded'
  | 'failed';

export interface KennelLogEntry {
  id: string;
  ts: number;
  stream: 'stdout' | 'stderr' | 'system';
  text: string;
}

export interface KennelRun {
  id: string;
  name: string;
  command: string;
  cwd: string;
  pid: number | null;
  status: KennelStatus;
  startedAt: number;
  endedAt: number | null;
  budgetUsd: number | null;
  spentUsd: number;
  tokensIn: number;
  tokensOut: number;
  timeoutMs: number | null;
  exitCode: number | null;
  reason: string | null;
  isDemo?: boolean;
  logs: KennelLogEntry[];
}
