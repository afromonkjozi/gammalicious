import type { Metadata, Viewport } from 'next'
import './globals.css'
export const metadata: Metadata = {title:'Gammalicious — Animation Style Guide',description:'An illustrated field guide to animation styles and techniques used in entertainment, by Afromonk Jozi.',authors:[{name:'Afromonk Jozi'}]}
export const viewport: Viewport = {themeColor:'#16697a',colorScheme:'light'}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body className="antialiased">{children}</body></html>}
