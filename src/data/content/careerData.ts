import profile from '../professionalProfile.json';

// 문서와 웹사이트가 동일한 경력 정보를 사용합니다.
export const careerData = [...profile.careers].reverse().map((career) => ({
  data: career.period,
  title: career.company,
  role: `@ ${career.role}`,
  infos: career.items,
  stacks: career.stacks,
}));
