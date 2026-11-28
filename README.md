# ✦ Winter Glow — 2026 크리스마스 원페이지

눈 내리는 겨울밤 분위기를 담은 인터랙티브 크리스마스 원페이지 웹사이트입니다.
빌드 도구나 라이브러리 없이 HTML, CSS, JavaScript만으로 만들었습니다.

## 주요 기능

- **눈 내리기 효과**: 화면 전체에 눈이 내리는 캔버스 애니메이션 (켜기/끄기 가능)
- **카운트다운**: 2026년 12월 25일까지 남은 시간과 겨울 시즌 진행률 표시
- **어드벤트 캘린더**: 12개의 선물 카드를 하나씩 열어보기
- **트리 꾸미기**: 오너먼트를 걸어 나만의 크리스마스 트리 만들기
- **오르골**: Web Audio API로 연주하는 캐롤 멜로디
- **소원 방명록**: 소원 카드를 남기고 모아보기

트리, 어드벤트 캘린더, 소원 기록은 브라우저의 `localStorage`에 저장되어 새로고침해도 유지됩니다.

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 구조와 각 섹션 |
| `style.css` | 디자인과 애니메이션 |
| `script.js` | 눈 효과, 카운트다운, 트리, 오르골, 방명록 등 동작 |

## 실행 방법

`index.html` 파일을 브라우저로 열면 바로 볼 수 있습니다.

로컬 서버로 실행하려면:

```bash
npx serve .
# 또는
python -m http.server 8000
```

## 기술 스택

- HTML5 / CSS3 / Vanilla JavaScript
- Canvas API, Web Audio API, localStorage
- Google Fonts (Cormorant Garamond, Noto Sans KR)
