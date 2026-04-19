const io = require("socket.io")(3000, {
  cors: { origin: "*" }
});

io.on("connection", socket => {
  socket.on("message", data => {
    socket.broadcast.emit("message", data);
  });
});
