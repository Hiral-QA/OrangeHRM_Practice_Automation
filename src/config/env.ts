export type Environment = 'prod';
//export type Environment = 'Prod' | 'stage';
export const ENV: Environment =
  (process.env.TEST_ENV as Environment) || 'prod';
