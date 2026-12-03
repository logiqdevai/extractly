export const HealthCheckStatus = {
  OK: 'ok',
  DOWN: 'down',
} as const;

export type HealthCheckStatusType =
  (typeof HealthCheckStatus)[keyof typeof HealthCheckStatus];

export const HealthServiceName = {
  API: 'api',
  POSTGRES: 'postgres',
} as const;

export interface HealthCheckResult {
  status: HealthCheckStatusType;
  ms?: number;
  message?: string;
}

export interface HealthResponse {
  service: (typeof HealthServiceName)[keyof typeof HealthServiceName];
  status: HealthCheckStatusType;
  timestamp: string;
  ms?: number;
  uptime_ms?: number;
  message?: string;
}
