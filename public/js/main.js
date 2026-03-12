document.getElementById('year').textContent = new Date().getFullYear()

// Auth Check & Order Handling
;(() => {
  let currentUser = null
  const orderMsg = document.getElementById('order-msg')
  const loginBtn = document.getElementById('nav-login-btn')

  async function checkAuth() {
    try {
      const r = await fetch('/api/me')
      if (r.ok) {
        const user = await r.json()
        currentUser = user
        if (loginBtn) {
          loginBtn.textContent = 'Account'
          loginBtn.href = '/auth.html'
        }
      }
    } catch (e) {}
  }

  function handleOrder(e) {
    const type = e.target.getAttribute('data-type') || 'standard'
    if (!currentUser) {
      if (orderMsg) {
        orderMsg.textContent = 'Please login to place an order.'
        orderMsg.style.color = '#92400e' // Wood brown / warning
        setTimeout(() => { orderMsg.textContent = '' }, 3000)
      } else {
        alert('Please login to place an order.')
      }
    } else {
      // User is logged in, redirect to order page with type param
      window.location.href = `/order.html?type=${type}`
    }
  }

  // Bind order buttons
  const mainOrderBtn = document.getElementById('order-now-btn')
  if (mainOrderBtn) mainOrderBtn.addEventListener('click', handleOrder)

  const serviceBtns = document.querySelectorAll('.order-service-btn')
  serviceBtns.forEach(b => b.addEventListener('click', handleOrder))

  checkAuth()
})()

;(() => {
  const links = document.querySelectorAll('header nav a')
  const path = location.pathname
  links.forEach(l => {
    const href = l.getAttribute('href')
    const matchesHome = (href === '/' && (path === '/' || path === '/index.html'))
    if (href === path || matchesHome) l.classList.add('active')
  })
})()
