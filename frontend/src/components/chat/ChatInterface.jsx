import { useEffect, useRef } from 'react';
import { MessageSquare, Sparkles, Trash2, AlertTriangle } from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import './ChatInterface.css';

export default function ChatInterface({ institutionId, documentCount }) {
  const { messages, loading, error, sendMessage, clearChat } = useChat(institutionId);
  const messagesEndRef = useRef(null);
  const hasDocuments = documentCount > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {!hasDocuments && messages.length === 0 && (
          <div className="chat-notice">
            <AlertTriangle size={18} />
            <div>
              <strong>No documents uploaded</strong>
              <p>Upload PDF documents in the Documents tab first. The AI needs documents to answer your questions.</p>
            </div>
          </div>
        )}

        {hasDocuments && messages.length === 0 && (
          <div className="chat-welcome">
            <div className="chat-welcome-icon">
              <Sparkles size={28} />
            </div>
            <h3>Ask anything about this institution</h3>
            <p>
              The AI will search through {documentCount} uploaded document{documentCount !== 1 ? 's' : ''} to find answers and cite its sources.
            </p>
            <div className="chat-suggestions">
              <button
                className="chat-suggestion"
                onClick={() => sendMessage('What programs or courses are offered?')}
                disabled={loading}
              >
                What programs are offered?
              </button>
              <button
                className="chat-suggestion"
                onClick={() => sendMessage('What are the admission requirements?')}
                disabled={loading}
              >
                Admission requirements?
              </button>
              <button
                className="chat-suggestion"
                onClick={() => sendMessage('Tell me about the campus facilities.')}
                disabled={loading}
              >
                Campus facilities?
              </button>
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}

        {loading && (
          <div className="chat-message chat-message-assistant">
            <div className="chat-avatar chat-avatar-assistant">
              <Sparkles size={16} />
            </div>
            <div className="chat-message-body">
              <span className="chat-message-role">Academa AI</span>
              <div className="chat-typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="chat-error">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length > 0 && (
        <div className="chat-toolbar">
          <button className="btn btn-ghost btn-sm" onClick={clearChat}>
            <Trash2 size={14} />
            Clear chat
          </button>
        </div>
      )}

      <ChatInput
        onSend={sendMessage}
        loading={loading}
        disabled={!hasDocuments}
      />
    </div>
  );
}
