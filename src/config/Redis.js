const { createClient } = require("redis");

const { RedisURL, RedisPassword, RedisPort } = require("./index");


// Create client instance
const client = createClient({
  username: 'default',
  password: RedisPassword,
  socket: {
    host: RedisURL,
    port: RedisPort
  }
});

// Handle errors
client.on('error', err => console.log('Redis Client Error', err));

async function ConnectRedis() {
  try {
    console.log(RedisURL,RedisPassword,RedisPort)
    await client.connect();

    await client.set('foo', 'bar');
    const result = await client.get('foo');
    console.log(result); // "bar"
  } catch (err) {
    console.error(err);
  }
}

// Call the function
module.exports={ConnectRedis,client}
