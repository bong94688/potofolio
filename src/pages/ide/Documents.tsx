import profile from '../../data/professionalProfile.json';

const documents = [
  { id: 'resume', title: '이력서', pages: '2쪽', description: '정규직 3개 회사의 경력과 주요 성과, 학력·수상을 정리했습니다. 아이쇼핑은 창업 프로젝트로 구분했습니다.' },
  { id: 'portfolio', title: '포트폴리오', pages: '13쪽', description: '이엘온소프트·파츠몰·아이페이지온·아이쇼핑의 담당 업무와 헬쑤·위스키다모아 프로젝트를 소개합니다.' },
];
const documentUrl = (name: string) => `${import.meta.env.BASE_URL}documents/sim-bonggyo-${name.replace('.pdf', `-${profile.documentVersion}.pdf`)}`;

export function DownloadLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {documents.map((doc) => (
        <a key={doc.id} href={documentUrl(`${doc.id}.pdf`)} download={`심봉교_${doc.title}.pdf`}
          className="inline-flex items-center gap-2 rounded-lg border border-accent2/40 bg-accent2/10 px-4 py-3 text-sm text-ide-text hover:bg-accent2/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent2 transition-colors">
          <span aria-hidden="true" className="text-accent2">↓</span> {doc.title} 다운로드 <span className="text-xs text-ide-dim">PDF · {doc.pages}</span>
        </a>
      ))}
    </div>
  );
}

export default function Documents() {
  return (
    <div className="px-6 py-9 md:px-10 max-w-4xl mx-auto">
      <p className="text-xs text-accent2 tracking-widest">DOCUMENTS / {profile.updatedAt}</p>
      <h2 className="mt-3 text-3xl font-bold text-ide-text">경력과 프로젝트를 한눈에.</h2>
      <p className="mt-4 text-sm leading-7 text-ide-dim">금융 시스템 개발 경험과 주요 프로젝트를 담은 이력서·포트폴리오입니다.</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {documents.map((doc) => (
          <article key={doc.id} className="rounded-xl border border-ide-line bg-ide-bar/50 overflow-hidden flex flex-col">
            <a href={documentUrl(`${doc.id}.pdf`)} target="_blank" rel="noreferrer" aria-label={`${doc.title} PDF 새 탭에서 미리보기`} className="block bg-ide-side p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent2">
              <img src={documentUrl(`${doc.id}-preview.png`)} alt={`심봉교 ${doc.title} 표지`} className="w-full h-56 object-contain" loading="lazy" />
            </a>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex justify-between items-center"><h3 className="text-lg font-bold text-ide-text">{doc.title}</h3><span className="text-xs text-accent2">PDF · {doc.pages}</span></div>
              <p className="mt-3 text-xs leading-6 text-ide-dim flex-1">{doc.description}</p>
              <a href={documentUrl(`${doc.id}.pdf`)} download={`심봉교_${doc.title}.pdf`} className="mt-5 rounded-md bg-grad px-4 py-3 text-sm text-white text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent2">{doc.title} 다운로드 ↓</a>
              <a href={documentUrl(`${doc.id}.pdf`)} target="_blank" rel="noreferrer" className="mt-3 text-xs text-ide-dim hover:text-accent2 text-center">새 탭에서 미리보기 ↗</a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-lg border border-ide-line p-4 text-sm leading-7 text-ide-dim"><span className="text-ide-text">건국대학교 공학대학원 인공지능융합학과</span> · 재학 중</div>
    </div>
  );
}
