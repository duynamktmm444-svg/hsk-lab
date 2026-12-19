import { useEffect, useRef, useState } from 'react';
import { AudioLines, Eye, EyeOff, Headphones, Info, Pause, Play, RotateCcw } from 'lucide-react';
import { hasChineseVoice, speakChinese, stopSpeaking } from '../../lib/speech';

interface ListeningPlayerProps {
  audioText: string;
}

type PlayerStatus = 'checking' | 'idle' | 'loading' | 'playing';

function parseLines(text: string) {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(男|女|甲|乙|A|B|M|F)[：:]\s*(.*)$/i);
      if (!match) return { speaker: '', tone: 'narrator' as const, text: line };
      const speaker = match[1].toUpperCase();
      const tone = ['男', '乙', 'M'].includes(speaker) ? ('male' as const) : ('female' as const);
      return { speaker, tone, text: match[2] };
    });
}

export function ListeningPlayer({ audioText }: ListeningPlayerProps) {
  const [status, setStatus] = useState<PlayerStatus>('checking');
  const [voiceMissing, setVoiceMissing] = useState(false);
  const [hadError, setHadError] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [plays, setPlays] = useState(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    hasChineseVoice().then((ok) => {
      if (!mounted.current) return;
      setVoiceMissing(!ok);
      setStatus('idle');
      if (!ok) setShowTranscript(true);
    });
    return () => {
      mounted.current = false;
      stopSpeaking();
    };
  }, [audioText]);

  const handleToggle = async () => {
    if (status === 'playing' || status === 'loading') {
      stopSpeaking();
      setStatus('idle');
      return;
    }
    setHadError(false);
    setStatus('loading');
    stopSpeaking();
    const ok = await speakChinese(audioText, {
      rate: 0.88,
      onStart: () => {
        if (!mounted.current) return;
        setStatus('playing');
        setPlays((n) => n + 1);
      },
      onEnd: () => {
        if (!mounted.current) return;
        setStatus('idle');
      },
      onError: (reason) => {
        if (!mounted.current) return;
        setStatus('idle');
        if (reason === 'no-voice' || reason === 'unsupported') {
          setVoiceMissing(true);
          setShowTranscript(true);
        } else {
          setHadError(true);
        }
      },
    });
    if (!ok && mounted.current) setStatus('idle');
  };

  const lines = parseLines(audioText);
  const isBusy = status === 'playing' || status === 'loading';

  return (
    <div className="listening-player">
      <div className={`audio-console ${isBusy ? 'is-playing' : ''}`}>
        <span className="audio-console-icon" aria-hidden="true">
          {isBusy ? <AudioLines size={24} /> : <Headphones size={24} />}
        </span>
        <div className="audio-console-copy">
          <strong>{status === 'playing' ? 'Đang phát audio…' : status === 'loading' ? 'Đang chuẩn bị giọng đọc…' : 'Nghe đoạn hội thoại'}</strong>
          <span>
            {voiceMissing
              ? 'Thiết bị chưa có giọng đọc tiếng Trung — hãy dùng lời thoại bên dưới.'
              : 'Giọng đọc tiếng Trung của trình duyệt · Có thể nghe lại nhiều lần'}
          </span>
        </div>
        <div className="audio-console-actions">
          <button
            type="button"
            className={`btn ${isBusy ? 'btn-outline' : 'btn-primary'} audio-play-btn`}
            onClick={handleToggle}
            disabled={status === 'checking' || voiceMissing}
            aria-label={isBusy ? 'Dừng phát audio' : plays > 0 ? 'Nghe lại audio' : 'Phát audio'}
          >
            {isBusy ? <Pause size={18} aria-hidden="true" /> : plays > 0 ? <RotateCcw size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {isBusy ? 'Dừng' : plays > 0 ? 'Nghe lại' : 'Phát audio'}
          </button>
        </div>
      </div>

      {hadError && (
        <p className="inline-alert inline-alert-warn" role="alert">
          <Info size={16} aria-hidden="true" />
          Không phát được audio trên trình duyệt này. Hãy thử bấm lại, hoặc đọc lời thoại bên dưới để tiếp tục làm bài.
        </p>
      )}

      <div className="transcript-tools">
        <button
          type="button"
          className="text-link text-link-btn"
          onClick={() => setShowTranscript((v) => !v)}
          aria-expanded={showTranscript}
        >
          {showTranscript ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
          {showTranscript ? 'Ẩn lời thoại' : 'Hiện lời thoại (hỗ trợ khi không nghe được)'}
        </button>
        {!voiceMissing && (
          <span className="transcript-note">
            {plays > 0 ? `Đã nghe ${plays} lần` : 'Gợi ý: nghe 1–2 lần trước khi xem lời thoại'}
          </span>
        )}
      </div>

      {showTranscript && (
        <div className="transcript-box">
          <span className="transcript-label">Lời thoại</span>
          {lines.map((line, index) => (
            <p key={index} className={`transcript-line transcript-${line.tone}`}>
              {line.speaker && <span className="speaker-tag">{line.speaker}</span>}
              <span className="tx-cn">{line.text}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
