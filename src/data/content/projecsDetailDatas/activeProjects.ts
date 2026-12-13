import profile from '../../professionalProfile.json';
import { ProjectDetailDataT } from '../../../types/type';

export const activeProjects: ProjectDetailDataT[] = profile.activeProjects.map((project) => ({
  name: project.id,
  pointcolor: project.id === 'health' ? 'before:bg-[#087f5b]' : 'before:bg-[#9a6338]',
  title: project.title,
  subtext: project.summary,
  data: project.period,
  team: '개발·개선 진행 중',
  tag: project.tags,
  giturl: project.github,
  depoloyurl: project.url,
  detailimginfo: [{imgurl: import.meta.env.BASE_URL + 'documents/assets/' + (project.id === 'health' ? 'health-features.svg' : 'whisky.png'), subject: project.id === 'health' ? '구현 기능 구성도 · 실제 앱 화면 아님' : '공개 카탈로그 화면'}],
  featinfo: project.features,
  tools: project.engineering.map((item) => ({ title: item.title, detail: item.text })),
  parts: project.engineering.map((item) => ({ title: item.title, detailList: [item.text] })),
}));
