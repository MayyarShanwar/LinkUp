import React from "react";

const Message = ({ userId, message }) => {
    const isMe = userId === message.user_id;
    return (
        <div
            className={`p-3 rounded-lg shadow ${isMe ? "bg-[--primary-light]" : "bg-[--secondary-light]"}`}
        >
            <strong>
                {message.user.name} {isMe && " (you)"}{" "}
            </strong>
            <small className="text-xs text-gray-700 float-right">{message.time}</small>
            <div className="px-3 pt-1">{message.text}</div>
        </div>
    );
};

export default Message;
