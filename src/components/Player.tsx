'use client';
/* eslint-disable @next/next/no-img-element -- 로컬 WebP */
import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { artist, tracks } from '@/data/catalog';
import { Modal } from './Modal';

const PlayerContext = createContext<{ id: string; playing: boolean; toggle: (id?: string) => void } | null>(null);
const time = (value: number) => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;

export function PlayTrack({ id }: { id: string }) {
  const player = useContext(PlayerContext);
  return <button className="button" onClick={() => player?.toggle(id)}>{player?.id === id && player.playing ? 'Ⅱ PAUSE' : '▶ PLAY TRACK'}</button>;
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [playlist, setPlaylist] = useState(false);
  const [error, setError] = useState('');
  const track = tracks[index];
  const attachAudio = useCallback((media: HTMLAudioElement | null) => {
    audio.current = media;
    if (media && Number.isFinite(media.duration)) setDuration(media.duration);
  }, []);
  function changeVolume(event: React.ChangeEvent<HTMLInputElement>) {
    const value = Number(event.target.value);
    if (audio.current) audio.current.volume = value / 100;
    setVolume(value);
  }
  function select(next: number, shouldPlay = true) {
    const media = audio.current;
    if (!media) return;
    const target = (next + tracks.length) % tracks.length;
    setError('');
    if (target !== index) {
      setIndex(target);
      setPosition(0);
      setDuration(0);
      media.src = tracks[target].audio;
    }
    if (!shouldPlay) return;
    void media.play().catch((reason: DOMException) => {
      if (reason.name !== 'AbortError') setError('음원을 재생할 수 없습니다.');
    });
  }
  function toggle(id = track.id) {
    if (id === track.id && !audio.current?.paused) audio.current?.pause();
    else {
      const next = tracks.findIndex(item => item.id === id);
      if (next >= 0) select(next);
    }
  }
  return <PlayerContext.Provider value={{ id: track.id, playing, toggle }}>
    {children}
    <audio ref={attachAudio} src={tracks[0].audio} preload="metadata"
      onDurationChange={event => { const total = event.currentTarget.duration; setDuration(Number.isFinite(total) ? total : 0); }}
      onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onEnded={() => select(index + 1)} onError={() => setError('음원 파일을 불러올 수 없습니다.')} />
    <aside className="player" aria-label="음악 플레이어">
      <div className="track"><img src={track.image} alt="" /><div><strong>{track.title}</strong><small>{artist.name}</small></div></div>
      <div className="transport">
        <button onClick={() => select(index - 1, playing)} aria-label="이전 곡">|◀</button>
        <button className="play-toggle" onClick={() => toggle()} aria-label={playing ? '일시정지' : '재생'}>{playing ? 'Ⅱ' : '▶'}</button>
        <button onClick={() => select(index + 1, playing)} aria-label="다음 곡">▶|</button>
      </div>
      <div className="timeline"><span>{time(position)}</span>
        <input aria-label="재생 위치" type="range" min="0" max={duration || 1} step="0.1" value={position} disabled={!duration}
          onChange={event => { if (audio.current) { audio.current.currentTime = Number(event.target.value); setPosition(audio.current.currentTime); } }} />
        <span>{time(duration)}</span>
      </div>
      <div className="volume"><span aria-hidden="true">◖))</span><input aria-label="볼륨" type="range" value={volume}
        onChange={changeVolume} /></div>
      <button className="queue" aria-label="플레이리스트" onClick={() => setPlaylist(true)}>☷</button>
      {error && <span className="player-error" role="status">{error}</span>}
    </aside>
    {playlist && <Modal title="PLAYLIST" close={() => setPlaylist(false)}>
      <label className="field playlist-volume">볼륨<input aria-label="플레이리스트 볼륨" type="range" value={volume}
        onChange={changeVolume} /></label>
      {tracks.map((item, number) => <button className="list-row" key={item.id} onClick={() => toggle(item.id)} aria-current={index === number ? true : undefined}>{item.title}<span>{index === number && playing ? 'Ⅱ' : '▶'}</span></button>)}
    </Modal>}
  </PlayerContext.Provider>;
}
