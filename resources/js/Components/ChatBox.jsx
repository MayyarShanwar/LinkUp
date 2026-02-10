import React, { useEffect, useRef, useState } from "react";
import Message from "./Message.jsx";
import MessageInput from "./MessageInput.jsx";
import { usePage } from "@inertiajs/react";

const ChatBox = ({ rootUrl }) => {
    const user = usePage().props.auth.user;
    // `App.Models.User.${user.id}`;

    const webSocketChannel = `channel_for_everyone`;

    const [messages, setMessages] = useState([]);
    const scroll = useRef();

    const scrollToBottom = () => {
        scroll.current.scrollIntoView({ behavior: "smooth" });
    };

    const connectWebSocket = () => {
        window.Echo.channel(webSocketChannel).listen(
            "GotMessage",
            async (e) => {
                // e.message
                // console.log("e", e.message);
                await getMessages();
            }
        );
    };

    const getMessages = async () => {
        try {
            const m = await axios.get(`${rootUrl}/messages`);
            setMessages(m.data);
            setTimeout(scrollToBottom, 0);
        } catch (err) {
            console.log(err.message);
        }
    };

    useEffect(() => {
        getMessages();
        connectWebSocket();

        return () => {
            window.Echo.leave(webSocketChannel);
        };
    }, []);

    return (
            <div>
                {/* <div className="text-center text-3xl font-semibold text-[--primary]">
                    LinkUp
                </div> */}
                <div
                    className="flex flex-col gap-5 p-5"
                    style={{ height: "500px", overflowY: "auto" }}
                >
                    {messages?.map((message) => (
                        <Message
                            key={message.id}
                            userId={user.id}
                            message={message}
                        />
                    ))}
                    <span ref={scroll}></span>
                </div>
                <MessageInput rootUrl={rootUrl} />
            </div>
    );
};

export default ChatBox;
