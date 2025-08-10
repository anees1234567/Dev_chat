const dotenv=require("dotenv")
dotenv.config()
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const DB_URL = process.env.databaseUrl || 'database_url';
const HOST = process.env.HOST || 'localhost'
const SECRET_KEY =process.env.TokenKey
const RedisURL=process.env.RedisURL
const RedisPort=process.env.RedisPort
const RedisPassword=process.env.RedisPassword



module.exports={PORT,DB_URL,HOST,SECRET_KEY,RedisURL,RedisPort,RedisPassword}

