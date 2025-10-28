// const MODE = "development";
const MODE = "production";

const PORT = MODE == "development" ? 5000 : 8004;

const localCluster = "mongodb://localhost:27017/Tripio";
const liveCluster = "mongodb://localhost:27017/Tripio";
const DB_STRING = MODE == "development" ? localCluster : liveCluster;

const baseUrlForApi =
  MODE == "development"
    ? `http://localhost:${PORT}`
    : `http://localhost:${PORT}`;
const appHostedOn =
  MODE == "development" ? `http://localhost:5173` : `http://localhost:5173`;

const ENV = {
  PORT,
  BASE_URL: baseUrlForApi,
  APP_URL: appHostedOn,
  SALT_ROUND: 15,
  DB_STRING,
  MAIL_USERNAME: "mubeenshahid232@gmail.com",
  MAIL_DRIVER: "smtp",
  MAIL_HOST: "smtp.gmail.com",
  MAIL_PORT: "587",
  MAIL_PASSWORD: "xuby hrvm zrsc izvb",
  MAIL_ENCRYPTION: "tls",
  MAIL_FROM_NAME: "Tripio Mailer", //this
  TOKEN_SECRET: `JG84HG84HG98HGIRHG985HGHFG9HKHG98YKJG984JKHIGH98HKGLLABCDEFGHI1JKL2MNO73PQR84TU95V0WX6YZ`,
};

module.exports = ENV;
