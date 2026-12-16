// ===== Утиліти =====
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const $app = document.getElementById('app');
const load = (k, d, st = localStorage) => { try { return JSON.parse(st.getItem(k)) ?? d; } catch { return d; } };
let cart = load('limeko_cart', []);   // [{id, qty, size}]
let favs = load('limeko_favs', []);   // [id]
const save = () => {
  localStorage.setItem('limeko_cart', JSON.stringify(cart));
  localStorage.setItem('limeko_favs', JSON.stringify(favs));
  const n = cart.reduce((s, i) => s + i.qty, 0), b = document.getElementById('cartCount');
  b.textContent = n; b.classList.toggle('on', n > 0);
};
const pn = id => productName(byId[id]);
const money = n => `${n} ${t('uah')}`;
const cartTotal = () => cart.reduce((s, i) => s + i.qty * PRICE, 0);
const img = id => `<img src="images/products/${id}.jpg" alt="${pn(id)}">`;
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14.5 12 21 12 21z"/></svg>';
const favBtn = id => `<button class="fav ${favs.includes(id) ? 'on' : ''}" data-fav="${id}" aria-label="♥">${heart}</button>`;
const closeBtn = href => `<a class="close" href="${href}" aria-label="×"><svg viewBox="0 0 44 44"><path d="M2 2l40 40M42 2L2 42"/></svg></a>`;
const card = id => `
  <div class="card" data-href="#/product/${id}">
    <div class="ph">${img(id)}${favBtn(id)}</div>
    <h3>${pn(id)}</h3>
    <div class="rate">★★★★★ <small>25 ${t('reviews')}</small></div>
    <div class="price">${money(PRICE)}</div>
  </div>`;
const titleBar = s => `<div class="title-bar">${s}</div>`;
const list = ids => ids.length ? `<div class="wrap"><div class="grid">${ids.map(card).join('')}</div></div>` : `<div class="empty">${t('nothing')}</div>`;
const allIds = PRODUCTS.map(p => p.id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const field = (name, ph, type = 'text', req = true) => `<input name="${name}" type="${type}" placeholder="${ph}" ${req ? 'required' : ''}>`;
const lab = (txt, inner, extra = '') => `<label class="f" ${extra}>${txt}${inner}</label>`;


// ===== Акаунти (localStorage; для демо — справжній вхід потребує сервера) =====
const getUsers = () => load('limeko_users', {});
const putUsers = u => localStorage.setItem('limeko_users', JSON.stringify(u));
const currentUser = () => { const e = localStorage.getItem('limeko_session'); return e ? getUsers()[e] || null : null; };
const newSalt = () => [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join('');
async function hashPw(pw, salt) {
  if (window.crypto && crypto.subtle) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pw));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  let h = 0; for (const c of salt + pw) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h;   // запасний варіант
}
const showMsg = (id, text) => { const el = document.getElementById(id); if (el) { el.textContent = text; el.hidden = false; } };
const afterAuth = () => { const n = sessionStorage.getItem('limeko_next'); sessionStorage.removeItem('limeko_next'); location.hash = n || '#/account'; };
const fmtDate = ts => new Date(ts).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'uk-UA');

// ===== Сторінки =====
const pages = {
  home: () => `
    <section class="hero"><a class="btn-pink" href="#/catalog">${t('view')}</a><p>${t('ny')}</p></section>
    <div class="wrap">
      <h2>${t('categories')}</h2>
      <div class="grid">${CATS.map(k =>
        `<a class="cat" href="#/category/${k}" style="background-image:url(images/categories/${k}.jpg)">${t('cat_' + k)}</a>`).join('')}</div>
      <h3 class="sub">${t('top')}</h3>
      <div class="grid">${TOP.map(card).join('')}</div>
    </div>`,

  catalog: () => titleBar(t('all')) + list(allIds),

  category: k => {
    if (!CATS.includes(k)) return pages.catalog();
    const ids = k === 'bracelets' ? BRACELET_ORDER : allIds.filter(id => byId[id].cat === k);
    return titleBar(t('cat_' + k)) + list(ids);
  },

  search: q => {
    const s = decodeURIComponent(q || '').toLowerCase();
    return titleBar(t('search_res')) + list(allIds.filter(id =>
      byId[id].name.toLowerCase().includes(s) || pn(id).toLowerCase().includes(s)));
  },

  product: id => {
    const p = byId[id]; if (!p) return pages.catalog();
    const same = allIds.filter(x => byId[x].cat === p.cat), i = same.indexOf(id);
    const prev = same[(i + same.length - 1) % same.length], next = same[(i + 1) % same.length];
    const sku = p.sku || '5936' + String(10 + allIds.indexOf(id)).padStart(2, '0') + 'C01';
    return `
      <div class="crumb"><a href="#/category/${p.cat}">${t('cat_' + p.cat)}</a></div>
      <section class="product">
        <div class="gallery">
          <a class="arrow" href="#/product/${prev}" aria-label="‹">‹</a>
          <div class="ph">${img(id)}${favBtn(id)}</div>
          <a class="arrow" href="#/product/${next}" aria-label="›">›</a>
        </div>
        <h1>${pn(id)}</h1>
        <div class="sku">${t('sku')}: ${sku}</div>
        <div class="desc">
          <div><h2>${t('desc_t')}</h2><p>${t(id === 'b01' ? 'desc_b01' : 'desc_default')}</p></div>
          <button class="buy" data-buy="${id}">${t('buy')}</button>
        </div>
      </section>`;
  },

  size: id => `<section class="panel">
      ${closeBtn('#/product/' + id)}
      <h1>${t('choose_size')}</h1>
      <div class="sizes">${SIZES.map(([n, cm]) =>
        `<button class="size" data-size="${n}" data-id="${id}"><span>${n}</span><small>${cm} ${t('cm')}</small></button>`).join('')}</div>
    </section>`,

  cart: () => {
    if (!cart.length) return `<section class="panel">${closeBtn('#/')}<div class="empty">${t('empty_cart')}</div></section>`;
    return `<section class="panel">
      ${closeBtn('#/')}
      <h1 class="c">${t('cart_h')}</h1>
      ${cart.map((it, n) => `
        <div class="cart-item">
          <div class="ph">${img(it.id)}</div>
          <div>
            <h3>${pn(it.id)}</h3>
            <div>${money(PRICE)}</div>
            <div class="qty"><button data-qty="${n}" data-d="-1">⊖</button><span>${it.qty}</span><button data-qty="${n}" data-d="1">⊕</button></div>
            ${byId[it.id].cat === 'bracelets' ? `<label>${t('size')}:
              <select data-sel="${n}"><option value="">${t('pick')}</option>${SIZES.map(([s]) =>
                `<option ${it.size == s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>` : ''}
            <a class="rm" href="#" data-rm="${n}">${t('remove')}</a>
          </div>
        </div>`).join('')}
      <div class="cart-total"><span>${money(cartTotal())}</span><a class="btn-pink" href="#/checkout" data-order>${t('order')}</a></div>
    </section>`;
  },

  favorites: () => favs.length
    ? titleBar(t('favs_title')) + list(favs)
    : `<section class="panel">${closeBtn('#/')}<div class="empty">${t('empty_favs')}</div></section>`,

  // Крок 1: контакти
  checkout: () => {
    const u = currentUser();
    const c = load('limeko_contact', null, sessionStorage) || (u ? { name: u.name, phone: u.phone, email: u.email } : {});
    const v = k => `value="${esc(c[k] || '')}"`;
    return `<section class="panel">
      ${closeBtn('#/cart')}
      <h1 class="c">${t('meet')}</h1>
      <form class="form" id="contactForm">
        <input name="name" placeholder="${t('name_ph')}" ${v('name')} required>
        <input name="phone" type="tel" placeholder="${t('phone_ph')}" ${v('phone')} required>
        <input name="email" type="email" placeholder="${t('email_ph')}" ${v('email')} required>
        <button class="btn-pink" type="submit">${t('to_delivery')}</button>
      </form>
      ${u ? '' : `<p class="hint"><a href="#/account/login" data-next="#/checkout">${t('login_for_order')}</a></p>`}
    </section>`;
  },

  // Крок 2: доставка
  delivery: () => {
    const items = cart.map(i => `<div><span>${pn(i.id)}${i.size ? ', ' + t('size').toLowerCase() + ' ' + i.size : ''} × ${i.qty}</span><span>${money(i.qty * PRICE)}</span></div>`).join('');
    return `<section class="panel">
      ${closeBtn('#/checkout')}
      <h1 class="c">${t('delivery_h')}</h1>
      <form class="form tight" id="deliveryForm">
        ${lab(t('city'), '<input name="city" required autocomplete="address-level2">')}
        ${lab(t('method'), `<select name="method">
          <option value="np_branch">${t('m_np_branch')}</option>
          <option value="np_courier">${t('m_np_courier')}</option>
          <option value="up_branch">${t('m_up_branch')}</option></select>`)}
        ${lab(t('branch'), '<input name="branch" required>', 'data-for="branch"')}
        ${lab(t('street'), '<input name="street">', 'data-for="courier" hidden')}
        ${lab(t('house'), '<input name="house">', 'data-for="courier" hidden')}
        ${lab(t('flat'), '<input name="flat">', 'data-for="courier" hidden')}
        ${lab(t('payment'), `<select name="payment"><option value="cod">${t('pay_cod')}</option><option value="card">${t('pay_card')}</option></select>`)}
        ${lab(t('comment'), '<textarea name="comment"></textarea>')}
        <div class="summary"><strong>${t('your_order')}</strong>${items}<div class="tot"><span>${t('total')}</span><span>${money(cartTotal())}</span></div></div>
        <button class="btn-pink" type="submit">${t('confirm')}</button>
      </form>
    </section>`;
  },

  account: mode => {
    const u = currentUser();
    if (u) {
      const orders = (u.orders || []).map(o => `
        <div class="order"><div><b>${t('order_no')}${esc(o.num)}</b> · ${fmtDate(o.date)}</div>
          <div>${o.items.map(i => `${pn(i.id)}${i.size ? ' (' + i.size + ')' : ''} × ${i.qty}`).join(', ')}</div>
          <div class="tot">${money(o.total)}</div></div>`).join('');
      return `<section class="panel">${closeBtn('#/')}
        <h1 class="c">${t('acc_h')}</h1>
        <form class="form tight" id="profileForm">
          <input name="name" placeholder="${t('name_ph')}" value="${esc(u.name)}" required>
          <input name="phone" type="tel" placeholder="${t('phone_ph')}" value="${esc(u.phone || '')}" required>
          <input value="${esc(u.email)}" disabled>
          <p class="ok" id="formOk" hidden>${t('saved')}</p>
          <button class="btn-pink" type="submit">${t('save')}</button>
        </form>
        <div class="orders"><h2>${t('my_orders')}</h2>${orders || `<p>${t('no_orders')}</p>`}</div>
        <button class="btn-pink logout" data-logout>${t('logout')}</button>
      </section>`;
    }
    const reg = mode === 'register';
    return `<section class="panel">${closeBtn('#/')}
      <h1 class="c">${reg ? t('reg_h') : t('login_h')}</h1>
      <div class="tabs"><a class="${reg ? '' : 'on'}" href="#/account/login">${t('acc_login')}</a><a class="${reg ? 'on' : ''}" href="#/account/register">${t('acc_register')}</a></div>
      <form class="form tight" id="${reg ? 'registerForm' : 'loginForm'}">
        ${reg ? `<input name="name" placeholder="${t('name_ph')}" autocomplete="name" required>
                 <input name="phone" type="tel" placeholder="${t('phone_ph')}" autocomplete="tel" required>` : ''}
        <input name="email" type="email" placeholder="${t('email_ph')}" autocomplete="email" required>
        <input name="password" type="password" placeholder="${t('password')}" autocomplete="${reg ? 'new-password' : 'current-password'}" required>
        ${reg ? `<input name="password2" type="password" placeholder="${t('password2')}" autocomplete="new-password" required>` : ''}
        <p class="err" id="formErr" hidden></p>
        <button class="btn-pink" type="submit">${reg ? t('btn_register') : t('btn_login')}</button>
      </form>
    </section>`;
  },

  done: n => `<section class="panel"><div class="done">
      <h1>${t('done_h')}</h1><p>${t('order_no')}${esc(n || '')}</p><p>${t('done_p')}</p>
      <a class="btn-pink" href="#/">${t('home')}</a></div></section>`
};

// ===== Роутер =====
function syncMethod(form) {
  const courier = form.method.value === 'np_courier';
  form.querySelectorAll('[data-for]').forEach(l => {
    const isCourier = l.dataset.for === 'courier';
    l.hidden = isCourier !== courier;
    l.querySelectorAll('input').forEach(i => (i.required = !l.hidden && i.name !== 'flat'));
  });
}
function route() {
  const [, page = '', arg] = location.hash.split('/');
  let fn = ['catalog', 'category', 'product', 'size', 'cart', 'favorites', 'checkout', 'delivery', 'done', 'search', 'account'].includes(page) ? page : 'home';
  if ((fn === 'checkout' || fn === 'delivery') && !cart.length) fn = 'cart';
  if (fn === 'delivery' && !load('limeko_contact', null, sessionStorage)) fn = 'checkout';
  $app.innerHTML = pages[fn](arg);
  const df = document.getElementById('deliveryForm'); if (df) syncMethod(df);
  applyStatic();
  window.scrollTo(0, 0);
}
function addToCart(id, size) {
  const ex = cart.find(i => i.id === id && i.size === size);
  ex ? ex.qty++ : cart.push({ id, qty: 1, size });
  save();
}

// ===== Події =====
document.addEventListener('click', e => {
  const t_ = e.target;
  const lg = t_.closest('[data-lang]');
  if (lg) { localStorage.setItem('limeko_lang', lg.dataset.lang); return route(); }
  if (t_.closest('[data-logout]')) { localStorage.removeItem('limeko_session'); location.hash = '#/'; return route(); }
  const nx = t_.closest('[data-next]'); if (nx) sessionStorage.setItem('limeko_next', nx.dataset.next);
  const fav = t_.closest('[data-fav]');
  if (fav) {
    e.preventDefault(); e.stopPropagation();
    const id = fav.dataset.fav;
    favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
    save(); return route();
  }
  const buy = t_.closest('[data-buy]');
  if (buy) {
    const id = buy.dataset.buy;
    if (byId[id].cat === 'bracelets') return (location.hash = `#/size/${id}`);
    addToCart(id, null); return (location.hash = '#/cart');
  }
  const sz = t_.closest('[data-size]');
  if (sz) { addToCart(sz.dataset.id, +sz.dataset.size); return (location.hash = '#/cart'); }
  const q = t_.closest('[data-qty]');
  if (q) { const it = cart[q.dataset.qty]; it.qty = Math.max(1, it.qty + +q.dataset.d); save(); return route(); }
  const rm = t_.closest('[data-rm]');
  if (rm) { e.preventDefault(); cart.splice(rm.dataset.rm, 1); save(); return route(); }
  if (t_.closest('[data-order]') && cart.some(i => byId[i.id].cat === 'bracelets' && !i.size)) {
    e.preventDefault(); alert(t('need_size')); return;
  }
  const c = t_.closest('[data-href]');
  if (c) location.hash = c.dataset.href;
});

document.addEventListener('change', e => {
  const s = e.target.closest('[data-sel]');
  if (s) { cart[s.dataset.sel].size = s.value ? +s.value : null; save(); }
  if (e.target.name === 'method') syncMethod(e.target.form);
});

document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.id === 'registerForm' || f.id === 'loginForm' || f.id === 'profileForm') {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f)); const users = getUsers();
    if (f.id === 'profileForm') {
      const u = currentUser(); u.name = d.name.trim(); u.phone = d.phone.trim(); users[u.email] = u; putUsers(users);
      return showMsg('formOk', t('saved'));
    }
    const email = d.email.trim().toLowerCase();
    if (f.id === 'registerForm') {
      if (users[email]) return showMsg('formErr', t('e_exists'));
      if (d.password.length < 6) return showMsg('formErr', t('e_short'));
      if (d.password !== d.password2) return showMsg('formErr', t('e_match'));
      const salt = newSalt();
      users[email] = { name: d.name.trim(), phone: d.phone.trim(), email, salt, hash: await hashPw(d.password, salt), orders: [] };
      putUsers(users);
    } else {
      const u = users[email];
      if (!u || u.hash !== await hashPw(d.password, u.salt)) return showMsg('formErr', t('e_cred'));
    }
    localStorage.setItem('limeko_session', email);
    return afterAuth();
  }
  if (f.id === 'contactForm') {            // контакти → доставка
    e.preventDefault();
    sessionStorage.setItem('limeko_contact', JSON.stringify(Object.fromEntries(new FormData(f))));
    location.hash = '#/delivery';
  }
  if (f.id === 'deliveryForm') {           // доставка → готово
    e.preventDefault();
    const order = {
      contact: load('limeko_contact', {}, sessionStorage),
      delivery: Object.fromEntries(new FormData(f)),
      items: cart, total: cartTotal(), lang: getLang()
    };
    console.log('Замовлення:', order); // TODO: відправити на сервер / у Telegram / email
    const num = String(Date.now()).slice(-6);
    const u = currentUser();
    if (u) { const us = getUsers(); us[u.email].orders = [{ num, date: Date.now(), items: cart, total: order.total, delivery: order.delivery }, ...(u.orders || [])]; putUsers(us); }
    cart = []; save(); sessionStorage.removeItem('limeko_contact');
    location.hash = '#/done/' + num;
  }
});

document.getElementById('searchForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = document.getElementById('searchInput').value.trim();
  if (v) location.hash = '#/search/' + encodeURIComponent(v);
});

window.addEventListener('hashchange', route);
save(); route();
