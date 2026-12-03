import { ConfigService } from '@nestjs/config';
import type { EnvConfig } from './env/env.validation';

/** ConfigService typed against the validated environment schema. */
export type AppConfigService = ConfigService<EnvConfig, true>;

export const MB = 1024 * 1024;

/** Views the injected ConfigService through the validated env schema. */
export function typedConfig(config: ConfigService): AppConfigService {
  return config as unknown as AppConfigService;
}
