# design.huny.dev

AI로 UI를 설계할 때 뻔하고 비슷비슷한 기본 스타일에서 벗어나, 컨셉·테마·디자인 언어를 시각적으로 빠르게 탐색하고 AI에게 즉시 전달할 수 있는 **`DESIGN.md` & 프롬프트 카탈로그**입니다.

- **Live Site**: https://design.huny.dev
- **LLM Directory**: https://design.huny.dev/llms.txt
- **Catalog JSON**: https://design.huny.dev/prompts/index.json
- **Raw Style Guides**: `https://design.huny.dev/prompts/<style-id>.md`

## 주요 기능

- **30개 핵심 디자인 아키타입**: 미니멀 & 에디토리얼, 모던 SaaS, 볼드 & 레트로, 테크 & 데이터, 무드 & 럭셔리 전반에 걸친 뚜렷한 시각 언어 (`apps.huny.dev` 생태계 레퍼런스 포함)
- **라이브 CSS 미니 UI 썸네일**: 정적 이미지가 아닌 실제 타이포·팔레트·보더·그림자·레이아웃으로 렌더링되는 인터랙티브 썸네일
- **상세 인스펙터**:
  - **라이브 프리뷰**: 랜딩 히어로 / 대시보드 / UI 컴포넌트 시트 실시간 전환
  - **토큰 & 가이드**: 원클릭 컬러 토큰 복사, 타이포·지오메트리 스펙, AI 안티패턴(DO / DON'T)
  - **DESIGN.md (AI 전달)**: 프로젝트 맥락별(범용/랜딩/대시보드/블로그/모바일) 맞춤 `DESIGN.md` 복사, `.md` 다운로드, Raw URL 제공
- **나란히 비교(Compare)**: 최대 3개 스타일을 한 화면에서 팔레트·형태·용도 기준으로 비교

## 개발 및 빌드 (WSL)

```bash
npm install
npm run dev      # 로컬 개발 서버 (http://127.0.0.1:5199)
npm run build    # prompts/*.md + llms.txt 생성 → TypeScript 검사 → Vite 빌드
```

## 배포 구조

- **Hosting**: GitHub Pages (`.github/workflows/deploy.yml` 자동 빌드 및 배포)
- **DNS**: Cloudflare DNS (`design.huny.dev` → `CNAME` → `hunydev.github.io`)
