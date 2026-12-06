'use client';
import { useEffect, useRef } from 'react';

export function Modal({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return <dialog ref={dialog} className="modal" aria-label={title} onCancel={event => { event.preventDefault(); close(); }}>
    <div className="modal-head"><h2>{title}</h2><button aria-label="닫기" onClick={close}>×</button></div>
    {children}
  </dialog>;
}
