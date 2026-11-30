/** Photos live in /public/img as name-800.webp and name-1600.webp */
export const img = (name: string, w: 800 | 1600 = 1600) => `/img/${name}-${w}.webp`

export const srcSet = (name: string) => `${img(name, 800)} 800w, ${img(name, 1600)} 1600w`
