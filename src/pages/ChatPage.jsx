import Chatbot from "../components/Chatbot";

export default function ChatPage() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Live Chat</h1>
      <p>Open chat to get help from our support assistant.</p>
      <Chatbot startOpen={true} />
    </div>
  );
}
