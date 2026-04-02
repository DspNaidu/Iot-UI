import SockJS from "sockjs-client";
import Stomp from "stompjs";

export const connectSocket = (callback) => {
    const socket = new SockJS("http://localhost:8080/ws");
    const stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
        stompClient.subscribe("/topic/data", (msg) => {
            callback(JSON.parse(msg.body));
        });
    });
};