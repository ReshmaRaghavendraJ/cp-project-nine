import axios from 'axios';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'animate.css';

export default function Receivechat() {
  const usrid = sessionStorage.getItem("usrid");
  const [policeList, setPoliceList] = useState([]);
  const [selectedPolice, setSelectedPolice] = useState(null);
  const [chatLog, setChatLog] = useState([]);
  const [messages, setMessages] = useState('');
  const [sending, setSending] = useState(false);
  const chatEndRef = useRef(null);
  const messageInputRef = useRef(null);

  useEffect(() => {
    fetchPoliceAndMessages();
  }, []);

  useEffect(() => {
    if (selectedPolice) {
      loadChatLog();
      const interval = setInterval(loadChatLog, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedPolice]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  const fetchPoliceAndMessages = () => {
    axios.get(`http://localhost:8080/displaychat/${usrid}`)
      .then((res) => {
        const messages = res.data;

        // Group messages by police
        const grouped = {};
        messages.forEach(msg => {
          const pid = msg.police3?.policeid;
          if (!grouped[pid]) {
            grouped[pid] = {
              policeid: pid,
              name: msg.police3?.name,
              photo: msg.police3?.photo,
              messages: []
            };
          }
          grouped[pid].messages.push(msg);
        });

        const list = Object.values(grouped);
        setPoliceList(list);
        if (list.length > 0) {
          setSelectedPolice(list[0]); // auto-select first
        }
      })
      .catch((err) => toast.error(err.response?.data || "Error loading chats"));
  };

  const loadChatLog = () => {
    axios.get(`http://localhost:8080/displaychat/${usrid}`)
      .then((res) => {
        const messages = res.data
          .filter(m => m.police3?.policeid === selectedPolice.policeid)
          .map(msg => ({
            sender: msg.roll === 'user' ? 'User' : 'Police',
            text: msg.messages,
            time: msg.msgtime
          }));
        setChatLog(messages);
      })
      .catch(err => toast.error("Failed to load messages"));
  };

  const handleSend = () => {
    if (!messages.trim() || !selectedPolice) return;

    const msgObj = { messages };
    const policeid = selectedPolice.policeid;

    // Temporary UI update
    setChatLog(prev => [...prev, {
      sender: "User",
      text: messages,
      time: new Date().toISOString()
    }]);
    setMessages('');
    setSending(true);

    axios.post(`http://localhost:8080/chatwithpolice/${usrid}/${policeid}`, msgObj)
      .catch(err => toast.error(err?.response?.data || "Failed to send message"))
      .finally(() => setSending(false));
  };

  return (
    <div className="container-fluid mt-4" style={{ maxWidth: '1000px' }}>
      <h2 className="text-center mb-4" style={{ color: "#198754", fontWeight: 700 }}>
        User ↔️ Police Chat System
      </h2>

      <div className="row shadow-lg rounded-4" style={{ height: '620px', overflow: 'hidden', background: '#f8f9fa' }}>
        {/* Sidebar */}
        <div className="col-md-4 bg-white border-end overflow-auto p-3">
          <h5 className="text-secondary border-bottom pb-2 mb-3">Police Contacts</h5>
          {policeList.length > 0 ? policeList.map((item) => (
            <div
              key={item.policeid}
              className={`d-flex align-items-center p-2 mb-2 rounded-3 shadow-sm animate__animated animate__fadeIn ${selectedPolice?.policeid === item.policeid ? 'bg-success text-white' : 'bg-light'}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedPolice(item)}
            >
              <img
                  src={item.photo ? `http://localhost:8080/uploads/${item.photo}` : "https://via.placeholder.com/45"}
                alt="Police"
                className="rounded-circle me-2 border"
                width="45"
                height="45"
                style={{ objectFit: 'cover' }}
              />
              <div>
                <strong>{item.name}</strong>
              </div>
            </div>
          )) : (
            <p className="text-muted">No chats available.</p>
          )}
        </div>

        {/* Chat Panel */}
        <div className="col-md-8 d-flex flex-column bg-light position-relative" style={{
          backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
        }}>
          {selectedPolice ? (
            <>
              {/* Chat Header */}
              <div className="d-flex align-items-center px-4 py-3 border-bottom bg-white shadow-sm" style={{ zIndex: 2 }}>
                <img
                  src={selectedPolice.photo || "https://via.placeholder.com/45"}
                  className="rounded-circle me-3 border"
                  width="45"
                  height="45"
                  alt="Police"
                  style={{ objectFit: 'cover' }}
                />
                <div>
                  <h6 className="mb-0 text-dark">{selectedPolice.name}</h6>
                  <div className="d-flex align-items-center gap-2">
                    <span className="bg-success rounded-circle d-inline-block" style={{ width: '10px', height: '10px' }}></span>
                    <small className="text-muted">Online</small>
                  </div>
                </div>
              </div>

              {/* Chat Body */}
              <div className="flex-grow-1 overflow-auto px-4 py-3">
                {chatLog.length === 0 ? (
                  <p className="text-center text-muted fst-italic">Start chatting with the officer 👮</p>
                ) : (
                  chatLog.map((msg, i) => {
                    const isUser = msg.sender === "User";
                    return (
                      <div
                        key={i}
                        className={`mb-3 d-flex ${isUser ? 'justify-content-end' : 'justify-content-start'} animate__animated animate__fadeInUp`}
                      >
                        <div
                          style={{
                            maxWidth: '70%',
                            padding: '12px 16px',
                            backgroundColor: isUser ? 'violet' : 'orange',
                            color: 'black',
                            borderRadius: '18px',
                            borderBottomRightRadius: isUser ? '5px' : '18px',
                            borderBottomLeftRadius: isUser ? '18px' : '5px',
                            fontSize: '0.95rem',
                            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                            wordBreak: 'break-word'
                          }}
                          title={msg.sender}
                        >
                          <strong className="d-block" style={{ fontSize: '0.8rem', opacity: 0.8 }}>{msg.sender}:  </strong>
                          <span>{msg.text}</span><br />
                          <small className="d-block mt-1 text-end" style={{ fontSize: '0.7rem', opacity: 0.6 }}>
                            {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </small>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input Field */}
              <div className="d-flex align-items-center p-3 bg-white border-top">
                <input
                  ref={messageInputRef}
                  type="text"
                  className="form-control me-3"
                  placeholder="Type your message..."
                  value={messages}
                  onChange={(e) => setMessages(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  disabled={sending}
                  style={{ borderRadius: "20px", padding: "12px 18px", fontSize: "1rem" }}
                />
                <button
                  className="btn btn-success px-4 py-2"
                  onClick={handleSend}
                  disabled={sending}
                  style={{ borderRadius: '20px', fontWeight: 500 }}
                >
                  {sending ? <span className="spinner-border spinner-border-sm"></span> : 'Send'}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center my-auto text-muted">
              <h5>Select an officer to start chatting 💬</h5>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
