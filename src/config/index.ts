export const config = () => ({
  app: {
    nodeEnv: process.env.NODE_ENV,
    name: process.env.APP_NAME,
    apiVersion: process.env.API_VERSION,
    port: process.env.PORT,
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  },
  mongo: {
    uri: process.env.MONGO_URI,
    dbName: process.env.MONGO_DB_NAME,
  }
});
