if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/gmtv-project-quotation/sw.js'))
}

const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone
const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent)

if (isAppleMobile && !isStandalone && localStorage.getItem('gmtv_ios_install_tip') !== 'hidden') {
  const showInstallTip = () => {
    if (!document.body || document.querySelector('.ios-install-tip')) return

    const tip = document.createElement('aside')
    tip.className = 'ios-install-tip'
    tip.innerHTML = `
      <div>
        <strong>安装“项目报价”到 iPhone</strong>
        <span>点击 Safari 底部的分享按钮，再选择“添加到主屏幕”</span>
      </div>
      <button type="button" aria-label="关闭安装提示">知道了</button>
    `
    tip.querySelector('button').addEventListener('click', () => {
      localStorage.setItem('gmtv_ios_install_tip', 'hidden')
      tip.remove()
    })
    document.body.append(tip)
  }

  window.addEventListener('DOMContentLoaded', showInstallTip)
}
