import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can we help you with your organic farming needs today?",
      isBot: true,
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setMessages(prev => [...prev, {
      id: prev.length + 1,
      text: message,
      isBot: false,
    }]);

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: "Thank you for your message! Our team will get back to you shortly. For immediate assistance, please call us at +91 98765 43210.",
        isBot: true,
      }]);
    }, 1000);

    setMessage("");
  };

  return (
    <>
      {/* Chat Widget Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-primary hover:bg-primary/80 text-white p-4 rounded-full shadow-lg hover-lift"
          data-testid="button-chat-toggle"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Chat Box */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-lg shadow-xl z-50 animate-grow-in" data-testid="chat-box">
          <div className="bg-primary text-white p-4 rounded-t-lg">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold" data-testid="text-chat-title">Live Chat Support</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-accent h-6 w-6"
                data-testid="button-chat-close"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-background" data-testid="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 ${msg.isBot ? "text-left" : "text-right"}`}
              >
                <div
                  className={`inline-block p-3 rounded-lg max-w-xs ${
                    msg.isBot
                      ? "bg-primary/10 text-foreground"
                      : "bg-primary text-white"
                  }`}
                  data-testid={`chat-message-${msg.id}`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t">
            <form onSubmit={handleSendMessage} className="flex gap-2" data-testid="chat-form">
              <Input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 text-sm"
                data-testid="input-chat-message"
              />
              <Button 
                type="submit" 
                className="bg-primary text-white hover:bg-primary/90"
                data-testid="button-chat-send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
