// ===== Переклади інтерфейсу (uk / en) =====
const I18N = {
  uk: {
    search: 'Пошук', find: 'Знайти', catalog: 'Каталог', cart_t: 'Кошик', profile: 'Профіль', favs_t: 'Улюблене',
    view: 'ПЕРЕГЛЯНУТИ', ny: 'Новорічні знижки -30%', categories: 'Категорії', top: 'Топ товарів',
    cat_bracelets: 'Браслети', cat_rings: 'Кільця', cat_earrings: 'Сережки', cat_pendants: 'Підвіски',
    all: 'Всі товари', search_res: 'Результати пошуку', nothing: 'Нічого не знайдено', favs_title: 'Улюблене',
    reviews: 'відгуків', uah: 'грн', cm: 'см', buy: 'КУПИТИ', desc_t: 'ОПИС', sku: 'Артикул',
    choose_size: 'Виберіть розмір', cart_h: 'Кошик', order: 'ЗАМОВИТИ', empty_cart: 'Ваш кошик порожній...',
    empty_favs: 'У вас немає улюблених товарів', remove: 'Видалити', size: 'Розмір', pick: 'Оберіть',
    need_size: 'Оберіть розмір для браслета перед оформленням замовлення.',
    meet: 'Давайте знайомитись', name_ph: 'Як до вас звертатися?', phone_ph: 'Ваш контактний телефон', email_ph: 'Ваш email',
    to_delivery: 'ПЕРЕЙТИ ДО ДОСТАВКИ',
    delivery_h: 'Доставка', city: 'Місто', method: 'Спосіб доставки',
    m_np_branch: 'Нова пошта — у відділення', m_np_courier: 'Нова пошта — кур’єром', m_up_branch: 'Укрпошта — у відділення',
    branch: 'Номер відділення', street: 'Вулиця', house: 'Будинок', flat: 'Квартира',
    payment: 'Оплата', pay_cod: 'Накладений платіж', pay_card: 'Оплата карткою', comment: 'Коментар до замовлення (необов’язково)',
    your_order: 'Ваше замовлення', total: 'Разом', confirm: 'ПІДТВЕРДИТИ ЗАМОВЛЕННЯ',
    done_h: 'Дякуємо за замовлення!', done_p: 'Ми зв’яжемося з вами найближчим часом для підтвердження.', order_no: 'Замовлення №', home: 'НА ГОЛОВНУ',
    acc_h: 'Мій акаунт', login_h: 'Вхід', reg_h: 'Реєстрація', acc_login: 'Увійти', acc_register: 'Зареєструватися',
    btn_login: 'УВІЙТИ', btn_register: 'СТВОРИТИ АКАУНТ', password: 'Пароль', password2: 'Повторіть пароль',
    e_exists: 'Акаунт з таким email вже існує.', e_cred: 'Невірний email або пароль.', e_match: 'Паролі не збігаються.',
    e_short: 'Пароль має містити щонайменше 6 символів.', logout: 'ВИЙТИ', save: 'ЗБЕРЕГТИ', saved: 'Збережено',
    my_orders: 'Мої замовлення', no_orders: 'Замовлень поки немає.', login_for_order: 'Є акаунт? Увійти або зареєструватися', pcs: 'шт.',
    desc_b01: 'Браслет “Серце” — елегантна прикраса, що поєднує в собі романтику та символіку. Сердечко уособлює любов, захист і внутрішню свободу, роблячи браслет не просто аксесуаром, а особистим талісманом. Легкий, акуратний і стильний — він легко доповнить повсякденний чи святковий образ і стане чудовим подарунком для близької людини.',
    desc_default: 'Елегантна прикраса, яка легко доповнить повсякденний чи святковий образ і стане чудовим подарунком для близької людини.'
  },
  en: {
    search: 'Search', find: 'Find', catalog: 'Catalog', cart_t: 'Cart', profile: 'Profile', favs_t: 'Favorites',
    view: 'VIEW', ny: 'New Year discounts -30%', categories: 'Categories', top: 'Top products',
    cat_bracelets: 'Bracelets', cat_rings: 'Rings', cat_earrings: 'Earrings', cat_pendants: 'Pendants',
    all: 'All products', search_res: 'Search results', nothing: 'Nothing found', favs_title: 'Favorites',
    reviews: 'reviews', uah: 'UAH', cm: 'cm', buy: 'BUY', desc_t: 'DESCRIPTION', sku: 'SKU',
    choose_size: 'Choose a size', cart_h: 'Cart', order: 'CHECKOUT', empty_cart: 'Your cart is empty...',
    empty_favs: 'You have no favorite products', remove: 'Remove', size: 'Size', pick: 'Select',
    need_size: 'Please select a size for the bracelet before checkout.',
    meet: 'Let’s get acquainted', name_ph: 'What should we call you?', phone_ph: 'Your phone number', email_ph: 'Your email',
    to_delivery: 'GO TO DELIVERY',
    delivery_h: 'Delivery', city: 'City', method: 'Delivery method',
    m_np_branch: 'Nova Poshta — to a branch', m_np_courier: 'Nova Poshta — courier', m_up_branch: 'Ukrposhta — to a branch',
    branch: 'Branch number', street: 'Street', house: 'House', flat: 'Apartment',
    payment: 'Payment', pay_cod: 'Cash on delivery', pay_card: 'Pay by card', comment: 'Order comment (optional)',
    your_order: 'Your order', total: 'Total', confirm: 'CONFIRM ORDER',
    done_h: 'Thank you for your order!', done_p: 'We will contact you shortly to confirm it.', order_no: 'Order #', home: 'BACK TO HOME',
    acc_h: 'My account', login_h: 'Log in', reg_h: 'Create account', acc_login: 'Log in', acc_register: 'Sign up',
    btn_login: 'LOG IN', btn_register: 'CREATE ACCOUNT', password: 'Password', password2: 'Repeat password',
    e_exists: 'An account with this email already exists.', e_cred: 'Wrong email or password.', e_match: 'Passwords do not match.',
    e_short: 'Password must be at least 6 characters.', logout: 'LOG OUT', save: 'SAVE', saved: 'Saved',
    my_orders: 'My orders', no_orders: 'No orders yet.', login_for_order: 'Have an account? Log in or sign up', pcs: 'pcs',
    desc_b01: 'The “Heart” bracelet is an elegant piece that combines romance and symbolism. The heart stands for love, protection and inner freedom, making the bracelet not just an accessory but a personal talisman. Light, neat and stylish, it easily completes an everyday or festive look and makes a wonderful gift for a loved one.',
    desc_default: 'An elegant piece of jewelry that easily completes an everyday or festive look and makes a wonderful gift for a loved one.'
  }
};
// Переклад назв товарів: "<Тип> “<Назва>”"
const TYPE_EN = { 'Браслет': 'Bracelet', 'Кільце': 'Ring', 'Сережки': 'Earrings', 'Підвіска': 'Pendant' };
const NAME_EN = { 'Серце': 'Heart', 'Перлина': 'Pearl', 'Хрест': 'Cross', 'Золото': 'Gold', 'Змія': 'Snake', 'Море': 'Sea', 'Сніг': 'Snow',
  'Краплі': 'Drops', 'Камінці': 'Stones', 'Листки': 'Leaves', 'Квітка': 'Flower', 'Срібне': 'Silver', 'Діамант': 'Diamond',
  'Корона': 'Crown', 'Біла': 'White', 'Індійське': 'Indian', 'Квіти': 'Flowers', 'Золоте': 'Golden', 'Ілюзія': 'Illusion' };

const getLang = () => (localStorage.getItem('limeko_lang') === 'en' ? 'en' : 'uk');
const t = k => I18N[getLang()][k] ?? k;
function productName(p) {
  if (getLang() === 'uk') return p.name;
  const m = p.name.match(/^(\S+) “(.+)”$/);
  return m ? `${TYPE_EN[m[1]] || m[1]} “${NAME_EN[m[2]] || m[2]}”` : p.name;
}
function applyStatic() {
  document.documentElement.lang = getLang();
  document.querySelectorAll('[data-i18n]').forEach(e => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => (e.placeholder = t(e.dataset.i18nPh)));
  document.querySelectorAll('[data-i18n-title]').forEach(e => (e.title = t(e.dataset.i18nTitle)));
  const pl = document.querySelector('.icons a[href="#/account"]');
  if (pl && typeof currentUser === 'function') pl.classList.toggle('in', !!currentUser());
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === getLang()));
}
