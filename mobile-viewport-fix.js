(() => {
  const applyMobileViewport = () => {
    const viewport = window.visualViewport
    const viewportWidth = viewport?.width || window.innerWidth
    const viewportHeight = viewport?.height || window.innerHeight
    const screenWidth = window.screen?.width || 0
    const isPortrait = viewportHeight > viewportWidth
    const isTouchDevice = navigator.maxTouchPoints > 0 || 'ontouchstart' in window
    const hasDesktopSizedViewport = viewportWidth > 560

    const root = document.getElementById('root')
    if (!root) return

    if (isTouchDevice && isPortrait && hasDesktopSizedViewport) {
      const mobileWidth = screenWidth > 0 && screenWidth < 560 ? screenWidth : 427
      const scale = viewportWidth / mobileWidth
      const logicalHeight = viewportHeight / scale

      document.documentElement.classList.add('force-mobile-viewport')
      document.documentElement.style.setProperty('--mobile-layout-width', `${mobileWidth}px`)
      document.documentElement.style.setProperty('--mobile-layout-height', `${logicalHeight}px`)
      document.documentElement.style.setProperty('--mobile-layout-scale', String(scale))
    } else {
      document.documentElement.classList.remove('force-mobile-viewport')
      document.documentElement.style.removeProperty('--mobile-layout-width')
      document.documentElement.style.removeProperty('--mobile-layout-height')
      document.documentElement.style.removeProperty('--mobile-layout-scale')
    }
  }

  const installStyles = () => {
    const style = document.createElement('style')
    style.textContent = `
      html.force-mobile-viewport,
      html.force-mobile-viewport body {
        width: 100%;
        height: 100%;
        margin: 0;
        overflow: hidden;
        background: #090909;
      }

      html.force-mobile-viewport #root {
        width: var(--mobile-layout-width);
        height: var(--mobile-layout-height);
        transform: scale(var(--mobile-layout-scale));
        transform-origin: left top;
        overflow: hidden;
      }
    `
    document.head.append(style)
  }

  installStyles()
  document.addEventListener('DOMContentLoaded', applyMobileViewport)
  window.addEventListener('resize', applyMobileViewport)
  window.addEventListener('orientationchange', applyMobileViewport)
  window.visualViewport?.addEventListener('resize', applyMobileViewport)
})()
