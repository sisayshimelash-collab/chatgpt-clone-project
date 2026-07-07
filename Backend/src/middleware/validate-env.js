export const validateEnv = () => {
  const requiredEnvVars = [
    'DB_HOST',
    'DB_USER',
    'PASSWORD',
    'DB_NAME',
    'GEMINI_API_KEY'
  ];

  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}\n` +
      `Please check your .env file.`
    );
  }
};
