# 인터넷에 올리기: GitHub → Vercel(기본) / Netlify

사용자가 정하지 않았으면 **GitHub + Vercel**을 추천한다(고칠 때마다 자동 반영, PR마다 미리보기 주소).

## 공통 규칙

- **올리기 전에 반드시 사용자에게 묻는다.** 누구나 볼 수 있게 된다. 임시 정보(`data-assumed`)·가짜 연락처·연습용 사진이 남아 있으면 먼저 알리고, 연습용이면 페이지에 "연습용 예시"를 표시한다.
- 올리기 전 점검: 다섯 폭 반응형, 깨진 링크·사진 없음, `<title>`·`meta description`·`og:image`·파비콘.
- 올린 뒤 주소를 열어 휴대폰·컴퓨터 화면을 캡처해 보여준다.
- 토큰은 채팅에 붙여 넣게 하지 않는다. 클라우드는 `request_credential`, PC는 각 도구의 `login`.

## GitHub (코드 보관함)

- 연습은 이 저장소(mico2222/mico)의 폴더에 두고 작업 브랜치 → PR → main(사용자가 "합쳐줘"라고 할 때).
- 실제 고객 사이트는 원하면 새 **비공개** 저장소: `gh api user/repos -f name=<이름> -F private=true`. 저장소가 비공개여도 올린 사이트는 공개된다고 알린다.

## Vercel

- **처음 한 번(사용자가 PC에서)**: vercel.com에 GitHub로 가입 → Add New → Project → 저장소 Import → Root Directory를 사이트 폴더로 → HTML만이면 Framework "Other" → Deploy. 누를 버튼을 하나씩 안내한다.
- 그 뒤로는 main에 합칠 때마다 자동으로 다시 올라간다. 주소는 `https://<이름>.vercel.app`, 자기 도메인은 Settings → Domains.
- 직접 올릴 때: 사이트 폴더에서 `npx vercel deploy --prod --yes`(토큰 `VERCEL_TOKEN`). 클라우드에서는 vercel.com이 막혀 있을 수 있어 PC 연결을 먼저 권한다.

## Netlify (대안)

- 가장 쉬움: PC에서 app.netlify.com/drop 에 사이트 폴더를 끌어다 놓는다.
- GitHub 연결: Add new site → Import from Git → Base directory 지정.
- 직접: `npx netlify-cli deploy --dir=<폴더> --prod`. React는 먼저 빌드하고 결과 폴더를 올린다.
