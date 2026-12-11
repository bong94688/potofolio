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
  featinfo: project.features,
  tools: project.engineering.map((item) => ({ title: item.title, detail: item.text })),
  parts: project.engineering.map((item) => ({ title: item.title, detailList: [item.text] })),
}));
