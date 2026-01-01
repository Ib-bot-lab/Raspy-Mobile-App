// data.js
export const users = [
  {
    id: "1",
    name: "Ibrahim Ahmad",
    phone: "+2348012345678",
    image: "",
    lastMessage: "How far today?",
  },
  {
    id: "2",
    name: "Aisha Bello",
    phone: "+2348023456789",
    image: "https://i.pravatar.cc/150?img=2",
    lastMessage: "See you later!",
  },
  {
    id: "3",
    name: "John Doe",
    phone: "+2348034567890",
    image: "https://i.pravatar.cc/150?img=3",
    lastMessage: "Let’s meet tomorrow.",
  },
];

export const chats = [
  {
    id: "c1",
    participants: ["me", "u1"],
    lastMessage: "See you soon!",
    messages: [
      { id: "m1", from: "u1", text: "Hey! how are you?", time: "09:15" },
      { id: "m2", from: "me", text: "Good — you?", time: "09:16" },
      { id: "m3", from: "u1", text: "See you soon!", time: "09:20" },
    ],
  },
  {
    id: "c2",
    participants: ["me", "u2"],
    lastMessage: "Okay, thanks",
    messages: [
      {
        id: "m1",
        from: "u2",
        text: "Can you send the file?",
        time: "Yesterday",
      },
      { id: "m2", from: "me", text: "Sent!", time: "Yesterday" },
      { id: "m3", from: "u2", text: "Okay, thanks", time: "Yesterday" },
    ],
  },
  {
    id: "c3",
    participants: ["me", "u3"],
    lastMessage: "On the way",
    messages: [
      { id: "m1", from: "u3", text: "I am coming", time: "08:40" },
      { id: "m2", from: "me", text: "Cool", time: "08:42" },
      { id: "m3", from: "u3", text: "On the way", time: "08:43" },
    ],
  },
];
