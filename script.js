(function(){
  // Tech pill twitch animation on hover only
  function twitchPill(pill) {
    pill.classList.remove('twitch');
    void pill.offsetWidth;
    pill.classList.add('twitch');
  }
  document.addEventListener('mouseover', e => {
    if (e.target.classList && e.target.classList.contains('tech-pill')) {
      twitchPill(e.target);
    }
  });
})();
(function(){
  // Trailing blob cursor effect
  const blob = document.getElementById('cursor-blob');
  if (blob) {
    let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
    let blobX = mouseX, blobY = mouseY;
    const speed = 0.18;
    function animate() {
      blobX += (mouseX - blobX) * speed;
      blobY += (mouseY - blobY) * speed;
      blob.style.left = blobX + 'px';
      blob.style.top = blobY + 'px';
      requestAnimationFrame(animate);
    }
    animate();
    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    // No grow effect for subtle dot
  }
})();
(function(){
  // Theme toggle logic
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    function setTheme(dark, save=true) {
      document.body.classList.toggle('dark', dark);
      btn.textContent = dark ? '☀️' : '🌙';
      if (save) {
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch(e){}
      }
    }
    // Initial: match system preference unless user has set theme
    let theme = null;
    try { theme = localStorage.getItem('theme'); } catch(e){}
    if (theme === null) {
      // No user override, use system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark, false);
    } else {
      setTheme(theme === 'dark', false);
    }
    btn.addEventListener('click', () => {
      setTheme(!document.body.classList.contains('dark'));
    });
    // Listen for system changes if no user override
    if (theme === null) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        setTheme(e.matches, false);
      });
    }
  }
})();
// Simple GitHub repo fetcher. Edit the data-username on #github in index.html
(function(){
  const githubSection = document.getElementById('github');
  if(!githubSection) return;
  const username = githubSection.dataset.username;
  const out = document.getElementById('github-repos');

  async function fetchRepos(){
    try{
      const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8`);
      if(!res.ok) throw new Error('Failed to fetch');
      const repos = await res.json();
      if(!repos || repos.length===0){ out.textContent = 'No public repos found.'; return }
      out.innerHTML = '';
      repos.forEach(r=>{
        const el = document.createElement('div'); el.className='repo';
        el.innerHTML = `
          <a href="${r.html_url}" target="_blank" rel="noopener noreferrer">${r.name}</a>
          <p>${r.description || ''}</p>
          <div style="color:var(--muted);font-size:13px">★ ${r.stargazers_count} • ${r.language || ''}</div>
        `;
        out.appendChild(el);
      })
    }catch(e){
      out.textContent = 'Unable to load GitHub repos.'
      console.error(e)
    }
  }

  fetchRepos();
})();
