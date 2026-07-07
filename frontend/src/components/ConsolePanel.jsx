import React, { useEffect, useRef, useState } from 'react';

function lineColor(line) {
  if (/\[ERROR\]/i.test(line))         return '#ff4f4f';
  if (/\[(?:WARNING|WARN)\]/i.test(line)) return '#ffcc00';
  if (/\[(?:DEBUG|VERBOSE)\]/i.test(line)) return '#3a5060';
  if (/\[INFO\]/i.test(line))          return '#4fd1ff';
  return '#4a6070';
}

export default function ConsolePanel({ lines }) {
  const bottomRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [filter, setFilter] = useState('');

  const displayed = filter
    ? lines.filter((e) => e.line.toLowerCase().includes(filter.toLowerCase()))
    : lines;

  useEffect(() => {
    if (autoScroll && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [lines, autoScroll]);

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div
        className="flex items-center gap-3 px-3 py-1.5 border-b shrink-0"
        style={{ borderColor: '#1a2535', background: '#080d12' }}
      >
        <span className="text-xs font-mono font-bold tracking-widest text-gray-600 shrink-0">
          RAW CONSOLE
        </span>
        <input
          type="text"
          placeholder="filter..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="flex-1 bg-transparent text-xs font-mono text-gray-300 placeholder-gray-700 border-none outline-none min-w-0"
        />
        <button
          onClick={() => setAutoScroll((v) => !v)}
          className="shrink-0 text-xs font-mono px-2 py-0.5 rounded transition-colors"
          style={{
            background: autoScroll ? 'rgba(79,209,255,0.12)' : 'transparent',
            color: autoScroll ? '#4fd1ff' : '#556677',
            border: `1px solid ${autoScroll ? 'rgba(79,209,255,0.3)' : '#1e2a3a'}`
          }}
        >
          AUTO
        </button>
        <span className="text-xs font-mono text-gray-700 shrink-0">{displayed.length}</span>
      </div>

      {/* Log output */}
      <div
        className="flex-1 overflow-y-auto px-3 py-2 font-mono text-xs leading-5 select-text"
        style={{ background: '#050a0e' }}
      >
        {/* Reverse so newest lines are at bottom (natural console feel) */}
        {[...displayed].reverse().map((entry, i) => (
          <div key={i} style={{ color: lineColor(entry.line) }}>
            <span className="text-gray-700 mr-2 select-none">
              {new Date(entry.ts).toLocaleTimeString()}
            </span>
            {entry.line}
          </div>
        ))}
        {displayed.length === 0 && (
          <div className="text-gray-700 text-center mt-10">No console output yet</div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
