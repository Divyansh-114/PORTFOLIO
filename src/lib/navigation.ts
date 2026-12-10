export const navigation = [
  { label: 'Home', hash: '' },
  { label: 'About', hash: 'about' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Achievements', hash: 'achievements' },
  { label: 'Contact', hash: 'contact' },
]

export function sectionUrl(hash: string) {
  return hash ? '/#' + hash : '/'
}
