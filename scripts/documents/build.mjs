import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { emsDiagram } from './ems-diagram.mjs';
import { careerTimeline } from './career-timeline.mjs';
import { processDiagram } from './process-diagram.mjs';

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
const flow = items => '<div class="process-visual">'+processDiagram(items.map(s=>s.replace(/<br>/g,' ')), '처리 흐름 개념도')+'</div>';
const result = i => '<div class="result-strip"><span>구현 결과 / 성과</span><strong>'+esc(profile.careers[i].result)+'</strong><p>'+esc(profile.careers[i].evidence)+'</p></div>';
for(const [i,c] of profile.careers.entries())await fs.writeFile(path.join(out,'assets/career-process-'+i+'.svg'),processDiagram(c.flow,c.company+' 주요 구현 흐름 개념도'));
const domain = d => `<article class="card white"><div class="label">${esc(d.code)}</div><h3>${esc(d.name)}</h3><p>${esc(d.summary)}</p>${list(d.items)}</article>`;
const image = async (file) => `data:image/webp;base64,${(await fs.readFile(path.join(root,'src/assets/images',file))).toString('base64')}`;
const architecture = await image('eyes(I)shopping/architecture.webp');
const service = await image('eyes(I)shopping/service2.webp');
const portrait = await image('jieun_img.webp');
const partzoneImage = async id => `data:image/png;base64,${(await fs.readFile(path.join(out,`assets/${id}.png`))).toString('base64')}`;
const partzoneService = await partzoneImage('partzone-service');
const partzoneRepair = await partzoneImage('partzone-repair');
const emsSvg = emsDiagram();
await fs.writeFile(path.join(out,'assets/ipageon-ems.svg'),emsSvg);
const emsImage = `data:image/svg+xml;base64,${Buffer.from(emsSvg).toString('base64')}`;
const activePages = await Promise.all(profile.activeProjects.map(async (project, index) => {
  const screenshot = `data:image/png;base64,${(await fs.readFile(path.join(out,`assets/${project.id}.png`))).toString('base64')}`;
  return `<div class="active-project"><div class="kicker">PERSONAL PROJECT / ACTIVE</div><h2>${esc(project.title)}</h2><p class="lead">${esc(project.subtitle)}<br><span style="font-size:9pt">${esc(project.period)}</span></p>
    <div class="grid" style="grid-template-columns:43mm 1fr;gap:7mm"><figure><img class="image" style="height:75mm;background:#f0f6f5" src="${screenshot}" alt="${esc(project.title)} 실제 서비스 화면"><figcaption class="caption">${project.id==='health'?'공개 로그인 화면 · 이용 시 로그인 필요':'공개 카탈로그 화면'}<br>2026.12.11 캡처</figcaption></figure><div><h3>서비스 개요</h3><p style="font-size:9.5pt">${esc(project.summary)}</p>${section('주요 기능',list(project.features))}${chips(project.tags)}</div></div>
    ${flow(project.flow)}<div class="section">${project.engineering.map((item,i)=>row(`0${i+1}`,esc(item.title),esc(item.text))).join('')}</div>
    <div class="callout" style="margin-bottom:0;padding:3mm 5mm"><p style="font-size:8.5pt"><strong>서비스</strong> <a href="${project.url}">${project.url} ↗</a><br><strong>GitHub</strong> <a href="${project.github}">${project.github} ↗</a></p></div></div>`;
}));
const timelineSvg = careerTimeline(profile);
await fs.writeFile(path.join(out,'assets/career-timeline.svg'),timelineSvg);
const resume = [
  `<div class="resume-overview"><div class="resume-heading"><img class="resume-portrait" src="${portrait}" alt="심봉교 프로필 사진"><div class="resume-name"><div class="kicker">JAVA / SPRING BACKEND DEVELOPER</div><h1>심봉교<span class="accent">.</span></h1></div><div class="resume-contact"><a href="mailto:${profile.email}"><b>이메일</b> ${profile.email}</a><a href="${profile.github}"><b>GitHub</b> github.com/bong94688</a><a href="${profile.blog}"><b>블로그</b> velog.io/@bong9468</a></div></div>
   <p class="summary">금융 시스템·WLF 고도화와 Redis 대기열 기반 진입 제어를 경험한 백엔드 개발자</p>
   ${section('경력',`<div class="career-timeline">${timelineSvg}</div>`)}
   ${section('핵심 기술',profile.skills.map(s=>`<div class="overview-line"><b>${esc(s.category)}</b><p>${esc(s.items)}</p></div>`).join(''))}
   ${section('학력',profile.education.map(e=>`<div class="overview-line"><b>${esc(e.school)}</b><p>${esc(e.major)} · <strong>${esc(e.status)}</strong></p></div>`).join(''))}
   ${section('자격',`<p class="compact-copy">${esc(profile.certification)}</p>`)}
   ${section('수상',profile.awards.map(a=>`<div class="overview-award"><b>${esc(a.title)}</b><p>${esc(a.result)} · ${esc(a.date)}</p></div>`).join(''))}
   ${section('진행 프로젝트',profile.activeProjects.map(p=>`<div class="resume-project-line"><b>${esc(p.title)}</b><span>${esc(p.tags.join(' · '))}</span><a href="${p.url}">${p.url}</a></div>`).join(''))}
   </div>`,
  `<div class="kicker">SELECTED EXPERIENCE / PROJECTS</div><h2>주요 업무와 프로젝트</h2>
   ${section('최근 경력 · 상세 업무',profile.careers.slice(0,2).map(job).join(''))}
   ${section('진행 중인 프로젝트',`<div class="grid">${profile.activeProjects.map(project=>`<div class="card"><h3>${esc(project.title)}</h3><p>${esc(project.summary)}</p>${chips(project.tags)}<a class="full-link" href="${project.url}">${project.url} ↗</a><br><a class="full-link" href="${project.github}">${project.github} ↗</a></div>`).join('')}</div>`)}
   ${section('교육',list(profile.training))}
   ${section('연락처',contact())}`
];
const portfolio = [
  `<div class="kicker">CAREER & SELECTED PROJECTS / 2026</div><h1 class="hero-title">회사별 경험으로 보는<br><span class="accent">백엔드 개발 역량.</span></h1><p class="lead">금융 업무 · 트래픽 제어 · 운영 도구 · AI 서비스<br>담당 업무와 구현 내용을 회사별로 정리했습니다.</p><div class="name">심봉교 <span style="font:10pt Consolas;color:#a7c0cc">SIM BONGGYO</span></div><p>Java · Spring Backend Developer</p><div class="rule"></div><div class="cover-path"><span>AI 서비스</span><b>→</b><span>EMS 운영</span><b>→</b><span>커머스</span><b>→</b><span>금융 시스템</span></div><div class="cover-index"><div><span>02</span>전체 경력 연표</div><div><span>03–04</span>이엘온소프트 · 금융 시스템 / WLF</div><div><span>05–06</span>파츠몰 · 파트존 / 대기열</div><div><span>07–08</span>아이페이지온 · EMS 시스템</div><div><span>09</span>아이쇼핑 · AI 쇼핑 지원</div><div><span>10–11</span>헬쑤 / 위스키다모아</div><div><span>12</span>경력 · 학력 · 개발 방식</div></div>${contact()}`,
  `<div class="kicker">CAREER TIMELINE / 2023 — PRESENT</div><h2>시간으로 보는 경력의 흐름</h2><p class="lead">AI 쇼핑 지원에서 EMS·커머스·금융 시스템으로<br>회사별 재직 기간과 핵심 업무를 한눈에 정리했습니다.</p><div class="career-timeline">${timelineSvg}</div><div class="section">${[...profile.careers].reverse().map((c,i)=>row(String(i+1).padStart(2,'0'),esc(c.company)+' · '+esc(c.outcome),esc(c.overview))).join('')}</div><p class="note">막대의 위치와 길이는 재직 월 기준입니다. 현재 경력은 ${esc(profile.updatedAt.slice(0,7))}까지 표시했습니다.</p>`,
  `<div class="kicker">CASE STUDY / ELONSOFT · FINANCIAL SYSTEMS</div><h2>이엘온소프트<br>금융 업무 시스템 개발·유지보수</h2><p class="lead">${esc(profile.careers[0].company)} · ${esc(profile.careers[0].period)}<br>${esc(profile.careers[0].role)}</p><div class="callout"><h3>담당 업무</h3><p>AML·FATCA/CRS·책무구조도의 화면과 처리 로직을 개발·개선하고, 고객사 요청과 운영 예외에 대응합니다. WLF 고도화는 다음 페이지에서 상세히 소개합니다.</p></div><div class="domain-map">${profile.domains.map(d=>'<article><span class="label">'+esc(d.code)+'</span><h3>'+esc(d.name)+'</h3><p>'+esc(d.summary)+'</p><strong>'+esc(d.focus)+'</strong></article>').join('')}</div><div class="section"><h3>화면에서 데이터까지 이어지는 업무</h3>${flow(['업무 요청','화면·처리 로직','데이터·예외 검증','운영 반영'])}</div>${chips(['Java','Spring','SQL','XML','업무 로직','권한 관리'])}`,
  `<div class="kicker">CASE STUDY / ELONSOFT · WLF</div><h2>이엘온소프트<br>WLF 수집·스크리닝 고도화</h2><p class="lead">${esc(profile.careers[0].company)} · ${esc(profile.careers[0].period)}<br>${esc(profile.careers[0].role)}</p>
   ${flow(profile.careers[0].flow)}<p class="note">담당 업무를 설명하기 위한 개념도</p>
   ${row('01','변하는 수집 소스에 대응','수집 대상 사이트를 추가하고 HTML 구조 변경에 따른 파서를 수정했습니다. 크롤러 수정 과정에서는 AI를 활용한 분석·수정·테스트를 반복했습니다.')}
   ${row('02','수집 이후의 데이터 품질 관리','정제와 중복 제거, 신규·수정·삭제 변경분 반영 로직을 개선해 리스트를 최신 상태로 관리하는 과정을 보완했습니다.')}
   ${row('03','업무에서 활용할 수 있는 매칭 결과','명칭 유사도 매칭 규칙을 보완하고, 스크리닝 조회 및 결과 관리 화면 기능을 추가했습니다.')}
   ${row('04','대용량 처리의 병목 개선','스크리닝 배치의 쿼리·인덱스를 최적화하고 예외 처리와 로깅을 보강했습니다. 처리 성능과 운영 추적 가능성을 함께 고려했습니다.')}
   ${result(0)}${chips(['Python','Java','Spring','SQL','Batch'])}`,
  `<div class="kicker">CASE STUDY / PARTSMALL · PARTZONE</div><h2>파츠몰<br>파트존 ERP·정비·결제 모듈 개발</h2><p class="lead">${esc(profile.careers[1].period)} · ${esc(profile.careers[1].role)}</p><div class="grid partzone-screens"><figure><img class="image" src="${partzoneService}" alt="파트존 공개 정비 서비스 목록"><figcaption class="caption">정비 서비스 목록 · 예시 차량 선택</figcaption></figure><figure><img class="image" src="${partzoneRepair}" alt="파트존 공개 정비소 검색"><figcaption class="caption">주변 정비소 검색 · 공개 조회 화면</figcaption></figure></div><p class="note">공개 모바일 웹 · 2026.12.12 캡처 · 현재 서비스 화면으로 재직 당시 버전과 다를 수 있습니다.<br>출처: <a href="https://www.partzone.co.kr/reservation/service-list">partzone.co.kr/reservation/service-list</a> · <a href="https://www.partzone.co.kr/repair-shop">partzone.co.kr/repair-shop</a></p><div class="grid three section"><div class="card"><h3>ERP 페이지</h3><p>파트존 ERP 업무 페이지 개발</p></div><div class="card"><h3>정비 모듈</h3><p>파트존 정비 관련 기능 개발</p></div><div class="card"><h3>결제 모듈</h3><p>파트존 결제 모듈 개발</p></div></div><p class="note">담당 업무: ERP 페이지·정비·결제 모듈 개발. 위 이미지는 서비스 맥락을 보여주는 공개 화면입니다. ERP 내부 화면과 로그인 후 결제 화면은 포함하지 않았습니다.</p>${chips(['Spring','JSP','React','ERP','정비','결제'])}`,
  `<div class="kicker">CASE STUDY / PARTSMALL · TRAFFIC</div><h2>파츠몰<br>파트존 이벤트 대기열 개발</h2><p class="lead">${esc(profile.careers[1].company)} · ${esc(profile.careers[1].period)}<br>${esc(profile.careers[1].role)}</p>

   ${flow(profile.careers[1].flow)}<p class="note">구현 흐름 개념도 · 1만 명은 과부하 발생 상황의 동시 접속자 수이며 처리 성능 측정값이 아닙니다.</p>
   ${row('01','문제 · 이벤트 동시 접속자 1만 명 초과','이벤트 중 동시 접속자가 1만 명을 넘어 서버 과부하가 발생하는 상황에 대응했습니다. Redis 대기열을 작동시켜 서비스로 진입하는 요청을 제어하도록 구성했습니다.')}
   ${row('02','구현 · 대기열과 토큰 수명주기','Redis 기반 FIFO 대기열을 설계하고 UUID 기반 Wait Token 검증과 수명주기 관리를 구현했습니다. 순서 제어와 우회 진입 방지를 함께 다뤘습니다.')}
   ${row('03','운영 개선 · 애플리케이션과 인프라 조정','폴링 주기와 진입 간격을 조정했습니다. somaxconn을 128에서 1024로 변경하고 Docker sysctls 설정을 적용해 연결 대기열 관련 이슈에 대응했습니다.')}
   ${result(1)}<div class="grid section"><div class="card"><h3>파트존 기능 개발</h3><p>부품 검색, 장바구니, B2B 견적·패키지 구성 페이지 개발과 리뉴얼 대응. Spring·JSP·React를 활용했습니다.</p></div><div class="card"><h3>적용 범위</h3><p>대기 순서·토큰 검증은 애플리케이션에서, 연결 대기열 설정은 인프라에서 다뤘습니다. 진입 제어와 연결 수용 설정을 구분해 대응했습니다.</p></div></div>` ,
  `<div class="kicker">CASE STUDY / IPAGEON · OPERATIONS</div><h2>아이페이지온<br>EMS 시스템 개발</h2><p class="lead">${esc(profile.careers[2].company)} · ${esc(profile.careers[2].period)}<br>${esc(profile.careers[2].role)}</p><div class="callout"><h3>담당 업무</h3><p>MSA 기반 EMS 시스템에서 대상별 운영 제어, CLI, 관리자 화면과 데이터 모델을 개발했습니다. 각 서비스 서버의 Agent가 MQTT PUB/SUB로 EMS와 통신하며, 블럭은 독립 프로세스로 동작합니다.</p></div><div class="grid"><div class="card"><div class="label">BEFORE</div><h3>전체 초기화 중심</h3><p>일부 대상만 다시 기동하려는 경우에도 전체 초기화 기능을 사용하는 구조.</p></div><div class="card"><div class="label">AFTER</div><h3>필요한 대상별 초기화</h3><p>클러스터·컴포넌트·호스트를 선택해 초기화하도록 운영 기능 세분화.</p></div></div>${row('01','KT 메시지 게이트웨이 · 운영 범위 세분화','초기화 기능을 클러스터·컴포넌트·호스트 단위로 나누고, 운영자가 필요한 대상을 선택할 수 있도록 구현했습니다.')}${row('02','Redis 캐싱 · 관리자 화면','반복 조회하는 계층형 Tree 데이터를 Redis에 캐싱했습니다. Thymeleaf 관리자 화면에서 DB 데이터와 운영 대상 정보를 확인하도록 구성했습니다.')}${row('03','CMCPTX · CLI와 관계형 모델','MSA 환경에서 CLI 블록을 개발했습니다. Tree 데이터를 Parent–Child 관계로 정규화해 중복 데이터를 줄이고 관계를 명시적으로 관리했습니다.')}${flow(profile.careers[2].flow)}<p class="note">Collector · DB · CLI · HA · API 블럭과 서버 이중화 구조는 다음 페이지에서 확인할 수 있습니다.</p>${chips(['Java','Spring','Redis','MSA','MQTT','PUB/SUB'])}`,
  `<div class="ems-architecture"><div class="architecture-title"><h2>아이페이지온 · MSA 기반 EMS 서버 구조</h2><span>MQTT PUB/SUB · 독립 프로세스 · HA · DB 이중화</span></div><img class="architecture-diagram" src="${emsImage}" alt="서비스 서버 Agent와 MQTT PUB SUB로 통신하는 EMS A B 서버, Collector DB CLI HA API 블럭 및 DB 이중화 개념도"></div>`,
  `<div class="kicker">CASE STUDY / EYE(I)SHOPPING</div><h2>아이쇼핑 · Eye(I)Shopping</h2><p class="lead">아이쇼핑 · 2023.01 — 2023.11 · 정규직<br>시각장애인 쇼핑 지원 · 프로젝트 2023.05 — 2023.11 · Backend / AI</p>
   <div class="grid"><figure><img class="image" style="height:53mm" src="${architecture}" alt="아이쇼핑 시스템 아키텍처"><figcaption class="caption">기존 프로젝트의 시스템 아키텍처</figcaption></figure><figure><img class="image" style="height:53mm" src="${service}" alt="상품 인식 서비스 화면"><figcaption class="caption">상품 인식 및 안내 화면</figcaption></figure></div>
   ${row('01','접근성을 고려한 인증·설정 관리','Spring Security와 Device ID를 연계한 인증을 구현했습니다. 사용자 설정을 2진수·10진수로 변환해 저장하고, 기기와 설정 정보를 연결했습니다.')}
   ${row('02','인식 데이터를 이해할 수 있는 안내로','상품·매대 인식 결과와 사용자 설정을 GPT 기반 안내 문장으로 연결했습니다. 문장 연결과 어미 처리를 개선하고 상품 위치를 바탕으로 방향을 안내했습니다.')}
   <p class="note">React · Spring · Flask를 NCP 환경에 연결하고 QA 개선 사항을 반영했습니다.</p>
   ${flow(profile.careers[3].flow)}${awards()}<p class="note"><a href="https://github.com/eye-I-shopping/eye-I-Shopping">github.com/eye-I-shopping/eye-I-Shopping ↗</a></p>` ,
  ...activePages,
  `<div class="kicker">BACKGROUND & CONTACT</div><h2>경력과 학습의 기반</h2>
   ${section('Career',profile.careers.map(c=>`<div class="job"><div class="job-head"><h3>${esc(c.company)}</h3><time>${esc(c.period)}</time></div><p class="role">${esc(c.role)}</p></div>`).join(''))}
   ${section('Education',education())}
   ${section('Certification & Training',`<p style="font-size:9pt"><strong>${esc(profile.certification)}</strong></p>`)}
   ${section('개발 방식',`<p style="font-size:9pt">규칙 문서를 바탕으로 AI를 분석·구현·검토에 활용합니다. 변경 코드와 업무 규칙, 예외 조건을 직접 확인하고 테스트 결과·남은 이슈를 기록합니다.</p>`)}
   ${section('Contact',contact())}`
];

const wrap=(pages,type)=>`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>심봉교 ${type==='resume'?'이력서':'포트폴리오'}</title><style>${css}</style></head><body>${pages.map((body,i)=>`<section class="page ${type} ${type==='portfolio'&&i===0?'cover':''} ${body.includes('class="ems-architecture"')?'architecture-page':''}"><header class="top"><span>SIM BONGGYO / ${type.toUpperCase()}</span><span>${profile.updatedAt}</span></header><div class="body">${body}</div><footer class="footer"><span>BACKEND · FULL-STACK ENGINEERING</span><span>${String(i+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}</span></footer></section>`).join('')}</body></html>`;
const documentTypes = process.argv.slice(2);
if(documentTypes.some(type=>!['resume','portfolio'].includes(type)))throw new Error('Use resume or portfolio to generate one document.');
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
  for (const [type,pages] of [['resume',resume],['portfolio',portfolio]].filter(([type])=>!documentTypes.length||documentTypes.includes(type))) {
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
