import ReactMarkdown from 'react-markdown';
import { User, Sparkles } from 'lucide-react';
import SourceCard from './SourceCard';
import './ChatMessage.css';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`chat-message ${isUser ? 'chat-message-user' : 'chat-message-assistant'}`}>
      <div className={`chat-avatar ${isUser ? 'chat-avatar-user' : 'chat-avatar-assistant'}`}>
        {isUser ? <User size={16} /> : <Sparkles size={16} />}
      </div>
      <div className="chat-message-body">
        <span className="chat-message-role">
          {isUser ? 'You' : 'Academa AI'}
        </span>
        <div className="chat-message-content">
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          )}
        </div>
        {message.sources && message.sources.length > 0 && (
          <div className="chat-message-sources">
            <span className="chat-sources-label">Sources</span>
            <div className="chat-sources-list">
              {message.sources.map((source, i) => (
                <SourceCard key={i} source={source} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
