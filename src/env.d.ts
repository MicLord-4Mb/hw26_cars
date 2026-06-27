declare namespace NodeJS {
  interface ProcessEnv {
    DATA_SOURCE?: string;
    API_URL?: string;
    NODE_ENV?: 'development' | 'production' | 'test';
  }
}

declare var process: {
  env: NodeJS.ProcessEnv;
};
