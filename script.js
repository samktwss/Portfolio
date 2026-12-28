const projects = [
    { name: 'Tropical Frontiers', year: 2024, cats: ['Builds & Map Design'], images: ['tropical.webp'] },
    { name: 'Complexo do Golfo', year: 2025, cats: ['Builds & Map Design'], images: ['golfo.webp'] },
    { name: 'Forgotten District', year: 2025, cats: ['Builds & Map Design'], images: ['forgotten.webp', 'forgotten-2.webp'] },
    { name: 'Azure Valley', year: 2024, cats: ['Builds & Map Design'], images: ['azure.webp'] },
    { name: 'Ashen Woods', year: 2026, cats: ['Scripting'], images: ['ashen-woods.jpg'], video: 'ashen-woods.mp4' },
    { name: 'Hollow Fields', year: 2025, cats: ['Builds & Map Design'], images: ['hollow-village.webp', 'hollow-trenches.webp'] },
    { name: 'RPG Status Interface', year: 2025, cats: ['UI Development'], images: ['rpg-status.webp'] },
    { name: 'Projeto pessoal', year: 2026, personal: true, cats: ['Scripting'], images: ['projeto-pessoal.jpg'], video: 'projeto-pessoal.mp4' }
];
const projectTitle = p => `${p.name}${p.personal ? '' : ' (não lançado)'} - ${p.year}`;
const cats = ['Builds & Map Design', 'UI Development', 'Scripting'];
const dialog = document.querySelector('#gallery');
let current, index = 0;
for (const cat of cats) {
    const section = document.createElement('section');
    section.className = 'category';
    const heading = document.createElement('h2');
    heading.textContent = cat;
    section.append(heading);
    if (cat === 'Builds & Map Design') {
        const hint = document.createElement('p');
        hint.className = 'category-hint';
        hint.textContent = 'clique nas imagens para mais';
        section.append(hint);
    }
    const grid = document.createElement('div');
    grid.className = 'grid';
    section.append(grid);
    const items = projects.filter(p => p.cats.includes(cat));
    if (!items.length)
        grid.innerHTML = '<p class="empty">Espaço reservado para novos projetos.</p>';
    for (const p of items) {
        let b = document.createElement('button');
        b.className = 'project';
        b.innerHTML = `<img src="${'assets/' + (p.video ? '' : 'thumbs/') + p.images[0]}" alt="${p.name}" loading="lazy" decoding="async"><div class="info"><h3>${projectTitle(p)}</h3></div>`;
        b.onclick = () => { current = p; index = 0; show(); dialog.showModal(); };
        grid.append(b);
    }
    document.querySelector('#categories').append(section);
}
const photo = document.querySelector('#photo');
const stage = document.querySelector('#photo-stage');
const tools = document.querySelector('#photo-tools');
const zoom = document.querySelector('#zoom');
const original = document.querySelector('#original');
const clip = document.querySelector('#clip');

function setZoom(enabled) {
    stage.classList.toggle('zoomed', enabled);
    zoom.setAttribute('aria-pressed', String(enabled));
    zoom.textContent = enabled ? 'Ajustar à tela' : 'Zoom 100%';
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
}

zoom.onclick = () => setZoom(!stage.classList.contains('zoomed'));
photo.onclick = zoom.onclick;

function show() {
    document.querySelector('#caption').textContent = projectTitle(current);
    const isVideo = Boolean(current.video);
    stage.hidden = tools.hidden = isVideo;
    clip.hidden = !isVideo;
    setZoom(false);
    if (isVideo) {
        clip.src = 'assets/' + current.video;
        clip.load();
    } else {
        clip.pause();
        clip.removeAttribute('src');
        const src = 'assets/' + current.images[index];
        photo.src = src;
        original.href = src;
    }
    document.querySelector('#count').textContent = (index + 1) + ' / ' + current.images.length;
    document.querySelector('#prev').disabled = document.querySelector('#next').disabled = current.images.length === 1;
}
document.querySelector('#close').onclick = () => dialog.close();
document.querySelector('#prev').onclick = () => { index = (index + current.images.length - 1) % current.images.length; show(); };
document.querySelector('#next').onclick = () => { index = (index + 1) % current.images.length; show(); };
dialog.addEventListener('close', () => document.querySelector('#clip').pause());
dialog.onclick = e => { if (e.target === dialog)
    dialog.close(); };
const contacts = [
    ['Discord', 'https://discord.com/users/1263650973398728835', 'M20.3 4.4a19.8 19.8 0 0 0-4.9-1.5l-.6 1.2a18 18 0 0 0-5.6 0l-.6-1.2a19.8 19.8 0 0 0-4.9 1.5C.6 9 .1 13.5.8 17.9a20 20 0 0 0 6 3l1.3-2.1-1.9-.9.5-.4a14 14 0 0 0 10.6 0l.5.4-1.9.9 1.3 2.1a20 20 0 0 0 6-3c.8-5.1-.8-9.5-2.9-13.5ZM8.4 15.2a2.1 2.4 0 1 1 0-4.8 2.1 2.4 0 0 1 0 4.8Zm7.2 0a2.1 2.4 0 1 1 0-4.8 2.1 2.4 0 0 1 0 4.8Z'],
    ['GitHub', 'https://github.com/samktwss', 'M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.4-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.27-5.15 5.55.4.35.77 1.03.77 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z'],
    ['Roblox', 'https://www.roblox.com/pt/users/7485904702/profile', 'M5.1 0 24 5.1 18.9 24 0 18.9ZM10 8.5 8.5 14 14 15.5 15.5 10Z']
];
for (const [name, url, path] of contacts) {
    let a = document.createElement(url ? 'a' : 'span');
    a.className = 'social';
    if (url) {
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
    }
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${path}"/></svg>${name}`;
    document.querySelector('#socials').append(a);
}
