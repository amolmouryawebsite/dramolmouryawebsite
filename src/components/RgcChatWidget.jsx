import { useState, useRef, useEffect } from "react";
import { MessageSquare, X } from "lucide-react";
import { submitContactInquiry } from "../services/leadService";

const API_BASE = "https://rgc-ai-assistant.onrender.com";

export default function RgcChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Namaste! 👋 Ask me anything about RGC programs, Launchpad training, or Dr. Amol Mourya (English / Hinglish)."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [lastQuestion, setLastQuestion] = useState("");

  // Lead form state
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCity, setLeadCity] = useState("");
  const [leadProfile, setLeadProfile] = useState("Fresher / Aspiring Agent");
  const [leadStatus, setLeadStatus] = useState("idle"); // idle | saving | saved

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, messages, showLeadForm, loading]);

  const sendMessage = async (customText) => {
    const question = (customText ?? input).trim();
    if (!question || loading) return;

    setLastQuestion(question);
    setInput("");
    setShowLeadForm(false); // Reset lead form so it doesn't appear before the new answer
    setMessages((prev) => [...prev, { sender: "user", text: question }]);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question })
      });

      if (!res.ok) {
        const errText = await res.text();
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: `Server error (${res.status}): ${errText}` }
        ]);
      } else {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: data.answer || "Unable to fetch answer." }
        ]);
        if (data.trigger_lead_capture && !leadSubmitted) {
          setLeadStatus("idle");
          setShowLeadForm(true);
        }
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Network error connecting to RGC AI server: " + err.message }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) {
      alert("Please enter both your Name and WhatsApp number.");
      return;
    }

    setLeadStatus("saving");

    const highTicketProfiles = ["Agency Owner", "Builder / Developer"];
    const priorityTag = highTicketProfiles.includes(leadProfile) ? "HOT" : "WARM";

    const { error: submitError } = await submitContactInquiry({
      name: leadName.trim(),
      phone: leadPhone.trim(),
      email: leadCity.trim() ? `City: ${leadCity.trim()}` : "",
      role: leadProfile,
      source: "RGC AI Website Chatbot",
      courseName: `[${priorityTag}] AI Chatbot Callback`,
      message: lastQuestion || "Requested callback via RGC AI Assistant"
    });

    if (!submitError) {
      setLeadStatus("saved");
      setLeadSubmitted(true);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: `✅ Thank you, ${leadName.trim()}! Your details are saved. An RGC Admissions Counselor will connect with you on WhatsApp shortly.`
        }
      ]);
      setShowLeadForm(false);
      setLeadName("");
      setLeadPhone("");
      setLeadCity("");
    } else {
      setLeadStatus("idle");
      alert("Could not save details: " + submitError);
    }
  };
  return (
    <>
      <style>{`
        #rgc-chat-box {
          width: 375px;
          max-width: calc(100vw - 32px);
          height: 480px;
          max-height: calc(100vh - 190px);
          background: #FFFFFF;
          border-radius: 16px;
          box-shadow: 0 12px 36px rgba(11, 31, 68, 0.25);
          border: 1px solid #E2E8F0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 99999;
          font-family: 'Segoe UI', system-ui, sans-serif;
        }
        .rgc-header {
          background: linear-gradient(135deg, #0B1F44, #163775);
          color: #FFFFFF;
          padding: 14px 16px;
          border-bottom: 3px solid #D4AF37;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .rgc-header h4 { margin: 0; font-size: 15px; color: #FFFFFF; font-weight: 700; }
        .rgc-header span { font-size: 11px; color: #F3D98B; }
        .rgc-close { background: none; border: none; color: #FFFFFF; font-size: 22px; cursor: pointer; line-height: 1; }
        #rgc-messages {
          flex: 1;
          padding: 14px;
          overflow-y: auto;
          background: #F8FAFC;
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 13.5px;
          line-height: 1.45;
        }
        .rgc-msg { padding: 10px 13px; border-radius: 12px; max-width: 85%; white-space: pre-wrap; word-break: break-word; }
        .rgc-bot { background: #FFFFFF; color: #1E293B; border: 1px solid #E2E8F0; align-self: flex-start; }
        .rgc-user { background: #0B1F44; color: #FFFFFF; align-self: flex-end; }
        .rgc-chips { display: flex; gap: 6px; padding: 8px 12px; overflow-x: auto; background: #FFFFFF; border-top: 1px solid #E2E8F0; }
        .rgc-chip {
          background: #F8FAFC;
          border: 1px solid #D4AF37;
          color: #0B1F44;
          border-radius: 20px;
          padding: 5px 11px;
          font-size: 11.5px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
        }
        .rgc-lead-card {
          background: #FFFBEB;
          border: 1px solid #D4AF37;
          border-radius: 10px;
          padding: 11px;
          display: flex;
          flex-direction: column;
          gap: 7px;
          color: #0B1F44;
        }
        .rgc-lead-card input, .rgc-lead-card select {
          padding: 7px 9px;
          border: 1px solid #CBD5E1;
          border-radius: 6px;
          font-size: 12.5px;
          color: #0B1F44;
          background: #FFFFFF;
        }
        .rgc-lead-card button {
          background: #0B1F44;
          color: #FFFFFF;
          border: none;
          padding: 8px;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        .rgc-input-row { display: flex; padding: 10px; background: #FFFFFF; border-top: 1px solid #E2E8F0; gap: 8px; }
        .rgc-input-row input {
          flex: 1;
          border: 1px solid #CBD5E1;
          border-radius: 8px;
          padding: 9px 11px;
          font-size: 13.5px;
          outline: none;
          color: #0B1F44;
        }
        .rgc-input-row button {
          background: #0B1F44;
          color: #D4AF37;
          border: none;
          border-radius: 8px;
          padding: 0 15px;
          font-weight: 700;
          cursor: pointer;
        }
      `}</style>

      <aside
        aria-label="Ask RGC AI Assistant"
        className="fixed bottom-[54px] right-3 sm:bottom-[68px] sm:right-5 md:bottom-[72px] md:right-6 z-50 flex items-center group pointer-events-none select-none pb-[env(safe-area-inset-bottom,0px)] pr-[env(safe-area-inset-right,0px)]"
      >
        <button
          id="rgc-chat-launcher"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close RGC AI Assistant" : "Open RGC AI Assistant"}
          className="pointer-events-auto relative flex items-center justify-center gap-1.5 min-w-[116px] sm:min-w-[132px] h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-gradient-to-br from-[#0B1F44]/95 to-[#163775]/95 backdrop-blur-sm text-white text-[11px] sm:text-xs font-semibold border border-[#D4AF37]/80 shadow-[0_4px_14px_rgba(11,31,68,0.35)] hover:border-[#D4AF37] hover:shadow-[0_6px_20px_rgba(11,31,68,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
        >
          {isOpen ? (
            <>
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F3D98B] shrink-0" />
              <span>Close Chat</span>
            </>
          ) : (
            <>
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F3D98B] shrink-0" />
              <span>Ask RGC AI</span>
            </>
          )}
        </button>
      </aside>

      {isOpen && (
        <div
          id="rgc-chat-box"
          className="fixed bottom-[98px] right-3 sm:bottom-[116px] sm:right-5 md:bottom-[120px] md:right-6"
        >
          <div className="rgc-header">
            <div>
              <h4>RGC AI Assistant</h4>
              <span>Dr. Amol Mourya • Real Estate Game Changers</span>
            </div>
            <button className="rgc-close" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div id="rgc-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`rgc-msg ${m.sender === "user" ? "rgc-user" : "rgc-bot"}`}>
                {m.text}
              </div>
            ))}

            {loading && (
              <div className="rgc-msg rgc-bot">Searching RGC knowledge base...</div>
            )}

            {showLeadForm && (
              <form className="rgc-lead-card" onSubmit={handleLeadSubmit}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>📞 Get a Callback from RGC Team</strong>
                  <button
                    type="button"
                    onClick={() => setShowLeadForm(false)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#64748B",
                      fontSize: "18px",
                      cursor: "pointer",
                      lineHeight: 1,
                      padding: "0 4px"
                    }}
                    title="Dismiss"
                  >
                    ×
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  placeholder="WhatsApp Number *"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Your City (e.g., Nagpur, Pune)"
                  value={leadCity}
                  onChange={(e) => setLeadCity(e.target.value)}
                />
                <select value={leadProfile} onChange={(e) => setLeadProfile(e.target.value)}>
                  <option>Fresher / Aspiring Agent</option>
                  <option>Broker / Channel Partner</option>
                  <option>Agency Owner</option>
                  <option>Builder / Developer</option>
                </select>
                <button type="submit" disabled={leadStatus === "saving"}>
                  {leadStatus === "saving" ? "Saving..." : "Request Priority Callback"}
                </button>
              </form>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="rgc-chips">
            <button className="rgc-chip" onClick={() => sendMessage("About RGC & Dr. Amol Mourya")}>
              About RGC
            </button>
            <button className="rgc-chip" onClick={() => sendMessage("Launchpad Offline vs Online details")}>
              Launchpad Courses
            </button>
            <button className="rgc-chip" onClick={() => sendMessage("How can I join the next workshop?")}>
              Join Workshop
            </button>
          </div>

          <div className="rgc-input-row">
            <input
              type="text"
              placeholder="Ask in English or Hinglish..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={() => sendMessage()} disabled={loading}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
