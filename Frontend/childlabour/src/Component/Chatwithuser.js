import axios from 'axios';
import { useEffect, useState, useRef } from 'react';
import { toast } from 'react-toastify';
import 'animate.css';

export default function ChatWithUser() {
  const policid = sessionStorage.getItem("policid");
  const [complaintsList, setComplaintsList] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [chatLog, setChatLog] = useState([]);
  const [messages, setMessages] = useState('');
  const [sending, setSending] = useState(false);
  const chatEndRef = useRef(null);
  const messageInputRef = useRef(null);

  // Load police info and complaints on load
  useEffect(() => {
    if (!policid) {
      toast.error("Police ID not found in session");
      return;
    }
    axios.get(`http://localhost:8080/getpolice/${policid}`)
      .then(res => {
        const area = res.data?.area2?.areaid;
        if (area) {
          axios.get(`http://localhost:8080/getcomplaints/${area}`)
            .then(r => setComplaintsList(r.data))
            .catch(e => toast.error(e.response?.data || "Error loading complaints"));
        }
      })
      .catch(err => toast.error(err.response?.data || "Error fetching police info"));
  }, [policid]);

  // Load chat log every 5 seconds when user selected
  useEffect(() => {
    if (selectedUser) {
      loadChatLog();
      const interval = setInterval(loadChatLog, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedUser, policid]);

  // Scroll to bottom of chat when chatLog updates
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatLog]);

  // Auto-focus message input when user selected
  useEffect(() => {
    if (selectedUser && messageInputRef.current) {
      messageInputRef.current.focus();
    }
  }, [selectedUser]);

  const loadChatLog = () => {
    if (!selectedUser?.userid || !policid) return;
    axios.get(`http://localhost:8080/getchat/${selectedUser.userid}/${policid}`)
      .then((res) => {
        const chatData = res.data.map(msg => ({
          sender: msg.sender === 'police' ? 'You' : selectedUser?.name || 'User',
          text: msg.message,
          time: msg.time
        }));
        setChatLog(chatData);
      })
      .catch((err) => toast.error(err?.response?.data || "Failed to load chat"));
  };

  const handleSend = () => {
    if (!messages.trim() || !selectedUser) return;

    const msgObj = { messages: messages };
    setChatLog(prev => [...prev, { sender: "You", text: messages, time: new Date().toISOString() }]);
    setMessages('');
    setSending(true);

    axios.post(`http://localhost:8080/chatwithuser/${selectedUser?.userid}/${policid}`, msgObj)
      .catch(err => toast.error(err?.response?.data || "Failed to send message"))
      .finally(() => setSending(false));
  };

  const setdata = (item) => {
    setSelectedUser({
      userid: item.user1.userid,
      name: item.childname,
      photo: item.photo
    });
  };

  return (
    <div className="container-fluid mt-4" style={{ maxWidth: '1000px' }}>
      <h2 className="text-center mb-4" style={{ color: "#198754", fontWeight: 700 }}>
        Police ↔️ User Chat System
      </h2>

      <div className="row shadow-lg rounded-4" style={{ height: '620px', overflow: 'hidden', background: '#f8f9fa' }}>
        {/* Left Sidebar - Complaints */}
        <div className="col-md-4 bg-white border-end overflow-auto" style={{ padding: '1rem' }}>
          <h5 className="text-secondary border-bottom pb-2 mb-3">User Complaints</h5>
          {complaintsList.length > 0 ? complaintsList.map((item) => (
            <div
              key={item.user1.userid}
              className={`d-flex align-items-center p-2 mb-2 rounded-3 shadow-sm animate__animated animate__fadeIn ${selectedUser?.userid === item.user1.userid ? 'bg-success text-white' : 'bg-light'}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setdata(item)}
            >
              <img
                src={item.photo || "https://via.placeholder.com/60"}
                alt="User"
                className="rounded-circle me-2 border"
                width="60"
                height="60"
                style={{ objectFit: 'cover' }}
              />
              <div>
                <strong>{item.childname}</strong>
              </div>
            </div>
          )) : (
            <p className="text-muted">No complaints available.</p>
          )}
        </div>

        {/* Right Panel - Chat */}
        <div className="col-md-8 d-flex flex-column bg-light position-relative" style={{
          backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
        }}>
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="d-flex align-items-center px-4 py-3 border-bottom bg-white shadow-sm" style={{ zIndex: 2 }}>
                <img
                  src={selectedUser.photo || "https://via.placeholder.com/45"}
                  className="rounded-circle me-3 border"
                  width="45"
                  height="45"
                  alt="User"
                  style={{ objectFit: 'cover' }}
                />
                <div>
                  <h6 className="mb-0 text-dark">{selectedUser.name}</h6>
                  <div className="d-flex align-items-center gap-2">
                    <span className="bg-success rounded-circle d-inline-block" style={{ width: '10px', height: '10px' }}></span>
                    <small className="text-muted">Online</small>
                  </div>
                </div>
              </div>

              {/* Chat Body */}
              <div className="flex-grow-1 overflow-auto px-4 py-3" style={{ zIndex: 1 }}>
                {chatLog.length === 0 ? (
                  <p className="text-center text-muted fst-italic">Start the conversation 👋</p>
                ) : (
                  chatLog.map((msg, i) => {
                    const isYou = msg.sender === "You";
                    return (
                      <div
                        key={i}
                        className={`mb-3 d-flex ${isYou ? 'justify-content-end' : 'justify-content-start'} animate__animated animate__fadeInUp`}
                      >
                        <div
                          style={{
                            maxWidth: '70%',
                            padding: '12px 16px',
                            backgroundColor: isYou ? 'lightpink' : 'lightgreen',
                            color: isYou ? 'black' : 'black',
                            borderRadius: '18px',
                            borderBottomRightRadius: isYou ? '5px' : '18px',
                            borderBottomLeftRadius: isYou ? '18px' : '5px',
                            fontSize: '0.95rem',
                            boxShadow: isYou
                              ? "0 2px 8px rgba(25, 135, 84, 0.4)"
                              : "0 2px 8px rgba(0, 0, 0, 0.1)",
                            wordBreak: 'break-word'
                          }}
                          title={msg.sender}
                        >
                          <strong className="d-block" style={{ fontSize: '0.8rem', opacity: 0.8 }}>{msg.sender}:   </strong>
                          <span className='text-red-700 font-bold'>{msg.text}</span><br></br>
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

              {/* Chat Input */}
              <div className="d-flex align-items-center p-3 bg-white border-top" style={{ zIndex: 2 }}>
                <input
                  ref={messageInputRef}
                  type="text"
                  className="form-control me-3"
                  placeholder="Type your message..."
                  value={messages}
                  onChange={(e) => setMessages(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  style={{
                    borderRadius: "20px",
                    padding: "12px 18px",
                    fontSize: "1rem"
                  }}
                  disabled={sending}
                />
                <button
                  className="btn btn-success px-4 py-2"
                  onClick={handleSend}
                  disabled={sending}
                  style={{ borderRadius: '20px', fontWeight: 500 }}
                >
                  {sending ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    'Send'
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center my-auto text-muted">
              <h5>Select a complaint to start chatting 💬</h5>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
