# Personal Website Ver 0.1

독립 힙합 아티스트와 음악 프로듀서를 위한 반응형 개인 사이트 시안입니다. 임시 브랜드는 **LOW SIGNAL**이며 예시 작업물, 상품, 음원을 포함합니다.

## 내 컴퓨터에서 열기

1. [Node.js](https://nodejs.org/) 24 LTS를 설치합니다. npm도 함께 설치됩니다.
2. ZIP을 풀고 `package.json`이 보이는 폴더에서 터미널을 엽니다.
3. 다음 명령을 한 줄씩 실행합니다.

```bash
npm ci
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다. 터미널에서 Ctrl+C를 누르면 서버가 종료됩니다. 설치할 때는 npm에 접속해야 하며, 설치 이후 사이트 콘텐츠와 기능은 로컬에서 실행됩니다.

## 정적 빌드로 열기

개발 서버를 종료하고 다음을 실행한 뒤 같은 주소를 엽니다.

```bash
npm run build
npm run preview
```

빌드 결과는 `out/`에 만들어집니다. 이 파일은 로컬 미리보기 서버를 통해 열 수 있습니다. 다른 포트가 필요하면 `npm run preview -- 3001`을 실행합니다.

## 확인 명령

```bash
npm run lint
npm run typecheck
npx playwright install chromium
npm test
```

브라우저 테스트를 실행할 때는 위의 로컬 서버를 켜 둡니다. Linux에서 시스템 Chromium을 사용하려면 `CHROMIUM_PATH=/usr/bin/chromium npm test`로 실행합니다. `PW_URL`로 테스트 주소를 변경할 수 있고, `PW_SCREENSHOTS=1`을 지정하면 화면을 저장합니다.

## 수정할 곳

- 브랜드, 메뉴, 버전은 `src/config/site.ts`
- 작업물, 상품, 프로필과 SNS는 `src/data/catalog.ts`
- 기본 색상, 글꼴, 여백은 `src/styles/tokens.css`
- 설치 버전은 `package.json`과 `package-lock.json`에 기록되어 있습니다.

[디자인 수정 방법](docs/DESIGN_SYSTEM.md) · [기술 구조](docs/ARCHITECTURE.md) · [테스트 결과](docs/TEST_REPORT.md) · [개발 로드맵](docs/ROADMAP.md)

Vercel에서 수동 배포하거나 iPhone으로 확인할 때는 [Vercel 배포 안내](docs/VERCEL.md)를 참고하세요.
