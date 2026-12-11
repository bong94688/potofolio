import { project1 } from './projecsDetailDatas/project1';
import { project2 } from './projecsDetailDatas/project2';
import { activeProjects } from './projecsDetailDatas/activeProjects';
import { ProjectDataT } from '../../types/type';

export const projectData: ProjectDataT[] = [
  ...activeProjects.map((project) => ({
    name: project.name,
    type: 'team',
    title: project.title,
    subject: project.subtext,
    tag: project.tag,
    giturl: project.giturl,
    depoloyurl: project.depoloyurl,
  })),
  {
    name: project1.name,
    type: 'team',
    title: project1.title,
    subject: '아이쇼핑은 시각장애인을 위한 맞춤형 오프라인 쇼핑 지원 서비스입니다.',
    imgurl: project1.imgurl,
    giturl: project1.giturl,
    tag: project1.tag,
  },
  {
    name: project2.name,
    type: 'team',
    title: project2.title,
    subject: '맛자취는 소상공인들의 비즈니스 운영 효율성을 높이기 위해 만들어진 서비스입니다.',
    imgurl: project2.imgurl,
    giturl: project2.giturl,
    tag: project2.tag,
  },
];
