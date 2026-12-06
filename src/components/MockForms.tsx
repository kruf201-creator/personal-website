'use client';
import { useState } from 'react';

export function ContactForm() {
  return <section className="form-panel"><h2>COLLABORATION</h2><p>문의 화면의 예시입니다. 샘플 텍스트로 확인할 수 있습니다.</p>
    <label className="field">문의 유형<select defaultValue="Production"><option>Production</option><option>Collaboration</option><option>Other</option></select></label>
    <label className="field">샘플 메시지<textarea rows={4} placeholder="프로젝트의 방향과 일정을 입력하는 영역입니다." /></label>
    <button className="button" disabled>SEND MESSAGE</button>
  </section>;
}

const modes = ['로그인', '회원가입', '비밀번호 찾기'] as const;
export function AccountForm() {
  const [mode, setMode] = useState<typeof modes[number]>('로그인');
  return <section className="form-panel">
    <div className="filters">{modes.map(item => <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}</div>
    <h2>{mode}</h2><p>계정 화면의 예시입니다.</p>
    <label className="field">이메일<input type="email" disabled placeholder="studio@example.com" /></label>
    {mode !== '비밀번호 찾기' && <label className="field">비밀번호<input type="password" disabled placeholder="••••••••" /></label>}
    <button className="button" disabled>{mode}</button>
  </section>;
}
