import { ProjectDetailDataT } from '../../../types/type';
import { project1 } from './project1';
import { project2 } from './project2';
import { activeProjects } from './activeProjects';

export const projectDetailData: ProjectDetailDataT[] = [
  ...activeProjects,
  project2,
  project1,
];
