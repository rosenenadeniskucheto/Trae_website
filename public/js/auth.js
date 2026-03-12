const loginTab = document.getElementById('tab-login')
const registerTab = document.getElementById('tab-register')
const loginForm = document.getElementById('login-form')
const registerForm = document.getElementById('register-form')
const statusEl = document.getElementById('auth-status')
const mePanel = document.getElementById('me-panel')
const meText = document.getElementById('me-text')
const logoutBtn = document.getElementById('logout-btn')
const authTitle = document.getElementById('auth-title')

function showTab(name){ 
  if(name==='login'){ 
    loginForm.classList.remove('hidden'); 
    registerForm.classList.add('hidden'); 
    loginTab.classList.add('active'); 
    registerTab.classList.remove('active')
  } else { 
    loginForm.classList.add('hidden'); 
    registerForm.classList.remove('hidden'); 
    registerTab.classList.add('active'); 
    loginTab.classList.remove('active')
  }
}

if (loginTab && registerTab) {
  loginTab.addEventListener('click', () => showTab('login'))
  registerTab.addEventListener('click', () => showTab('register'))
}

async function updateMe() {
  try {
    const r = await fetch('/api/me')
    if (r.ok) {
      const user = await r.json()
      if(loginForm) loginForm.classList.add('hidden')
      if(registerForm) registerForm.classList.add('hidden')
      if(loginTab) loginTab.parentElement.classList.add('hidden')
      if(mePanel) mePanel.classList.remove('hidden')
      if(meText) meText.textContent = `Logged in as: ${user.username}`
      if(authTitle) authTitle.textContent = 'Account Dashboard'
    } else {
      if(loginForm) loginForm.classList.remove('hidden')
      if(mePanel) mePanel.classList.add('hidden')
      if(authTitle) authTitle.textContent = 'Welcome Back'
    }
  } catch (e) {
    console.error('Auth check failed', e)
  }
}

updateMe()

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    statusEl.textContent = ''
    const form = new FormData(loginForm)
    const payload = { email: form.get('email'), password: form.get('password') }
    try{
      const r = await fetch('/api/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
      if(!r.ok){ 
        const j = await r.json().catch(()=>({}))
        statusEl.textContent = j.error || 'Login failed'
        return
      }
      statusEl.textContent = 'Login successful'
      updateMe()
    }catch(e){
      statusEl.textContent = 'Network error'
    }
  })
}

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    statusEl.textContent = ''
    const form = new FormData(registerForm)
    const payload = { username: form.get('username'), email: form.get('email'), password: form.get('password') }
    try{
      const r = await fetch('/api/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
      if(!r.ok){ 
        const j = await r.json().catch(()=>({}))
        statusEl.textContent = j.error || 'Register failed'
        return
      }
      statusEl.textContent = 'Account created'
      updateMe()
    }catch(e){
      statusEl.textContent = 'Network error'
    }
  })
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await fetch('/api/logout', { method:'POST' })
    location.reload()
  })
}

