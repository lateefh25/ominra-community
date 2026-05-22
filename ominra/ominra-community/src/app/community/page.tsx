"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function CommunityPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const user =
    typeof window !== "undefined"
      ? localStorage.getItem("ominraUser") || "User"
      : "User";

  const role =
    typeof window !== "undefined"
      ? localStorage.getItem("ominraRole") || "Guest"
      : "Guest";

  const loadMessages = async () => {
    const q = query(collection(db, "community"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);

    const data: any[] = [];
    snap.forEach((doc) => data.push({ id: doc.id, ...doc.data() }));
    setMessages(data);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    await addDoc(collection(db, "community"), {
      user,
      role,
      text: message,
      createdAt: serverTimestamp(),
    });

    setMessage("");
    loadMessages();
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">

      {/* Header */}
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-3xl font-black text-green-500">
          OMINRA Community Chat
        </h1>
        <p className="text-zinc-500">
          Secure cybersecurity collaboration space
        </p>
      </div>

      {/* Chat Box */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">

        {messages.map((m) => (
          <div
            key={m.id}
            className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl"
          >
            <p className="text-green-500 font-bold">{m.user}</p>
            <p className="text-xs text-zinc-500">{m.role}</p>
            <p className="mt-2 text-white">{m.text}</p>
          </div>
        ))}

      </div>

      {/* Input */}
      <div className="p-4 border-t border-zinc-800 flex gap-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
          className="flex-1 bg-zinc-900 p-3 rounded-xl outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-green-600 px-6 rounded-xl font-bold"
        >
          Send
        </button>
      </div>

    </main>
  );
}