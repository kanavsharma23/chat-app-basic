// we are creating a server right now\\
import { WebSocketServer, WebSocket } from 'ws';
const wss = new WebSocketServer({ port: 8080 });
let allSockets = [];
// whenever there is new connection
wss.on("connection", (socket) => {
    socket.on("message", (message) => {
        // here we get a string
        const parsedMessage = JSON.parse(message.toString());
        if (parsedMessage.type === "join") {
            allSockets.push({
                socket: socket,
                room: parsedMessage.payload.roomId
            });
        }
        if (parsedMessage.type === "chat") {
            let currentUserRoom = null;
            let currentUser = allSockets.find((s) => s.socket === socket);
            if (currentUser) {
                currentUserRoom = currentUser.room;
            }
            for (let i = 0; i < allSockets.length; i++) {
                // @ts-ignore
                if (allSockets[i] && allSockets[i].room && allSockets[i].room === currentUserRoom) {
                    // @ts-ignore
                    allSockets[i].socket.send(parsedMessage.payload.message);
                }
            }
        }
    });
    // socket.on("disconnect", () => {
    //   userCount--;
    //   console.log("User Disconnected" + userCount);
    //   allSockets = allSockets.filter((s) => s !== socket);
    // });
});
//# sourceMappingURL=index.js.map