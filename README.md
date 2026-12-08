# 모바일 청첩장

순수 HTML + CSS + JS. 빌드 없음.

## 내용 수정
- `content.js`만 고치면 됩니다. `ko`는 한국어, `en`은 영어 버튼을 눌렀을 때 덮어쓰는 값입니다.
- 줄바꿈은 문자열 안에 `\n`.
- 사진 교체: `assets/`의 같은 이름 파일을 바꾸거나 `content.js`의 경로를 바꿉니다.

## 섹션 순서·여백
- 순서: `content.js`의 `sections` 배열 순서를 바꾸거나 항목을 지웁니다.
  (예식장은 커버 안, 계좌는 `closing` 안에 들어 있습니다.)
- 여백: `style.css` 맨 위 변수 (`--photo-w`, `--cover-py`, `--location-py`, `--greeting-py` 등) 숫자만 바꿉니다. 커버는 첫 화면에 다 들어오도록 화면 높이에 맞춰 자동으로 줄어듭니다.

## 미리보기
```
npx http-server -p 8080 -c-1
```
http://localhost:8080 (영어: `?lang=en`)

배포 주소: https://choineon.github.io/WeddingInvitation/ (QR: `qr/`, git에는 안 올라감)

## 배포 (GitHub Pages)
```
git add -A
git commit -m "내용 수정"
git push
```
push 후 1~2분 뒤 같은 주소에 반영됩니다. 주소가 바뀌지 않으므로 QR은 다시 만들 필요 없습니다.
