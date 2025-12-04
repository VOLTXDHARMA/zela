import './style.css'
import './bg'

const profile = {
  name: 'Nama Kamu',
  handle: '@username',
  bio: 'Perkenalan singkat — developer · designer · learner. Sedang mengerjakan proyek open-source dan konten edukasi.',
  avatar: 'https://placehold.co/200x200/png?text=Avatar',
  highlights: [
    'Open-source contributor',
    'Frontend & UX enthusiast',
    'Available for freelance'
  ],
  links: [
    { title: 'Instagram', url: 'https://instagram.com/yourusername' },
    { title: 'TikTok', url: 'https://www.tiktok.com/@yourusername' },
    { title: 'WhatsApp', url: 'https://wa.me/628123456789' },
    { title: 'Facebook', url: 'https://facebook.com/your.username' },
    { title: 'Gmail', url: 'mailto:yourname@gmail.com', secondary: true }
  ],
}

function svgIcon(name: string) {
  const icons: Record<string,string> = {
    github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.54-3.88-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18.91-.25 1.88-.38 2.85-.38.97 0 1.94.13 2.85.38 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.28 5.68.41.36.77 1.08.77 2.18 0 1.57-.01 2.83-.01 3.22 0 .3.21.66.79.55C20.71 21.39 24 17.08 24 12 24 5.65 18.35.5 12 .5z"/></svg>',
    link: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M3.9 12a4.6 4.6 0 016.51-4.2l1.06.36a1 1 0 11-.68 1.9l-1.06-.36A2.6 2.6 0 005.8 12a2.6 2.6 0 004.03 2.25l1.06-.67a1 1 0 111.16 1.62l-1.06.67A4.6 4.6 0 013.9 12zM8.1 12a4.6 4.6 0 016.51 4.2l-1.06.36a1 1 0 10.68 1.9l1.06-.36A2.6 2.6 0 0018.2 12a2.6 2.6 0 00-4.03-2.25l-1.06.67a1 1 0 11-1.16-1.62l1.06-.67A4.6 4.6 0 0115.1 12 4.6 4.6 0 018.1 12z"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    youtube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M23.5 6.2s-.2-1.7-.8-2.4c-.8-.9-1.7-.9-2.1-1C16.9 2 12 2 12 2h-.1s-4.9 0-8.6.8c-.4.1-1.3.1-2.1 1C.7 4.5.5 6.2.5 6.2S0 8 0 9.8v1.4C0 13.9.5 15.6.5 15.6s.2 1.7.8 2.4c.8.9 1.8.9 2.3 1 1.7.2 7.1.8 7.1.8s4.9 0 8.6-.8c.4-.1 1.3-.1 2.1-1 .6-.7.8-2.4.8-2.4s.5-1.8.5-3.6v-1.4c0-1.8-.5-3.6-.5-3.6zM9.8 14.6V8.9l5.4 2.85-5.4 2.85z"/></svg>',
    instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4.5 4.5 0 116 13 4.5 4.5 0 0112 8.5zm5.2-2.3a1.08 1.08 0 11-1.08-1.08A1.08 1.08 0 0117.2 6.2z"/></svg>',
    tiktok: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M16 3v9.5a3.5 3.5 0 11-3.5-3.5V5.2A6 6 0 0016 3zM9 14.5a4.5 4.5 0 104.5 4.5V15a6 6 0 11-4.5-.5z"/></svg>',
    whatsapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20.52 3.48A11.92 11.92 0 0012 .5C6  .5 1.5 4.99 1.5 11c0 2 .52 3.86 1.44 5.5L.5 23l6.74-2.92A11.8 11.8 0 0012 22.5c6 0 10.5-4.49 10.5-10.5 0-2.81-1.09-5.44-3.98-8.52zM12 20c-1.4 0-2.78-.36-3.98-1.04l-.28-.17-3.86 1.67 1.07-3.78-.18-.3A8.5 8.5 0 013.5 11 8.5 8.5 0 1112 20z"/></svg>',
    facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.4v-2.9H10.5V9.1c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .08 2 .08v2.2h-1.1c-1 0-1.3.6-1.3 1.2v1.5h2.2l-.35 2.9h-1.8v7A10 10 0 0022 12z"/></svg>'
  }
  return icons[name] || ''
}

function renderLink(btn: { title: string; url: string; secondary?: boolean }) {
  const cls = btn.secondary ? 'link-btn link-secondary' : 'link-btn'
  const key = btn.title.toLowerCase()
  let icon = ''
  if (key.includes('instagram')) icon = svgIcon('instagram')
  else if (key.includes('tiktok')) icon = svgIcon('tiktok')
  else if (key.includes('whatsapp') || key.includes('wa')) icon = svgIcon('whatsapp')
  else if (key.includes('facebook') || key.includes('fb')) icon = svgIcon('facebook')
  else if (key.includes('gmail') || key.includes('contact') || key.includes('email')) icon = svgIcon('mail')
  else if (key.includes('github') || key.includes('projects')) icon = svgIcon('github')
  else if (key.includes('youtube')) icon = svgIcon('youtube')
  else if (key.includes('website') || key.includes('blog')) icon = svgIcon('link')

  return `<a class="${cls}" href="${btn.url}" target="_blank" rel="noopener noreferrer">${icon}<span style="margin-left:10px">${btn.title}</span></a>`
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <main class="profile-card">
    <img class="avatar" src="${profile.avatar}" alt="avatar" />
    <h2 class="name">${profile.name}</h2>
    <div style="color:var(--muted);font-size:0.95rem;margin-bottom:6px">${profile.handle}</div>
    <p class="bio">${profile.bio}</p>

    <div style="margin:8px 0 14px 0; color:var(--muted); font-size:0.9rem;">
      ${profile.highlights.map(h=>`<span>• ${h}</span>`).join(' &nbsp; ')}
    </div>

    <section class="links" id="primary-links">
      ${profile.links.map(renderLink).join('\n')}
    </section>

    

    <footer style="margin-top:16px;color:var(--muted);font-size:0.8rem">© ${new Date().getFullYear()} ${profile.name}</footer>
  </main>
`

// no toggle — all links are visible directly