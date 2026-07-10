import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  addDoc,
  updateDoc,
  getDoc,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Chat, ChatMessage, ChatRole } from "@/types";

function toMillis(value: Timestamp | number | undefined | null): number {
  if (!value) return 0;
  if (typeof value === "number") return value;
  return value.toMillis();
}

export async function ensureChat(uid: string, userName: string, userEmail: string) {
  const ref = doc(db, "chats", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      userName,
      userEmail,
      lastMessage: "",
      lastMessageAt: serverTimestamp(),
      lastMessageBy: "user",
      unreadByAdmin: false,
      unreadByUser: false,
      createdAt: serverTimestamp(),
    });
  }
}

export async function sendMessage(chatId: string, senderId: string, senderRole: ChatRole, text: string) {
  await addDoc(collection(db, "chats", chatId, "messages"), {
    senderId,
    senderRole,
    text,
    createdAt: serverTimestamp(),
  });
  await updateDoc(doc(db, "chats", chatId), {
    lastMessage: text,
    lastMessageAt: serverTimestamp(),
    lastMessageBy: senderRole,
    unreadByAdmin: senderRole === "user",
    unreadByUser: senderRole === "admin",
  });
}

export function subscribeToMessages(chatId: string, callback: (messages: ChatMessage[]) => void) {
  const q = query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc"));
  return onSnapshot(q, (snap) => {
    callback(
      snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          senderId: data.senderId,
          senderRole: data.senderRole,
          text: data.text,
          createdAt: toMillis(data.createdAt),
        };
      })
    );
  });
}

export function subscribeToChats(callback: (chats: Chat[]) => void) {
  const q = query(collection(db, "chats"), orderBy("lastMessageAt", "desc"));
  return onSnapshot(q, (snap) => {
    callback(
      snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userName: data.userName,
          userEmail: data.userEmail,
          lastMessage: data.lastMessage,
          lastMessageAt: toMillis(data.lastMessageAt),
          lastMessageBy: data.lastMessageBy,
          unreadByAdmin: !!data.unreadByAdmin,
          unreadByUser: !!data.unreadByUser,
          createdAt: toMillis(data.createdAt),
        };
      })
    );
  });
}

export function subscribeToChat(chatId: string, callback: (chat: Chat | null) => void) {
  return onSnapshot(doc(db, "chats", chatId), (snap) => {
    if (!snap.exists()) {
      callback(null);
      return;
    }
    const data = snap.data();
    callback({
      id: snap.id,
      userName: data.userName,
      userEmail: data.userEmail,
      lastMessage: data.lastMessage,
      lastMessageAt: toMillis(data.lastMessageAt),
      lastMessageBy: data.lastMessageBy,
      unreadByAdmin: !!data.unreadByAdmin,
      unreadByUser: !!data.unreadByUser,
      createdAt: toMillis(data.createdAt),
    });
  });
}

export async function markChatRead(chatId: string, role: ChatRole) {
  await updateDoc(doc(db, "chats", chatId), role === "admin" ? { unreadByAdmin: false } : { unreadByUser: false });
}
