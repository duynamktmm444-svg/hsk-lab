import { useMemo, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { shuffleSeeded } from '../../lib/utils';

interface OrderInputProps {
  tokens: string[];
  value: string[] | undefined;
  onChange: (next: string[]) => void;
  seed: string;
}

interface Unit {
  uid: string;
  text: string;
}

function recoverPicked(value: string[] | undefined, units: Unit[]): string[] {
  if (!value || value.length === 0) return [];
  const used = new Set<string>();
  const picked: string[] = [];
  for (const text of value) {
    const unit = units.find((u) => u.text === text && !used.has(u.uid));
    if (unit) {
      used.add(unit.uid);
      picked.push(unit.uid);
    }
  }
  return picked;
}

export function OrderInput({ tokens, value, onChange, seed }: OrderInputProps) {
  const units = useMemo<Unit[]>(() => tokens.map((text, index) => ({ uid: `t${index}`, text })), [tokens]);
  const shuffled = useMemo(() => shuffleSeeded(units, seed), [units, seed]);
  const byUid = useMemo(() => new Map(units.map((u) => [u.uid, u])), [units]);
  const [picked, setPicked] = useState<string[]>(() => recoverPicked(value, units));

  const emit = (nextUids: string[]) => {
    setPicked(nextUids);
    onChange(nextUids.map((uid) => byUid.get(uid)?.text ?? ''));
  };

  const remaining = shuffled.filter((u) => !picked.includes(u.uid));

  return (
    <div className="order-input">
      <div className={`order-zone order-answer ${picked.length > 0 ? 'has-items' : ''}`}>
        <div className="order-zone-head">
          <span className="order-zone-label">Câu trả lời của bạn</span>
          {picked.length > 0 && (
            <button type="button" className="text-link text-link-btn text-link-sm" onClick={() => emit([])}>
              <RotateCcw size={13} aria-hidden="true" />
              Xóa hết
            </button>
          )}
        </div>
        {picked.length === 0 ? (
          <p className="order-placeholder">Bấm các từ / cụm từ bên dưới theo thứ tự để ghép thành câu hoàn chỉnh.</p>
        ) : (
          <div className="order-answer-line" aria-label="Câu đã ghép">
            {picked.map((uid, index) => (
              <button
                key={`${uid}-${index}`}
                type="button"
                className="token-chip token-picked"
                onClick={() => emit(picked.filter((_, i) => i !== index))}
                aria-label={`Bỏ từ thứ ${index + 1}: ${byUid.get(uid)?.text ?? ''}`}
                title="Bấm để bỏ từ này"
              >
                <span className="token-index">{index + 1}</span>
                <span className="tx-cn">{byUid.get(uid)?.text}</span>
                <X size={13} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="order-zone order-bank">
        <div className="order-zone-head">
          <span className="order-zone-label">Các từ / cụm từ còn lại · {remaining.length}</span>
        </div>
        {remaining.length === 0 ? (
          <p className="order-placeholder order-placeholder-ok">Bạn đã dùng hết các từ. Hãy kiểm tra lại thứ tự câu.</p>
        ) : (
          <div className="order-bank-line">
            {remaining.map((unit) => (
              <button
                key={unit.uid}
                type="button"
                className="token-chip token-available"
                onClick={() => emit([...picked, unit.uid])}
                aria-label={`Thêm từ: ${unit.text}`}
              >
                <span className="tx-cn">{unit.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="order-tip">Bấm vào từ ở khung trên để bỏ ra nếu ghép nhầm. Dấu câu cũng được tính là một từ.</p>
    </div>
  );
}
