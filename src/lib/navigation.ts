export const navigation: { label: string; hash: string; secondary?: boolean }[] = [
  { label: 'Home', hash: '' },
  { label: 'About', hash: 'about' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Coding activity', hash: 'activity', secondary: true },
  { label: 'Achievements', hash: 'achievements' },
  { label: 'Certifications', hash: 'certifications', secondary: true },
  { label: 'Education', hash: 'education', secondary: true },
  { label: 'Contact', hash: 'contact' },
]

export function sectionUrl(hash: string) {
  return hash ? '/#' + hash : '/'
}
