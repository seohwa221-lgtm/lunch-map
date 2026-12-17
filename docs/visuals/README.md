# 그림 원본

`docs/images/timeline.png`·`workflow.png`를 만드는 HTML입니다. 내용을 고친 뒤 다시 찍으면 됩니다.

1. 이 폴더에 [Pretendard](https://www.npmjs.com/package/pretendard) 가변 글꼴 `PretendardVariable.woff2`를 둡니다 (`npm pack pretendard` → `dist/web/variable/woff2/`).
2. `node shot.js $PWD/timeline.html=../images/timeline.png $PWD/workflow.html=../images/workflow.png` (Playwright 필요, 2배 해상도로 저장)
