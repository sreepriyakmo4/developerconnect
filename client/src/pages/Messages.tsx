import { useMemo, useState } from "react";
import { Send, Search, Plus, MoreVertical, Paperclip, Smile } from "lucide-react";

import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";
import { ScrollArea } from "../components/ui/scroll-area";

type Conversation = {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
};

type Message = {
  id: number;
  senderId: number; // 0 => you
  senderName: string;
  senderAvatar: string;
  content: string;
  time: string;
};

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [messageText, setMessageText] = useState("");

  const conversations: Conversation[] = [
    {
      id: 1,
      name: "Sarah Chen",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      lastMessage: "The design mockups look great!",
      time: "2m ago",
      unread: 2,
      online: true,
    },
    {
      id: 2,
      name: "Project Team",
      avatar:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop",
      lastMessage: "Mike: Let's schedule a meeting",
      time: "15m ago",
      unread: 5,
      online: false,
    },
    {
      id: 3,
      name: "Mike Johnson",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      lastMessage: "Can you review the PR?",
      time: "1h ago",
      unread: 0,
      online: true,
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      lastMessage: "Thanks for the feedback!",
      time: "2h ago",
      unread: 0,
      online: false,
    },
    {
      id: 5,
      name: "David Kim",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      lastMessage: "The API integration is done",
      time: "3h ago",
      unread: 1,
      online: true,
    },
  ];

  const messagesByConversation: Record<number, Message[]> = {
    1: [
      {
        id: 1,
        senderId: 1,
        senderName: "Sarah Chen",
        senderAvatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
        content: "Hey! Did you get a chance to look at the new designs?",
        time: "10:30 AM",
      },
      {
        id: 2,
        senderId: 0,
        senderName: "You",
        senderAvatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        content: "Yes, I'm reviewing them now. They look really good!",
        time: "10:32 AM",
      },
      {
        id: 3,
        senderId: 1,
        senderName: "Sarah Chen",
        senderAvatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
        content:
          "Great! I made some changes to the color scheme based on your previous feedback.",
        time: "10:33 AM",
      },
      {
        id: 4,
        senderId: 0,
        senderName: "You",
        senderAvatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        content: "Perfect timing! The client wants to see the updates tomorrow.",
        time: "10:35 AM",
      },
      {
        id: 5,
        senderId: 1,
        senderName: "Sarah Chen",
        senderAvatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
        content: "The design mockups look great!",
        time: "10:45 AM",
      },
    ],
    2: [
      {
        id: 1,
        senderId: 2,
        senderName: "Mike Johnson",
        senderAvatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        content: "Let's schedule a meeting for tomorrow",
        time: "9:15 AM",
      },
    ],
    3: [
      {
        id: 1,
        senderId: 3,
        senderName: "Mike Johnson",
        senderAvatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        content: "Can you review the PR when you get a chance?",
        time: "Yesterday",
      },
    ],
  };

  const currentConversation = useMemo(
    () => conversations.find((c) => c.id === selectedConversation),
    [conversations, selectedConversation]
  );

  const currentMessages = messagesByConversation[selectedConversation] || [];

  const handleSendMessage = () => {
    if (!messageText.trim()) return;

    // TODO later: call backend socket/api
    setMessageText("");
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Conversations */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Messages</h2>
            <Button size="icon" variant="ghost" type="button">
              <Plus className="w-5 h-5" />
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input type="search" placeholder="Search messages..." className="pl-10" />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="divide-y divide-gray-100">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setSelectedConversation(conversation.id)}
                className={`w-full p-4 hover:bg-gray-50 transition-colors text-left ${
                  selectedConversation === conversation.id ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={conversation.avatar} />
                      <AvatarFallback>{conversation.name[0]}</AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold truncate">{conversation.name}</h3>
                      <span className="text-xs text-gray-500 ml-2">{conversation.time}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      {conversation.unread > 0 && (
                        <Badge className="ml-2 bg-blue-600">{conversation.unread}</Badge>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col">
        {currentConversation ? (
          <>
            {/* Header */}
            <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={currentConversation.avatar} />
                    <AvatarFallback>{currentConversation.name[0]}</AvatarFallback>
                  </Avatar>
                  {currentConversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">{currentConversation.name}</h3>
                  <p className="text-sm text-gray-500">
                    {currentConversation.online ? "Active now" : "Away"}
                  </p>
                </div>
              </div>

              <Button variant="ghost" size="icon" type="button">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {currentMessages.map((message) => {
                  const isMe = message.senderId === 0;

                  return (
                    <div
                      key={message.id}
                      className={`flex items-start gap-3 ${isMe ? "flex-row-reverse" : ""}`}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={message.senderAvatar} />
                        <AvatarFallback>{message.senderName[0]}</AvatarFallback>
                      </Avatar>

                      <div className={`flex flex-col ${isMe ? "items-end" : ""}`}>
                        <div
                          className={`rounded-2xl px-4 py-2 max-w-md ${
                            isMe ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1">{message.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex items-end gap-2">
                <Button variant="ghost" size="icon" type="button">
                  <Paperclip className="w-5 h-5" />
                </Button>

                <div className="flex-1">
                  <Textarea
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    className="min-h-[60px] resize-none"
                  />
                </div>

                <Button variant="ghost" size="icon" type="button">
                  <Smile className="w-5 h-5" />
                </Button>

                <Button onClick={handleSendMessage} size="icon" type="button">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}