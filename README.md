# 심봉교 포트폴리오

금융 시스템을 개발하는 백엔드·풀스택 개발자 심봉교의 포트폴리오입니다.

- 이엘온소프트: AML · FATCA/CRS · WLF · 책무구조도
- 건국대학교 공학대학원 인공지능융합학과 재학 중
- 진행 프로젝트: [헬쑤](https://health-app-five-iota.vercel.app), [위스키다모아](https://whisky-app-vert.vercel.app)
- IDE 형태의 소개·기술·프로젝트·경력·문서 다운로드 화면

## 실행

```sh
npm ci
npm run dev
npm run build
```

개발 서버 기본 주소는 `http://localhost:3000`입니다.

## 이력서와 포트폴리오

사이트 첫 화면의 다운로드 버튼 또는 `documents.pdf` 메뉴에서 열거나 다운로드할 수 있습니다.

- [이력서 PDF · 2쪽](public/documents/sim-bonggyo-resume.pdf)
- [포트폴리오 PDF · 13쪽](public/documents/sim-bonggyo-portfolio.pdf)
- [이력서 HTML](public/documents/sim-bonggyo-resume.html)
- [포트폴리오 HTML](public/documents/sim-bonggyo-portfolio.html)

프로필·경력·학력·진행 프로젝트의 공통 데이터는 `src/data/professionalProfile.json`입니다. 사이트와 문서 생성기가 이 데이터를 함께 사용합니다. 문서를 변경하려면 데이터와 `scripts/documents/build.mjs`, `scripts/documents/document.css`를 수정한 다음 실행하세요.

```sh
npm run documents:build
npm run build
```

PDF 생성에는 로컬 Google Chrome이 필요합니다. 생성기는 페이지 넘침과 이미지 로딩을 확인한 후 텍스트 선택 및 링크 클릭이 가능한 PDF, HTML 원본, 표지 미리보기를 `public/documents/`에 저장합니다. 일반 배포 빌드는 저장된 문서를 복사하므로 Chrome이 필요하지 않습니다.

`public/documents/assets/`의 헬쑤·위스키다모아 이미지는 2026-12-11 공개 화면 캡처입니다. 헬쑤는 로그인 후 이용하는 서비스여서 현재 문서에는 기능 구성도를 사용합니다. 실제 앱 화면으로 표시하지 않습니다.

파트존 화면은 2026-12-12 공개 모바일 웹의 정비 서비스 목록과 정비소 검색을 캡처했습니다. 출처는 https://www.partzone.co.kr/reservation/service-list 및 https://www.partzone.co.kr/repair-shop 입니다. 현재 공개 화면은 재직 당시 버전과 다를 수 있으며, ERP 내부 화면과 로그인 후 결제 화면은 포함하지 않았습니다.

문서 하나만 생성하려면 `npm run documents:build -- resume` 또는 `npm run documents:build -- portfolio`를 사용합니다. PDF 뷰어가 파일을 잠근 경우 해당 PDF 창을 닫은 뒤 실행하세요.

EMS 구조도는 사용자 설명을 바탕으로 `scripts/documents/ems-diagram.mjs`에서 생성합니다. 서비스 서버 Agent, MQTT PUB/SUB, Collector·DB·CLI·HA·API 프로세스, EMS A/B 서버의 DB 이중화를 표현했습니다. Broker 배치·DB 이중화 제품·Active/Standby 역할은 확인되지 않아 지정하지 않았습니다. 구조도는 가독성을 위해 A4 가로 페이지로 제공합니다.

## 자료 기준

2026-12-11 기준으로 기존 소스, `docs/Backend_Developer__심봉교.pdf`, `docs/포토폴리오 전체.pdf`를 대조했습니다. 이엘온소프트 업무는 기존 경력 데이터, 대학원 재학은 사용자 확인을 반영했습니다. 헬쑤·위스키다모아는 해당 저장소의 기능·구조·배포 설정과 공개 서비스 주소를 확인했습니다.

- 측정 조건이 없는 기존 개선율·기여율은 새 문서에 기재하지 않았습니다.
- 이엘온소프트·파츠몰·아이페이지온은 정규직입니다. 2026-12-14 반영: 사용자 확인으로 직급·역할을 각각 대리·프로·팀원으로 반영하고, 아이쇼핑은 창업 프로젝트로 표기했습니다.
- WLF는 고도화 업무로 명시했습니다. 파츠몰은 이벤트 동시 접속자 1만 명 초과로 서버 과부하가 발생하는 상황에서 Redis 대기열을 작동시킨 경험을 반영했습니다. 이 수치는 부하 테스트로 입증한 처리 용량이나 개선 성과를 의미하지 않습니다.
- 학점은행제 컴퓨터공학 학사를 반영했습니다. 취득 연월은 확인되지 않아 기재하지 않았습니다.
- 수상은 사용자 확인에 따라 국민행복서비스발굴대회 대상(보건복지부 장관상), 범정부 공공데이터 활용 창업경진대회 왕중왕전 최우수상(국무총리상)으로 통일했습니다.
- 사용자 확인으로 아이페이지온 업무를 EMS 시스템 개발, 파츠몰 업무를 파트존 ERP 페이지·정비·결제 모듈 개발로 명시했습니다.
- 커플앱은 현행 프로젝트 목록과 새 문서에서 제외했습니다. 기존 PDF 및 과거 원본은 보존합니다.

기술: React · TypeScript · Vite · Tailwind CSS · styled-components · Redux Toolkit.

2026-12-12 시각 구성 개편: 재직 월에 비례한 경력 연표를 이력서 첫 장·포트폴리오·웹에 공통 적용했습니다. `career-timeline.mjs`는 회사명·재직 기간을, `process-diagram.mjs`는 구현 흐름을 SVG로 생성합니다. 금융 업무는 영역별 지도, EMS는 변경 전후와 서버 구조, 프로젝트는 화면·데이터 흐름 순서로 읽도록 구성했습니다.

성과의 근거 범위: WLF 조회·결과 관리, Redis FIFO·토큰 기반 진입 제어, EMS 대상별 초기화는 기존 이력 자료와 사용자 설명에 있는 구현 결과입니다. 수상명은 사용자 확인 기준입니다. 고객사 소스·운영 로그·상장 원본을 새로 검증한 것으로 표현하지 않으며, 성능 개선율이나 매출 기여 수치를 추정하지 않습니다.

2026-12-14 검토 반영: 정규직 경력 3개 회사와 아이쇼핑 창업 프로젝트를 데이터와 표시에서 분리했습니다. 아이쇼핑 수행 기간은 사용자 확인에 따라 2023.01~2023.11로 통일했습니다. 위스키다모아의 2026.02 시작 표기는 로컬 저장소의 최초 커밋(2026-02-12) 기준이며, 기획 시작일을 의미하지 않습니다. EMS의 주황 영역은 담당 개발 관련 영역이며 전체 구조의 단독 설계를 의미하지 않습니다. 확인되지 않은 교육 기간·CI/CD 세부 내용은 제거했습니다.

현재 다운로드 PDF는 `sim-bonggyo-resume-20261214.pdf`와 `sim-bonggyo-portfolio-20261214.pdf`입니다. `professionalProfile.json`의 documentVersion으로 버전을 관리하며, 기존 PDF 주소는 Vercel에서 현재 버전으로 연결됩니다. 이전 무버전 PDF는 보관본입니다.
