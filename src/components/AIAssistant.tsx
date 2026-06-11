import { useState, useEffect, useRef, useCallback } from 'react';

interface AIAssistantProps {
  /** API base URL for the gateway */
  apiBaseUrl: string;
  /** Page context description for smarter responses */
  pageContext?: string;
  /** Site display name */
  siteName: string;
  /** Quick action suggestions based on current page */
  quickActions?: { label: string; action: string }[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const BTN_SIZE = 48;
const COLORS = {
  primary: '#667eea',
  primaryAlt: '#764ba2',
  bg: '#1a1a3e',
  surface: '#222255',
  border: 'rgba(58,58,106,0.6)',
  text: '#e0e0f0',
  textSecondary: '#8888aa',
  inputBg: '#16163a',
};

const BTN_STYLE: React.CSSProperties = {
  position: 'fixed', right: 20, bottom: 100,
  width: BTN_SIZE, height: BTN_SIZE,
  borderRadius: '50%',
  background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryAlt})`,
  border: 'none', cursor: 'pointer',
  zIndex: 999,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  boxShadow: '0 4px 16px rgba(102,126,234,.4)',
  transition: 'transform .2s, box-shadow .2s',
};

const OVERLAY_STYLE: React.CSSProperties = {
  position: 'fixed', inset: 0,
  background: 'rgba(0,0,0,.6)',
  zIndex: 1000,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const DIALOG_STYLE: React.CSSProperties = {
  background: COLORS.bg,
  border: `1px solid ${COLORS.border}`,
  borderRadius: 16, padding: 0,
  width: 420, maxWidth: '92vw',
  maxHeight: '85vh', height: 560,
  display: 'flex', flexDirection: 'column',
  position: 'relative',
  boxShadow: '0 8px 40px rgba(0,0,0,.5)',
};

const ASSISTANT_WELCOME = `你好！我是AI助手，可以帮你解答关于平台使用的问题。你可以问我：

• 如何使用某项功能
• 导航到指定页面
• 查看操作指南
• 解决遇到的问题`;

export default function AIAssistant({
  apiBaseUrl,
  pageContext = '',
  siteName,
  quickActions = [],
}: AIAssistantProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'ai' | 'cs'>('ai');
  const [messages, setMessages] = useState<Message[]>(() => [
    { role: 'assistant', content: ASSISTANT_WELCOME },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Inject keyframes
  useEffect(() => {
    if (!document.getElementById('ai-assistant-styles')) {
      const style = document.createElement('style');
      style.id = 'ai-assistant-styles';
      style.textContent = `
        @keyframes aiFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes aiSlideUp { from { opacity: 0; transform: translateY(20px) scale(.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes aiPulse { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
        .ai-dialog { animation: aiSlideUp .25s ease; }
        .ai-msg-user { animation: aiFadeIn .2s ease; }
        .ai-msg-assistant { animation: aiSlideUp .25s ease; }
        .ai-typing::after { content: '...'; animation: aiPulse 1.5s infinite; }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const systemPrompt = `你是${siteName}的AI助手，平台内置的帮助系统。回答关于如何使用平台功能的问题。${pageContext ? `当前页面：${pageContext}。` : ''}回答要简洁、准确、友好。用中文回复。如果对方想执行某个操作，就告诉用户具体怎么操作。`;

      const token = localStorage.getItem('token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(`${apiBaseUrl}/v1/assistant/chat`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          system_prompt: systemPrompt,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          max_tokens: 1000,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText.length < 100 ? errText : `HTTP ${res.status}`);
      }

      const data = await res.json();
      const reply = data.reply || '抱歉，我没有理解你的问题，请换一种方式提问。';

      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (err: any) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `⚠️ 暂时无法连接AI服务（${err.message || '网络错误'}）。你可以参考页面上的引导操作，或联系客服。`,
      }]);
    } finally {
      setLoading(false);
    }
  }, [input, messages, loading, apiBaseUrl, pageContext, siteName]);

  const handleQuickAction = useCallback((action: string) => {
    setInput(action);
    setTimeout(() => handleSendWithText(action), 100);
  }, []);

  // Separate function for programmatic send
  const handleSendWithText = useCallback(async (text: string) => {
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const systemPrompt = `你是${siteName}的AI助手，平台内置的帮助系统。回答关于如何使用平台功能的问题。${pageContext ? `当前页面：${pageContext}。` : ''}回答要简洁、准确、友好。用中文回复。`;

      const token = localStorage.getItem('token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(`${apiBaseUrl}/v1/assistant/chat`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          system_prompt: systemPrompt,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          max_tokens: 1000,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      const reply = data.reply || '抱歉，我没有理解你的问题。';

      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (err: any) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `⚠️ 暂时无法连接AI服务（${err.message || '网络错误'}）。`,
      }]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading, apiBaseUrl, pageContext, siteName]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        style={BTN_STYLE}
        onClick={() => setOpen(true)}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 24px rgba(102,126,234,.6)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(102,126,234,.4)';
        }}
        title="AI助手"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          <circle cx="9" cy="11" r="1.5" fill="white" opacity="0.7"/>
          <circle cx="15" cy="11" r="1.5" fill="white" opacity="0.7"/>
        </svg>
      </button>

      {/* Dialog */}
      {open && (
        <div style={OVERLAY_STYLE} onClick={() => setOpen(false)}>
          <div
            className="ai-dialog"
            style={DIALOG_STYLE}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 16px', borderBottom: `1px solid ${COLORS.border}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryAlt})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, color: '#fff',
                }}>AI</span>
                <span style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>
                  {tab === 'ai' ? 'AI 助手' : '联系客服'}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: 'transparent', border: 'none',
                  color: COLORS.textSecondary, fontSize: 20, cursor: 'pointer',
                  padding: '2px 6px', borderRadius: 4, lineHeight: 1,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = COLORS.surface; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >✕</button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: `1px solid ${COLORS.border}` }}>
              <button
                style={{
                  flex: 1, padding: '10px 0', cursor: 'pointer',
                  color: tab === 'ai' ? '#fff' : COLORS.textSecondary,
                  fontWeight: tab === 'ai' ? 600 : 400, fontSize: 14,
                  border: 'none', borderBottom: tab === 'ai' ? `2px solid ${COLORS.primary}` : '2px solid transparent',
                  background: 'transparent', fontFamily: 'inherit',
                  transition: 'all .2s',
                }}
                onClick={() => setTab('ai')}
              >
                🤖 AI助手
              </button>
              <button
                style={{
                  flex: 1, padding: '10px 0', cursor: 'pointer',
                  color: tab === 'cs' ? '#fff' : COLORS.textSecondary,
                  fontWeight: tab === 'cs' ? 600 : 400, fontSize: 14,
                  border: 'none', borderBottom: tab === 'cs' ? `2px solid ${COLORS.primary}` : '2px solid transparent',
                  background: 'transparent', fontFamily: 'inherit',
                  transition: 'all .2s',
                }}
                onClick={() => setTab('cs')}
              >
                💬 联系客服
              </button>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {tab === 'ai' ? (
                <>
                  {/* Messages */}
                  <div style={{
                    flex: 1, overflow: 'auto', padding: '12px 16px',
                    display: 'flex', flexDirection: 'column', gap: 10,
                  }}>
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`ai-msg-${msg.role}`}
                        style={{
                          alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                          maxWidth: '85%',
                        }}
                      >
                        <div style={{
                          padding: '10px 14px',
                          borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                          background: msg.role === 'user'
                            ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryAlt})`
                            : COLORS.surface,
                          color: '#fff',
                          fontSize: 13,
                          lineHeight: 1.6,
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                          border: msg.role === 'assistant' ? `1px solid ${COLORS.border}` : 'none',
                        }}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {loading && (
                      <div style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                        <div style={{
                          padding: '10px 14px', borderRadius: '14px 14px 14px 4px',
                          background: COLORS.surface, color: COLORS.textSecondary,
                          fontSize: 13, border: `1px solid ${COLORS.border}`,
                        }}>
                          <span className="ai-typing">思考中</span>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Quick Actions */}
                  {quickActions.length > 0 && messages.length <= 1 && (
                    <div style={{
                      display: 'flex', flexWrap: 'wrap', gap: 6,
                      padding: '0 16px 8px',
                    }}>
                      {quickActions.map((qa, i) => (
                        <button
                          key={i}
                          style={{
                            fontSize: 12, color: COLORS.primary,
                            padding: '5px 12px', borderRadius: 6,
                            border: `1px solid ${COLORS.primary}`,
                            cursor: 'pointer', background: 'transparent',
                            fontFamily: 'inherit',
                            transition: 'all .2s',
                          }}
                          onClick={() => handleQuickAction(qa.action)}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = COLORS.primary;
                            e.currentTarget.style.color = '#fff';
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = COLORS.primary;
                          }}
                        >
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Input */}
                  <div style={{
                    display: 'flex', gap: 8, padding: '10px 16px',
                    borderTop: `1px solid ${COLORS.border}`,
                    background: COLORS.bg,
                  }}>
                    <input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="问一个问题..."
                      style={{
                        flex: 1, padding: '8px 12px',
                        borderRadius: 8, border: `1px solid ${COLORS.border}`,
                        background: COLORS.inputBg, color: '#fff',
                        fontSize: 13, outline: 'none',
                        fontFamily: 'inherit',
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = COLORS.primary; }}
                      onBlur={e => { e.currentTarget.style.borderColor = COLORS.border; }}
                    />
                    <button
                      className="ai-send-btn"
                      onClick={handleSend}
                      disabled={!input.trim() || loading}
                      style={{
                        padding: '8px 14px', borderRadius: 8,
                        border: 'none', cursor: (!input.trim() || loading) ? 'not-allowed' : 'pointer',
                        background: (!input.trim() || loading)
                          ? COLORS.border
                          : `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryAlt})`,
                        color: '#fff', fontSize: 14, fontWeight: 600,
                        opacity: (!input.trim() || loading) ? 0.5 : 1,
                        transition: 'opacity .2s',
                      }}
                    >
                      发送
                    </button>
                  </div>
                </>
              ) : (
                /* Customer Service Tab */
                <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px', textAlign: 'center' }}>
                  <div style={{
                    display: 'inline-flex', padding: 8, background: 'white',
                    borderRadius: 8, border: `1px solid ${COLORS.border}`,
                  }}>
                    <img
                      src="/images/yzr/kefu.png"
                      alt="微信客服二维码"
                      style={{ width: 160, height: 200, objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <h3 style={{ margin: '12px 0 4px', fontSize: 16, color: '#e8e8f0', fontWeight: 600 }}>
                    扫码添加微信客服
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, color: COLORS.textSecondary }}>
                    扫描上方二维码，添加客服微信
                  </p>
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: '#666688' }}>
                    客服工作时间：周一至周五 9:00-18:00
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
