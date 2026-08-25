const updateBranding = () => {
  const title = document.querySelector('.app-header b')
  if (title && title.textContent !== '加纳金芒果TV会议报价系统') {
    title.textContent = '加纳金芒果TV会议报价系统'
  }

  const headerSubtitle = document.querySelector('.app-header span')
  if (headerSubtitle) headerSubtitle.remove()

  const heroSubtitle = document.querySelector('.welcome p')
  if (heroSubtitle?.textContent === '移动端会议活动报价工作台') {
    heroSubtitle.remove()
  }

  const heroEyebrow = document.querySelector('.welcome > span')
  if (heroEyebrow?.textContent?.includes('FILM & ADVERTISING')) {
    heroEyebrow.remove()
  }

  const draftTitle = document.querySelector('.draft-card h2')
  const draftSummary = document.querySelector('.draft-card p')
  const clientName = draftSummary?.textContent?.split('·').slice(1).join('·').trim()
  if (draftTitle && clientName && draftTitle.textContent !== clientName) {
    draftTitle.textContent = clientName
  }

  addHistoryActions()

  if (sessionStorage.getItem('gmtv_return_records') === '1') {
    const recordsNav = [...document.querySelectorAll('.nav-button')]
      .find((button) => button.textContent?.trim() === '记录')
    if (recordsNav) {
      sessionStorage.removeItem('gmtv_return_records')
      recordsNav.click()
    }
  }
}

const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '') || fallback
  } catch {
    return fallback
  }
}

const addHistoryActions = () => {
  const records = readJson('gmtv_mobile_records', [])
  const lockedIds = new Set(readJson('gmtv_mobile_record_locks', []))

  document.querySelectorAll('.record-card').forEach((card, index) => {
    const record = records[index]
    const recordTitle = card.querySelector('h3')
    const clientName = record?.meta?.client?.trim() || '尚未填写客户'
    if (recordTitle && recordTitle.textContent !== clientName) {
      recordTitle.textContent = clientName
    }

    if (!record?.recordId || card.querySelector('.history-actions')) return

    const actions = document.createElement('div')
    actions.className = 'history-actions'

    const lockButton = document.createElement('button')
    const deleteButton = document.createElement('button')

    const refresh = () => {
      const isLocked = lockedIds.has(record.recordId)
      lockButton.className = isLocked ? 'history-lock is-locked' : 'history-lock'
      lockButton.textContent = isLocked ? '已锁定' : '锁定'
      deleteButton.disabled = isLocked
      deleteButton.title = isLocked ? '请先解锁后再删除' : '删除这条历史记录'
    }

    lockButton.addEventListener('click', (event) => {
      event.stopPropagation()
      if (lockedIds.has(record.recordId)) {
        lockedIds.delete(record.recordId)
      } else {
        lockedIds.add(record.recordId)
      }
      localStorage.setItem('gmtv_mobile_record_locks', JSON.stringify([...lockedIds]))
      refresh()
    })

    deleteButton.className = 'history-delete'
    deleteButton.textContent = '删除'
    deleteButton.addEventListener('click', (event) => {
      event.stopPropagation()
      if (lockedIds.has(record.recordId)) return
      if (!window.confirm('确定删除这条历史报价吗？删除后无法恢复。')) return

      const nextRecords = records.filter((item) => item.recordId !== record.recordId)
      lockedIds.delete(record.recordId)
      localStorage.setItem('gmtv_mobile_records', JSON.stringify(nextRecords))
      localStorage.setItem('gmtv_mobile_record_locks', JSON.stringify([...lockedIds]))
      sessionStorage.setItem('gmtv_return_records', '1')
      window.location.reload()
    })

    actions.append(lockButton, deleteButton)
    card.append(actions)
    refresh()
  })
}

new MutationObserver(updateBranding).observe(document.body, {
  childList: true,
  subtree: true,
})

updateBranding()
