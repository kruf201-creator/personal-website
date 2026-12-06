export const categories = ['Music', 'Beats', 'Videos', 'Artwork', 'Projects'] as const;
type Category = typeof categories[number];
export interface Work {
  id: string; title: string; category: Category; image: string; note: string;
  description: string; audio?: string; video?: string;
}
export interface Product {
  id: string; title: string; image: string; price: number; options: string[]; description: string;
}
const image = (name: string) => `/images/${name}.webp`;
export const artist = {
  name: 'LOW SIGNAL', location: 'Seoul, KR', image: image('hero'), email: 'studio@example.com',
  artistBio: 'LOW SIGNAL은 서울을 기반으로 음악과 이미지를 만드는 가상의 독립 아티스트입니다.',
  producerBio: '드럼 머신, 신시사이저와 현장 녹음에서 출발해 질감이 뚜렷한 비트와 사운드스케이프를 만듭니다.',
  history: ['2024 · Low Signal 스튜디오 프로젝트 시작', '2025 · 첫 비트 테이프 제작', '2026 · Concrete Tapes 아카이브 공개'],
  social: ['Instagram', 'SoundCloud', 'Bandcamp'].map(label => ({ label, href: '' })),
};
export const works: Work[] = [
  { id: 'concrete-tapes', title: 'Concrete Tapes', category: 'Music', image: image('concrete'), note: 'EP · LS–001', description: '콘크리트 구조물의 울림과 늦은 밤의 드럼을 담은 첫 번째 테스트 EP.', audio: '/audio/concrete.mp3' },
  { id: 'night-shift', title: 'Night Shift', category: 'Beats', image: image('night'), note: 'Beat tape · LS–002', description: '정제된 베이스와 빈 공간을 중심으로 구성한 비트 테이프.', audio: '/audio/night.mp3' },
  { id: 'in-transit', title: 'In Transit', category: 'Videos', image: image('transit'), note: 'Visual study · LS–003', description: '도시를 통과하는 빛을 주제로 만든 영상 스터디.', video: '/videos/transit.mp4' },
  { id: 'pressure-print', title: 'Pressure Print', category: 'Artwork', image: image('pressure'), note: 'Print study · LS–004', description: '거친 망점과 반복되는 선으로 구성한 인쇄물 실험.' },
  { id: 'underpass', title: 'Underpass Sessions', category: 'Projects', image: image('hero'), note: 'Studio project · LS–005', description: '도시의 지하 공간에서 영감을 받은 사운드와 이미지 아카이브.' },
];
export const tracks = works.flatMap(work => work.audio ? [{ ...work, audio: work.audio }] : []);
export const products: Product[] = [
  { id: 'signal-tee', title: 'Signal Tee', image: image('tee'), price: 39000, options: ['S', 'M', 'L', 'XL'], description: '앞면에 스튜디오 마크가 들어간 검정 티셔츠. 코튼 원단과 여유 있는 실루엣을 가정한 샘플입니다.' },
  { id: 'studio-tote', title: 'Studio Tote', image: image('tote'), price: 26000, options: ['One size'], description: '음반과 작업 노트를 담는 내추럴 캔버스 토트백 샘플입니다.' },
];
export const price = (amount: number) => new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(amount);
