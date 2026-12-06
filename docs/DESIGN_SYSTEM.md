# 디자인 수정 방법

**브랜드와 메뉴.** `src/config/site.ts`에서 `brand`, `mark`, `title`, `version`, `nav`를 수정합니다. `mark`는 현재 글자 기호입니다. 이미지 로고로 교체하려면 `src/components/Shell.tsx`의 헤더와 푸터 로고를 함께 수정합니다.

**색상과 간격.** `src/styles/tokens.css`의 `--bg`(배경), `--fg`(텍스트), `--accent`(강조색), `--muted`(보조 텍스트), `--line`(구분선)을 변경합니다. `--gutter`는 양쪽 여백, `--space`는 섹션 간격, `--gap`은 카드 간격입니다.

**글꼴과 크기.** `--title`과 `--body`는 제목과 본문 글꼴입니다. `--body-size`로 본문 크기를 조정하고 제목은 `--hero-size`, `--heading-size`, `--page-title-size`에서 각각 조정합니다. 우선 설치된 글꼴을 사용하므로 기기에 따라 글꼴 모양이 조금 달라집니다.

**이미지와 버튼.** `--cover`는 카드 비율, `--hero-ratio`는 메인 이미지 비율입니다. `--button-radius`와 `--card-radius`는 모서리의 둥근 정도입니다. 세부 스타일은 `global.css`의 `.button`, `.card-image`에서 수정합니다. 메인 이미지는 `public/images/hero.webp`를 교체하거나 `src/app/page.tsx`의 경로를 수정합니다.

**반응형.** `global.css` 하단의 850px 기준에서 모바일 메뉴가 표시되고, 620px 기준에서 상세 화면이 한 열로 바뀝니다. CSS 변수는 일반 미디어 쿼리 조건에 사용할 수 없어 기준값을 같은 파일에 모았습니다. 수정 후 360px부터 넓은 화면까지 확인하세요.

**콘텐츠.** `catalog.ts`의 작업물과 상품 정보를 바꾸고, `public/`에 실제 파일을 복사합니다. 음원과 영상은 각 작업 항목의 `audio`와 `video` 경로를 변경합니다. 작업과 상품의 `id`는 상세 화면 주소에 사용되므로 고유해야 합니다.
