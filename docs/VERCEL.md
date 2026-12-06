# Vercel 배포 및 iPhone Safari 확인

## Vercel 설정

| 항목 | 설정 |
| --- | --- |
| Repository Name | `kruf201-creator/personal-website` |
| Branch | 검토용 `codex/vercel-readiness`, PR 병합 후 운영 기준 `main` |
| Framework Preset | **Other** |
| Root Directory | 저장소 루트 `.` (기본값) |
| Build Command | `npm run build` |
| Output Directory | `out` |
| Install Command | `npm ci` |
| Environment Variables | 입력할 값 없음 |
| Node.js Version | 24.x |

사이트는 Next.js로 만든 정적 내보내기 프로젝트입니다. Vercel의 **Other** 프리셋은 빌드 결과인 `out`의 HTML, JavaScript, 이미지와 미디어를 그대로 제공합니다. `vercel.json`의 `framework: null`이 이 프리셋에 해당합니다. 이 파일의 Git 설정은 푸시와 PR에 따른 자동 배포를 끕니다.

사용자가 배포할 시점에 Vercel에서 이 저장소를 가져오고 위 설정을 확인합니다. 첫 배포는 배포할 코드가 들어 있는 브랜치를 확인한 뒤 시작합니다. PR을 먼저 검토하고 병합했다면 `main`을 선택합니다. 이미 Vercel 프로젝트가 연결되어 있다면 **Deployments → Create Deployment**에서 대상 브랜치 또는 커밋을 지정할 수 있습니다. Vercel이 생성한 배포 URL로 접속하면 별도 도메인 없이 확인할 수 있습니다.

- [Vercel 빌드 설정](https://vercel.com/docs/builds/configure-a-build)
- [Git 자동 배포 설정](https://vercel.com/docs/project-configuration/git-configuration)
- [브랜치 또는 커밋으로 수동 배포](https://vercel.com/changelog/manually-create-deployments-by-commit-or-branch-in-the-dashboard)

## iPhone Safari 확인 순서

1. Vercel 배포 URL을 Safari에서 엽니다. 세로 화면에서 메뉴, 검색, 작업 및 상품 상세를 열어 좌우 스크롤이나 가림이 없는지 확인합니다.
2. 하단 재생 버튼을 눌러 음원을 재생한 후 About이나 Works로 이동합니다. 소리가 이어지는지와 재생 시간이 증가하는지 확인합니다. 일시정지, 이전·다음 곡과 진행 위치도 확인합니다.
3. Works의 In Transit 상세에서 동영상을 재생합니다. iPhone의 음량은 기기 버튼으로도 확인합니다.
4. 상품 옵션을 선택해 장바구니에 넣고, 수량 변경과 삭제가 총액에 반영되는지 확인합니다. 새로고침 뒤에도 장바구니가 복원되는지 확인합니다.

## 로컬 브라우저 재검증

`npm ci`와 `npm run build` 후 한 터미널에서 `npm run preview`를 실행하고, 다른 터미널에서 다음을 실행합니다.

```bash
npx playwright install webkit
PW_BROWSER=webkit npm test
```

Playwright WebKit 테스트는 데스크톱과 모바일 폭, iPhone 13 기기 설정의 터치 메뉴를 검사합니다. 실제 iOS Safari와 Vercel의 배포 결과는 위의 실기기 절차에서 확인합니다.
