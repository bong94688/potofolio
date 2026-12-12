import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url));
const profile = JSON.parse(await fs.readFile(path.join(root, 'src/data/professionalProfile.json'), 'utf8'));
const css = await fs.readFile(new URL('./document.css', import.meta.url), 'utf8');
const out = path.join(root, 'public/documents');
await fs.mkdir(out, { recursive: true });
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list = (items) => `<ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const chips = (items) => `<div class="chips">${items.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`;
const section = (title,body) => `<div class="section"><h3 class="section-title">${title}</h3>${body}</div>`;
const contact = () => `<div class="contacts"><a href="mailto:${profile.email}">${profile.email}</a><a href="${profile.github}">github.com/bong94688</a><a href="${profile.blog}">velog.io/@bong9468</a></div>`;
const job = (j) => `<article class="job"><div class="job-head"><h3>${esc(j.company)}</h3><time>${esc(j.period)}</time></div><p class="role">${esc(j.role)}</p>${list(j.items)}</article>`;
const skills = () => profile.skills.map(s=>`<div class="skill"><b>${esc(s.category)}</b><span>${esc(s.items)}</span></div>`).join('');
const education = () => profile.education.map(e=>`<div class="education"><b>${esc(e.school)}</b><p>${esc(e.major)} · <strong>${esc(e.status)}</strong></p></div>`).join('');
const awards = () => profile.awards.map(a=>`<div class="award"><b>${esc(a.title)}</b><span>${esc(a.date)} · ${esc(a.result)}</span></div>`).join('');
const row = (n,title,text) => `<div class="number-row"><div class="number">${n}</div><div><h3>${title}</h3><p>${text}</p></div></div>`;
const flow = (items) => `<div class="flow">${items.map((s,i)=>`${i?'<span class="arrow">→</span>':''}<div class="step"><b>0${i+1}</b>${s}</div>`).join('')}</div>`;
const domain = d => `<article class="card white"><div class="label">${esc(d.code)}</div><h3>${esc(d.name)}</h3><p>${esc(d.summary)}</p>${list(d.items)}</article>`;
const image = async (file) => `data:image/webp;base64,${(await fs.readFile(path.join(root,'src/assets/images',file))).toString('base64')}`;
const architecture = await image('eyes(I)shopping/architecture.webp');
const service = await image('eyes(I)shopping/service2.webp');
const portrait = await image('jieun_img.webp');
const activePages = await Promise.all(profile.activeProjects.map(async (project, index) => {
  const screenshot = `data:image/png;base64,${(await fs.readFile(path.join(out,`assets/${project.id}.png`))).toString('base64')}`;
  return `<div class="active-project"><div class="kicker">0${5+index} / ACTIVE PROJECT</div><h2>${esc(project.title)}</h2><p class="lead">${esc(project.subtitle)}<br><span style="font-size:9pt">${esc(project.period)}</span></p>
    <div class="grid" style="grid-template-columns:43mm 1fr;gap:7mm"><figure><img class="image" style="height:90mm;background:#f0f6f5" src="${screenshot}" alt="${esc(project.title)} 실제 서비스 화면"><figcaption class="caption">${project.id==='health'?'공개 로그인 화면 · 이용 시 로그인 필요':'공개 카탈로그 화면'}<br>2026.12.11 캡처</figcaption></figure><div><h3>서비스 개요</h3><p style="font-size:9.5pt">${esc(project.summary)}</p>${section('주요 기능',list(project.features))}${chips(project.tags)}</div></div>
    <div class="section">${project.engineering.map((item,i)=>row(`0${i+1}`,esc(item.title),esc(item.text))).join('')}</div>
    <div class="callout" style="margin-bottom:0;padding:3mm 5mm"><p style="font-size:8.5pt"><strong>서비스</strong> <a href="${project.url}">${project.url} ↗</a><br><strong>GitHub</strong> <a href="${project.github}">${project.github} ↗</a></p></div></div>`;
}));
const resumeCareerItems = [
 ['AML·FATCA/CRS·책무구조도 개발, WLF 수집·매칭·배치 고도화'],
 ['이벤트 1만 명 초과 과부하 시 Redis 대기열 진입 제어, ERP·커머스 개발'],
 ['KT 게이트웨이 운영 기능·Redis 캐싱, CMCPTX CLI 개발·RDB 정규화'],
 ['시각장애인 쇼핑 지원 서비스의 인증·설정·인식 API 및 GPT 안내 연계'],
];
const overviewJob = (j,i) => `<article class="overview-job"><div class="job-head"><div><h3>${esc(j.company)}</h3><span class="overview-role">${esc(j.role.replace('Startup Team · Co-Founder / Backend Lead','공동창업 · Backend Lead'))}</span></div><time>${esc(j.period)}</time></div><p>${esc(resumeCareerItems[i][0])}</p></article>`;
const resume = [
  `<div class="resume-overview"><div class="resume-heading"><img class="resume-portrait" src="${portrait}" alt="심봉교 프로필 사진"><div class="resume-name"><div class="kicker">JAVA / SPRING BACKEND DEVELOPER</div><h1>심봉교<span class="accent">.</span></h1></div><div class="resume-contact"><a href="mailto:${profile.email}"><b>이메일</b> ${profile.email}</a><a href="${profile.github}"><b>GitHub</b> github.com/bong94688</a><a href="${profile.blog}"><b>블로그</b> velog.io/@bong9468</a></div></div>
   <p class="summary">금융 시스템·WLF 고도화와 Redis 대기열 기반 진입 제어를 경험한 백엔드 개발자</p>
   ${section('경력',profile.careers.map(overviewJob).join(''))}
   ${section('핵심 기술',profile.skills.slice(0,3).map(s=>`<div class="overview-line"><b>${esc(s.category)}</b><p>${esc(s.items)}</p></div>`).join(''))}
   ${section('학력',profile.education.map(e=>`<div class="overview-line"><b>${esc(e.school)}</b><p>${esc(e.major)} · <strong>${esc(e.status)}</strong></p></div>`).join(''))}
   ${section('자격',`<p class="compact-copy">${esc(profile.certification)}</p>`)}
   ${section('수상',profile.awards.map(a=>`<div class="overview-award"><b>${esc(a.title)}</b><p>${esc(a.result)} · ${esc(a.date)}</p></div>`).join(''))}
   </div>`,
  `<div class="kicker">SELECTED EXPERIENCE / PROJECTS</div><h2>주요 업무와 프로젝트</h2>
   ${section('최근 경력 · 상세 업무',profile.careers.slice(0,2).map(job).join(''))}
   ${section('진행 중인 프로젝트',`<div class="grid">${profile.activeProjects.map(project=>`<div class="card"><h3>${esc(project.title)}</h3><p>${esc(project.summary)}</p>${chips(project.tags)}<a class="full-link" href="${project.url}">${project.url} ↗</a><br><a class="full-link" href="${project.github}">${project.github} ↗</a></div>`).join('')}</div>`)}
   ${section('교육',list(profile.training))}
   ${section('연락처',contact())}`
];
const portfolio = [
  `<div class="kicker">SELECTED BACKEND WORK / 2026</div><h1 class="hero-title">금융 업무 로직부터<br><span class="accent">트래픽 진입 제어까지.</span></h1><p class="lead">Java · Spring Backend Developer<br>금융 컴플라이언스 · Redis · 운영 도구 개발</p><div class="name">심봉교 <span style="font:10pt Consolas;color:#a7c0cc">SIM BONGGYO</span></div><div class="study">Redis 대기열 기반 이벤트 진입 제어<br>WLF 수집·스크리닝 고도화</div><div class="rule"></div><div class="cover-index"><div><span>02</span>Redis 대기열 · 트래픽 대응</div><div><span>03</span>WLF 고도화</div><div><span>04</span>금융 업무 · 운영 도구</div><div><span>05</span>Eye(I)Shopping · 수상</div><div><span>06–07</span>헬쑤 · 위스키다모아</div><div><span>08</span>경력 · 학력 · 개발 방식</div></div>${contact()}`,
  `<div class="kicker">01 / TRAFFIC & COMMERCE</div><h2>이벤트 과부하에 대응한<br>Redis 대기열 진입 제어.</h2><p class="lead">(주)파츠몰 · 전산팀 · 2025.02 — 2026.03<br>파트존 대기열 및 ERP·B2B/B2C 기능 개발</p>
   ${flow(['사용자 진입','UUID 토큰 검증','Redis FIFO 대기','진입 제어','서비스 이용'])}<p class="note">구현 흐름 개념도 · 1만 명은 과부하 발생 상황의 동시 접속자 수이며 처리 성능 측정값이 아닙니다.</p>
   ${row('01','문제 · 이벤트 동시 접속자 1만 명 초과','이벤트 중 동시 접속자가 1만 명을 넘어 서버 과부하가 발생하는 상황에 대응했습니다. Redis 대기열을 작동시켜 서비스로 진입하는 요청을 제어하도록 구성했습니다.')}
   ${row('02','구현 · 대기열과 토큰 수명주기','Redis 기반 FIFO 대기열을 설계하고 UUID 기반 Wait Token 검증과 수명주기 관리를 구현했습니다. 순서 제어와 우회 진입 방지를 함께 다뤘습니다.')}
   ${row('03','운영 개선 · 애플리케이션과 인프라 조정','폴링 주기와 진입 간격을 조정했습니다. somaxconn을 128에서 1024로 변경하고 Docker sysctls 설정을 적용해 연결 대기열 관련 이슈에 대응했습니다.')}
   <div class="grid section"><div class="card"><h3>커머스 기능 개발</h3><p>부품 검색, 장바구니, B2B 견적·패키지 구성 페이지 개발과 리뉴얼 대응. Spring·JSP·React를 활용했습니다.</p></div><div class="card"><h3>적용 범위</h3><p>대기 순서·토큰 검증은 애플리케이션에서, 연결 대기열 설정은 인프라에서 다뤘습니다. 진입 제어와 연결 수용 설정을 구분해 대응했습니다.</p></div></div>` ,
  `<div class="kicker">02 / WATCH LIST FILTERING</div><h2>수집부터 스크리닝까지,<br>WLF 시스템을 고도화합니다.</h2><p class="lead">WLF 고도화 · 제재·PEP 리스트 수집과 스크리닝 개선</p>
   ${flow(['제재·PEP<br>리스트 수집','정제·중복 제거','변경분 반영','유사도 매칭','조회·결과 관리'])}<p class="note">담당 업무를 설명하기 위한 개념도</p>
   ${row('01','변하는 수집 소스에 대응','수집 대상 사이트를 추가하고 HTML 구조 변경에 따른 파서를 수정했습니다. 크롤러 수정 과정에서는 AI를 활용한 분석·수정·테스트를 반복했습니다.')}
   ${row('02','수집 이후의 데이터 품질 관리','정제와 중복 제거, 신규·수정·삭제 변경분 반영 로직을 개선해 리스트를 최신 상태로 관리하는 과정을 보완했습니다.')}
   ${row('03','업무에서 활용할 수 있는 매칭 결과','명칭 유사도 매칭 규칙을 보완하고, 스크리닝 조회 및 결과 관리 화면 기능을 추가했습니다.')}
   ${row('04','대용량 처리의 병목 개선','스크리닝 배치의 쿼리·인덱스를 최적화하고 예외 처리와 로깅을 보강했습니다. 처리 성능과 운영 추적 가능성을 함께 고려했습니다.')}
   <div class="callout"><p><strong>수집 최신성 → 데이터 정합성 → 결과 관리</strong><br>각 단계의 변경이 다음 단계에 미치는 영향을 함께 살피며 유지보수합니다.</p></div>${chips(['Python','Java','Spring','SQL','Batch'])}`,
  `<div class="kicker">03 / DOMAIN & OPERATIONS</div><h2>업무 규칙과 운영 단위를<br>기능·데이터 구조에 반영합니다.</h2><p class="lead">이엘온소프트 · 금융기술지원팀 · 2026.03 — 현재</p><div class="grid three">${[profile.domains[0],profile.domains[1],profile.domains[3]].map(d=>`<article class="card"><div class="label">${esc(d.code)}</div><h3>${esc(d.name)}</h3><p>${esc(d.summary)}</p></article>`).join('')}</div>${section("운영 도구 · 아이페이지온 / 2023.11 — 2024.12",row("01","전체 초기화 → 대상별 초기화","KT 메시지 게이트웨이의 초기화 대상을 클러스터·컴포넌트·호스트 단위로 세분화했습니다. 운영자가 필요한 범위를 선택하도록 기능을 구성했습니다.")+row("02","계층형 데이터 조회와 관리 화면","반복 조회하는 Tree 데이터를 Redis에 캐싱하고, Thymeleaf 관리자 화면에서 운영 대상 정보를 확인하도록 구현했습니다.")+row("03","CLI 블록과 관계형 데이터 모델","CMCPTX의 CLI 블록을 개발하고 Tree 데이터를 Parent–Child 관계로 정규화해 중복 데이터와 관계를 관리했습니다."))}${chips(["Java","Spring","SQL","Redis","Thymeleaf","RDB 모델링"])}`,
  `<div class="kicker">04 / AI SERVICE</div><h2>Eye(I)Shopping</h2><p class="lead">시각장애인을 위한 오프라인 쇼핑 지원 서비스<br>2023.05 — 2023.11 · Backend / AI · 5인 팀</p>
   <div class="grid"><figure><img class="image" style="height:65mm" src="${architecture}" alt="아이쇼핑 시스템 아키텍처"><figcaption class="caption">기존 프로젝트의 시스템 아키텍처</figcaption></figure><figure><img class="image" style="height:65mm" src="${service}" alt="상품 인식 서비스 화면"><figcaption class="caption">상품 인식 및 안내 화면</figcaption></figure></div>
   ${row('01','접근성을 고려한 인증·설정 관리','Spring Security와 Device ID를 연계한 인증을 구현했습니다. 사용자 설정을 2진수·10진수로 변환해 저장하고, 기기와 설정 정보를 연결했습니다.')}
   ${row('02','인식 데이터를 이해할 수 있는 안내로','상품·매대 인식 결과와 사용자 설정을 GPT 기반 안내 문장으로 연결했습니다. 문장 연결과 어미 처리를 개선하고 상품 위치를 바탕으로 방향을 안내했습니다.')}
   ${row('03','서비스 통합과 품질 개선','React·Spring·Flask를 NCP 환경에 연결하고, QA 과정에서 기능·화면 개선 사항을 정리하며 프론트엔드 개발자와 협업했습니다.')}
   ${awards()}<p class="note"><a href="https://github.com/eye-I-shopping/eye-I-Shopping">github.com/eye-I-shopping/eye-I-Shopping ↗</a></p>` ,
  ...activePages,
  `<div class="kicker">07 / BACKGROUND & CONTACT</div><h2>경력과 학습의 기반</h2>
   ${section('Career',profile.careers.map(c=>`<div class="job"><div class="job-head"><h3>${esc(c.company)}</h3><time>${esc(c.period)}</time></div><p class="role">${esc(c.role)}</p></div>`).join(''))}
   ${section('Education',education())}
   ${section('Certification & Training',`<p style="font-size:9pt"><strong>${esc(profile.certification)}</strong></p>`)}
   ${section('개발 방식',`<p style="font-size:9pt">규칙 문서를 바탕으로 AI를 분석·구현·검토에 활용합니다. 변경 코드와 업무 규칙, 예외 조건을 직접 확인하고 테스트 결과·남은 이슈를 기록합니다.</p>`)}
   ${section('Contact',contact())}`
];

const wrap=(pages,type)=>`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>심봉교 ${type==='resume'?'이력서':'포트폴리오'}</title><style>${css}</style></head><body>${pages.map((body,i)=>`<section class="page ${type} ${type==='portfolio'&&i===0?'cover':''}"><header class="top"><span>SIM BONGGYO / ${type.toUpperCase()}</span><span>${profile.updatedAt}</span></header><div class="body">${body}</div><footer class="footer"><span>BACKEND · FULL-STACK ENGINEERING</span><span>${String(i+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}</span></footer></section>`).join('')}</body></html>`;
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
  for (const [type,pages] of [['resume',resume],['portfolio',portfolio]]) {
    const file=path.join(out,`sim-bonggyo-${type}.html`);
    await fs.writeFile(file,wrap(pages,type));
    const page=await browser.newPage({viewport:{width:1000,height:1200},deviceScaleFactor:1});
    await page.goto(pathToFileURL(file).href);
    await page.evaluate(()=>document.fonts.ready);
    const issues=await page.evaluate(()=>Array.from(document.querySelectorAll('.page')).flatMap((p,i)=>{
      const body=p.querySelector('.body').getBoundingClientRect(), footer=p.querySelector('.footer').getBoundingClientRect();
      const badImages=Array.from(p.querySelectorAll('img')).filter(im=>!im.complete||!im.naturalWidth).length;
      return body.bottom>footer.top-10||p.scrollWidth>p.clientWidth||badImages?[{page:i+1,bodyBottom:body.bottom,footerTop:footer.top,badImages}]:[];
    }));
    if(issues.length)throw new Error(`${type} layout failed: ${JSON.stringify(issues)}`);
    await page.pdf({path:path.join(out,`sim-bonggyo-${type}.pdf`),format:'A4',printBackground:true,preferCSSPageSize:true,tagged:true});
    await page.locator('.page').first().screenshot({path:path.join(out,`sim-bonggyo-${type}-preview.png`)});
    console.log(`${type}: ${pages.length} pages; layout and images verified`);
    await page.close();
  }
} finally {await browser.close();}
