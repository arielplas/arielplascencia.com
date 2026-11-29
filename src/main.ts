// One Archivo file covers every weight (variable wght axis); only its latin subset downloads.
import '@fontsource-variable/archivo/wght.css'
import './index.css'
import { enhance } from './enhance'

// Production serves the page prerendered by scripts/prerender.ts and ships no React: this file
// only adds the motion and analytics in enhance.ts. The dev server has no prerendered HTML, so
// it renders the page here first; Vite drops this branch, and React with it, from the build.
if (import.meta.env.DEV) {
  void import('./dev').then(({ mount }) => {
    mount()
    enhance()
  })
} else {
  enhance()
}
