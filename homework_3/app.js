// Готовая защитная механика. Не изменяйте эту функцию.
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}


function selectAttempts(filter) {
  const attempts = window.reportData.attempts
  if (filter === 'passed') {
    return attempts.filter((attempt) => attempt.passed === true)
  }
  if (filter === 'failed') {
    return attempts.filter((attempt) => attempt.passed === false)
  }
  return attempts
}


function renderAttempts(attempts) {
  const total = window.reportData.attempts.length
  const list = document.querySelector('#result-list')
  const count = document.querySelector('#result-count')

  let html = ''
  attempts.forEach((attempt) => {
    const status = attempt.passed ? 'Порог пройден' : 'Порог не пройден'
    html += `
      <li class="result-item">
        <span class="result-name">${escapeHtml(attempt.name)}</span>
        <span>${attempt.score} из ${attempt.questionCount} (${attempt.percentage}%) — ${status}</span>
      </li>`
  })

  list.innerHTML = html
  count.textContent = `Показано: ${attempts.length} из ${total}`
}


function startFilter() {
  const form = document.querySelector('#filter-form')
  const select = document.querySelector('#filter')

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const attempts = selectAttempts(select.value)
    renderAttempts(attempts)
  })
}


startFilter()