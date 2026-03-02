import { metadata, viewport } from 'next-sanity/studio'

export { metadata, viewport }

// This layout covers the site navbar so the studio has a clean full-screen interface
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#101112' }}>
      {children}
    </div>
  )
}
