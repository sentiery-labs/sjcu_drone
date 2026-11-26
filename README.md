# 드론로봇융합학과 드론 실습 도구

세종사이버대학교 드론로봇융합학과 학생이 쓰는 드론 실습 도구를 모은 정적 페이지다. GitHub Pages 로 https://sentiery-labs.github.io/sjcu_drone/ 에 올린다(저장소 `sentiery-labs/sjcu_drone`).

- `index.html` — 도구 모음(비행 연습 시뮬레이터, 비행시간 계산기, 비행 로그 분석기 "준비 중")
- `simulator/index.html` — 비행 연습 시뮬레이터 홍보·사용법·내려받기
- `style.css`, `favicon.svg`, `img/` 는 두 페이지가 같이 쓴다. 빌드 과정이 없고 글꼴(Pretendard)만 jsDelivr 에서 받는다.
- 그림은 SENTIERY 앱과 각 도구 화면을 찍어 줄인 것이다. 세종사이버대학교 교표와 이름은 학교의 것이다.

새로 바꿀 때:

- 도구를 더하면 `index.html` 의 `.tools` 에 카드를 하나 더한다(그림 960×600, `img/tools/`).
- 시뮬레이터 새 판을 내면 `simulator/index.html` 의 `#download` 구역(판 이름·파일 이름·크기·사용 기간·SHA-256)과 내려받기 단추 주소(지금은 "준비 중")를 바꾼다.

© 2026 이충현(Choonghyun Lee). All rights reserved.
