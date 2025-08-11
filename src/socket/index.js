const User = require("@/Models/UserModel");
const { Server } = require("socket.io");
const {client:redisClient}=require("@config/Redis")


let io;

async function initSocket(server) {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        }
    });

    io.use(async (socket, next) => {
        const userId = socket.handshake.query.userId; // Assuming userId is passed in the query
        if (!userId) {
            return next(new Error("User ID is required"));
        }

        try {
            const user = await User.findById(userId);
            if (!user) {
                return next(new Error("User not found"));
            }
            socket.user = user; 
            next();
        } catch (err) {
            next(new Error("Database error"));
        }
    });

 

    redisClient.on("error", (err) => {
        console.error("Redis error:", err);
    });

    io.on("connection",async (socket) => {
        console.log("A user connected:", socket.id);
        const messages = await redisClient.lRange(`messages:${userId}`, 0, -1);
         messages.forEach(msg => {
            socket.emit('message', JSON.parse(msg));
          });
         await redisClient.del(`messages:${userId}`);
         socket.on("message", async (data) => {
            console.log("Received message:", data);
            redisClient.set(`user:${socket.user._id}`, socket.id)
            // Save message to Redis
            const message = {
                from:data.from,
                to:data.to,
                message:data.message,
                timestamp:data.timeStamp
            };
            try {
        // Save the message to Redis list
        await redisClient.lPush(`messages:${message.to}`, JSON.stringify(message));
        const recipientSocketId = await redisClient.get(`user:${data.to}`);
        if (recipientSocketId) {
            io.to(recipientSocketId).emit("message", message);
            const key = `messages:${message.to}`;
            await redisClient.lRem(key, 1, JSON.stringify(message));
        } else {
            console.log(`User ${data.to} is offline, message saved only in Redis`);
        }
    } catch (err) {
        console.error("Error saving message to Redis:", err);
    }
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.user._id);
        });
    });
}

function getIO() {
  if (!io) {
    throw new Error("Socket.io not initialized!");
  }
  return io;
}

module.exports = { initSocket, getIO };