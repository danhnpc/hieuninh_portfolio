export function local(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const concept01 = local('concept-01/');
export const archive01 = local('concept-01/work/');
export const detail01 = (slug: string) => `${archive01}${slug}/`;

export const concept02 = local('concept-02/');
export const archive02 = local('concept-02/work/');
export const detail02 = (slug: string) => `${archive02}${slug}/`;
