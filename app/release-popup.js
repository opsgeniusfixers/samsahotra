'use client';

import {useEffect, useRef, useState} from 'react';

const key = 'dismissed:AMxD8OSTaf8';

export default function ReleasePopup() {
  const dialog = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {}
    setVisible(true);
  }, []);

  useEffect(() => {
    if (visible) dialog.current.showModal();
  }, [visible]);

  function dismiss() {
    try { sessionStorage.setItem(key, '1'); } catch {}
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <dialog ref={dialog} className="release-popup" aria-labelledby="release-heading"
      onClose={dismiss} onClick={e => {
        if (e.target === e.currentTarget) dialog.current.close();
      }}>
      <style>{`
        html:has(.release-popup[open]) {overflow:hidden}
        .release-popup {margin:auto;padding:0;width:min(92vw,840px);max-height:94dvh;
          background:var(--panel);color:var(--ink);border:1px solid #e5bd7c66;border-radius:16px}
        .release-popup::backdrop {background:#000c}
        .release-popup .release-top {display:flex;align-items:center;justify-content:space-between;
          padding:10px 12px 10px 20px;color:var(--gold);font: bold 13px sans-serif;letter-spacing:.16em}
        .release-popup button {background:transparent;color:white;border:1px solid var(--line);
          width:44px;height:44px;border-radius:50%;font:26px sans-serif;cursor:pointer}
        .release-popup iframe {display:block;border:0;width:100%;aspect-ratio:16/9;max-height:65dvh}
        .release-popup a {display:block;text-align:center;padding:16px;color:var(--gold)}
      `}</style>
      <div className="release-top">
        <span id="release-heading">NEW RELEASE</span>
        <button type="button" aria-label="Close video" onClick={() => dialog.current.close()}>×</button>
      </div>
      <iframe title="Sam Sahotra – New release"
        src="https://www.youtube-nocookie.com/embed/AMxD8OSTaf8?start=84&playsinline=1"
        allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      <a href="https://www.youtube.com/watch?v=AMxD8OSTaf8&t=84s" target="_blank" rel="noopener noreferrer">
        Watch on YouTube ↗
      </a>
    </dialog>
  );
}
