# 드론로봇융합학과 드론 실습 도구

세종사이버대학교 드론로봇융합학과 학생이 쓰는 드론 실습 도구를 모은 정적 페이지다. GitHub Pages 로 https://sentiery-labs.github.io/sjcu_drone/ 에 올린다.

- `index.html` — 도구 모음(비행 연습 시뮬레이터, 비행시간 계산기, 비행 로그 분석기 "준비 중")
- `simulator/index.html` — 비행 연습 시뮬레이터 홍보·사용법·내려받기
- 이 저장소의 파일은 **빌드 결과물**이다. 원본은 SENTIERY 저장소의 `site/sjcu-src`(React + Astryx 부품)이고, 빌드 때 HTML 로 미리 그려 JavaScript 없이 열린다. 여기서 직접 고치지 않는다.
- `assets/reset.css`·`astryx.css`·`theme.css` 는 Astryx(Meta, MIT) 0.7.17 의 미리 빌드된 CSS 다(`assets/LICENSE-astryx.txt`). `assets/site.css` 는 쪽 배치와 학과 색이다. 글꼴(Pretendard)만 jsDelivr 에서 받는다.
- 그림은 SENTIERY 앱과 각 도구 화면을 찍어 줄인 것이다. 세종사이버대학교 교표와 이름은 학교의 것이다.

© 2026 이충현(Choonghyun Lee). All rights reserved.
학과 사이트의 [SJ-ARC 동아리](https://sj-arc.org/) 메뉴는 빌드 후 배포 전에 `node link-club.mjs`로 다시 적용할 수 있습니다.
