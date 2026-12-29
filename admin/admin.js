// Plan Play admin console. Every permission check happens in the database
// (admin_* RPCs); this page only signs in and calls them.
(function () {
  'use strict';

  const SUPABASE_URL = 'https://ykjklquukbscstckpjrk.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_jPT_8MEs_HFUxaQyf89qjQ_rVaRqOej';
  const PAGE_SIZE = 50;

  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      persistSession: true, autoRefreshToken: true, detectSessionInUrl: true,
      flowType: 'pkce', storageKey: 'planplay-admin-auth',
    },
  });

  const DIFFICULTIES = ['초급', '보통', '도전', '고급'];
  const GAME_TITLES = {
    slitherlink: '울타리 치기',
    attribute_set: '속성 세트',
    rectangle_count: '네모 세기',
    symmetry_puzzle: '대칭 퍼즐',
    target_sum_rectangles: '목표 합 네모',
    color_link: '컬러 링크',
    knight_tour: '기사의 여행',
    hexagon_sum: '헥사곤',
    balance_scale: '양팔 저울',
    lamp_grid: '등불 놓기',
    mental_rotation: '같은 모양 찾기',
    sliding_tiles: '숫자 밀기',
    largest_value: '가장 큰 값',
    next_picture: '다음 그림 고르기',
    picture_pairs: '같은 그림 짝',
    number_memory: '숫자 위치 기억',
    montage_memory: '몽타주 기억',
    secret_code: '비밀 코드',
    equation_fill: '등식 만들기',
  };
  // Taken off the app's catalogue, so no new challenges are made for them.
  // The title above stays, because the challenges already on record keep
  // showing their name. 네모 세기 went on 2026-12-19; see
  // docs/game-review-2026-12-19.
  const RETIRED_GAMES = ['rectangle_count'];
  // Played from a server board in duels only: a shared challenge can be
  // started again on the same board, and a solved 비밀 코드 then only needs
  // typing in. Not offered for new challenges.
  const DUEL_ONLY_GAMES = ['secret_code'];
  // Games whose boards come from the compiled app generator (challenge-gen.js).
  // Slitherlink keeps its own hand editor.
  const GEN = () => window.ChallengeGen || null;
  const DEFAULTS = {
    초급: { size: 5, area: 5, clues: 12 },
    보통: { size: 7, area: 10, clues: 26 },
    도전: { size: 8, area: 16, clues: 30 },
    고급: { size: 10, area: 24, clues: 40 },
  };

  const ERRORS = {
    authentication_required: '로그인이 필요합니다.',
    admin_required: '관리자 권한이 없는 계정입니다.',
    owner_required: '소유자(owner)만 할 수 있습니다.',
    invalid_page: '목록 요청 범위가 올바르지 않습니다.',
    user_not_found: '회원을 찾을 수 없습니다.',
    invalid_delta: '열쇠 수는 -1000~1000 사이, 0이 아니어야 합니다.',
    memo_required: '사유를 2자 이상 입력하세요.',
    insufficient_keys: '회수할 만큼 열쇠가 없습니다.',
    invalid_display_name: '닉네임은 1~32자여야 합니다.',
    invalid_ban_days: '정지 기간이 올바르지 않습니다.',
    cannot_target_self: '자기 자신에게는 할 수 없습니다.',
    cannot_target_admin: '관리자 계정에는 할 수 없습니다. 먼저 관리자에서 제외하세요.',
    score_not_found: '기록을 찾을 수 없습니다.',
    invalid_challenge_id: 'ID는 영문 소문자·숫자·_·-로 3~64자여야 합니다.',
    challenge_id_taken: '이미 있는 챌린지 ID입니다.',
    unsupported_game: '서버가 아직 이 게임의 채점을 지원하지 않습니다. DB 마이그레이션을 확인하세요.',
    answer_not_accepted: '정답 데이터가 이 판의 정답으로 채점되지 않습니다. 생성기를 확인하세요.',
    invalid_difficulty: '난이도가 올바르지 않습니다.',
    invalid_window: '기간이 올바르지 않습니다. 종료가 시작보다 뒤이고 지금보다 뒤여야 합니다.',
    invalid_title: '표시 이름은 60자 이하여야 합니다.',
    invalid_puzzle: '퍼즐 데이터 형식이 올바르지 않습니다.',
    invalid_puzzle_size: '보드 크기는 4~10이어야 합니다.',
    invalid_puzzle_clues: '단서 데이터가 올바르지 않습니다.',
    puzzle_has_no_clues: '단서를 하나 이상 공개해야 합니다.',
    invalid_answer: '정답 데이터가 올바르지 않습니다.',
    invalid_answer_edge: '정답 선분이 보드를 벗어났습니다.',
    answer_not_single_loop: '정답이 하나의 닫힌 고리가 아닙니다.',
    clue_mismatch: '단서 숫자가 정답과 맞지 않습니다.',
    challenge_not_found: '챌린지를 찾을 수 없습니다.',
    challenge_already_started: '이미 시작한 챌린지는 시작 시각을 바꿀 수 없습니다.',
    challenge_already_ended: '이미 끝난 챌린지는 종료 시각을 바꿀 수 없습니다.',
    challenge_has_plays: '플레이 기록이 있는 챌린지는 삭제할 수 없습니다. 대신 종료하세요.',
    invalid_reward_rules: '보상은 순위 1~100, 열쇠 1~1000개, 최대 20줄까지 정할 수 있습니다.',
    reward_ranks_overlap: '보상 순위 구간이 서로 겹칩니다.',
    rewards_already_settled: '이미 보상을 지급한 챌린지입니다.',
    challenge_not_ended: '챌린지가 끝난 뒤에 지급할 수 있습니다.',
    invalid_email: '이메일 형식이 올바르지 않습니다.',
    invalid_role: '역할이 올바르지 않습니다.',
    admin_not_found: '관리자 목록에 없는 이메일입니다.',
    invalid_platform: '플랫폼이 올바르지 않습니다.',
    invalid_version: '버전은 1.2.3 또는 1.2.3+4 형식으로 입력하세요.',
    min_above_latest: '최소 지원 버전은 최신 버전보다 높을 수 없습니다.',
    invalid_store_url: '스토어 주소는 https://, itms-apps://, market:// 로 시작해야 합니다.',
    invalid_rows: '올릴 판 목록 형식이 올바르지 않습니다.',
    too_many_rows: '한 번에 500판까지 올릴 수 있습니다.',
  };

  const state = { me: null, route: null };
  const app = document.getElementById('app');

  // ---------------------------------------------------------------------
  // DOM helpers. Text always goes in as text nodes, never as HTML.
  // ---------------------------------------------------------------------
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value == null || value === false) continue;
        if (key === 'class') el.className = value;
        else if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
        else if (key === 'value') el.value = value;
        else if (value === true) el.setAttribute(key, '');
        else el.setAttribute(key, value);
      }
    }
    append(el, children);
    return el;
  }
  function append(el, children) {
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...children) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value);
    }
    for (const child of children.flat()) {
      if (child == null) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }

  function toast(message, isError) {
    const el = h('div', { class: 'toast' + (isError ? ' error' : '') }, message);
    document.getElementById('toasts').append(el);
    setTimeout(() => el.remove(), isError ? 6000 : 3000);
  }

  function errorText(error) {
    const raw = (error && (error.message || error.error_description || error.msg)) || String(error);
    for (const [code, text] of Object.entries(ERRORS)) {
      if (raw.includes(code)) return text;
    }
    if (/Invalid login credentials/i.test(raw)) return '이메일 또는 비밀번호가 맞지 않습니다.';
    if (/Signups not allowed|User not found/i.test(raw)) return '가입된 계정이 없습니다. 앱에서 먼저 가입하세요.';
    if (/expired|invalid.*otp|Token has expired/i.test(raw)) return '코드가 틀렸거나 만료되었습니다.';
    if (/rate limit|security purposes/i.test(raw)) return '요청이 너무 잦습니다. 잠시 후 다시 시도하세요.';
    if (/Failed to fetch|NetworkError/i.test(raw)) return '서버에 연결할 수 없습니다.';
    return raw;
  }

  async function rpc(name, params) {
    const { data, error } = await sb.rpc(name, params || {});
    if (error) {
      if (/admin_required|JWT expired|authentication_required/.test(error.message || '')) {
        // Lost the session or the admin role: back to the sign-in screen.
        if (!/admin_required/.test(error.message || '') || state.me) {
          setTimeout(boot, 0);
        }
      }
      throw error;
    }
    return data;
  }

  // Runs an action, shows success or the translated error.
  async function act(button, work, success) {
    if (button) button.disabled = true;
    try {
      const result = await work();
      if (success) toast(success);
      return result;
    } catch (error) {
      toast(errorText(error), true);
      return undefined;
    } finally {
      if (button) button.disabled = false;
    }
  }

  // ---------------------------------------------------------------------
  // Formatting
  // ---------------------------------------------------------------------
  const dateFmt = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
  });
  function fmtDate(value) {
    if (!value) return '—';
    return dateFmt.format(new Date(value));
  }
  function fmtMs(ms) {
    if (ms == null) return '—';
    // Hundredths are cut, not rounded, like the app's ranking.
    const cs = Math.floor(ms / 10);
    const m = Math.floor(cs / 6000);
    const sec = Math.floor((cs % 6000) / 100);
    return m + ':' + String(sec).padStart(2, '0') + '.' + String(cs % 100).padStart(2, '0');
  }
  function fmtNum(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  let regionNames = null;
  try { regionNames = new Intl.DisplayNames(['ko'], { type: 'region' }); } catch (_) { /* 코드만 표시 */ }
  function countryLabel(code) {
    if (!code) return '미확인';
    let name = code;
    try { name = (regionNames && regionNames.of(code)) || code; } catch (_) { /* 모르는 코드 */ }
    return name === code ? code : name + ' (' + code + ')';
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function toLocalInput(value) {
    const d = new Date(value);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function fromLocalInput(text) {
    const d = new Date(text);
    return isNaN(d.getTime()) ? null : d;
  }
  function gameLabel(id, difficulty) {
    return (GAME_TITLES[id] || id) + (difficulty ? ' · ' + difficulty : '');
  }
  const STATUS_TEXT = { active: '진행 중', scheduled: '예정', ended: '종료' };
  function statusBadge(status) {
    return h('span', { class: 'badge ' + status }, STATUS_TEXT[status] || status);
  }
  const REASON_TEXT = {
    welcome: '가입 보상', daily: '일일 보상', ad: '광고 보상', guest_import: '게스트 이전',
    purchase: '구매', spend: '사용', refund: '환불', admin: '관리자 조정',
    challenge_reward: '챌린지 보상',
  };
  const ACTION_TEXT = {
    'keys.adjust': '열쇠 조정', 'user.profile': '프로필 수정', 'user.ban': '이용 정지',
    'user.unban': '정지 해제', 'user.delete': '계정 삭제', 'score.remove': '랭킹 기록 삭제',
    'nickname.reset': '닉네임 초기화', 'nickname.dismiss': '닉네임 신고 닫기',
    'challenge.create': '챌린지 생성', 'challenge.update': '챌린지 수정', 'challenge.delete': '챌린지 삭제',
    'challenge.rewards': '챌린지 보상 설정', 'challenge.settle': '챌린지 보상 지급', 'rewards.defaults': '기본 보상 설정',
    'admin.set': '관리자 지정', 'admin.remove': '관리자 제외',
    'app_release.update': '앱 버전 수정',
    'duel_pool.add': '도전장 퍼즐 추가',
  };

  function table(columns, rows, options) {
    const opts = options || {};
    if (!rows.length) return h('div', { class: 'empty' }, opts.empty || '내용이 없습니다.');
    return h('div', { class: 'table-wrap' },
      h('table', null,
        h('thead', null, h('tr', null, columns.map((c) => h('th', { class: c.num ? 'num' : null }, c.label)))),
        h('tbody', null, rows.map((row) => h('tr', {
          class: opts.onRow ? 'click' : null,
          onclick: opts.onRow ? () => opts.onRow(row) : null,
        }, columns.map((c) => h('td', { class: c.num ? 'num' : (c.class || null) }, c.render(row))))))));
  }

  // ---------------------------------------------------------------------
  // Dialog: ask for confirmation and optional inputs.
  // ---------------------------------------------------------------------
  function ask(options) {
    const dialog = document.getElementById('dialog');
    dialog.replaceChildren();
    return new Promise((resolve) => {
      const inputs = {};
      const form = h('form', { method: 'dialog' },
        h('h2', null, options.title),
        options.message ? h('p', null, options.message) : null,
        (options.fields || []).map((f) => {
          const input = f.type === 'select'
            ? h('select', { class: 'input' }, f.options.map((o) => h('option', { value: o.value }, o.label)))
            : f.type === 'textarea'
              ? h('textarea', { class: 'input', rows: 3, placeholder: f.placeholder || '' })
              : h('input', { class: 'input', type: f.type || 'text', placeholder: f.placeholder || '', step: f.step || null });
          if (f.value != null) input.value = f.value;
          inputs[f.name] = input;
          return h('label', { class: 'field' }, f.label, input);
        }),
        h('div', { class: 'row end' },
          h('button', { type: 'button', class: 'btn ghost', onclick: () => { dialog.close(); resolve(null); } }, '취소'),
          h('button', { type: 'submit', class: 'btn ' + (options.danger ? 'danger' : '') }, options.confirm || '확인')));
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const values = {};
        for (const [name, input] of Object.entries(inputs)) values[name] = input.value;
        if (options.validate) {
          const problem = options.validate(values);
          if (problem) { toast(problem, true); return; }
        }
        dialog.close();
        resolve(values);
      });
      dialog.addEventListener('cancel', () => resolve(null), { once: true });
      dialog.append(form);
      dialog.showModal();
      const first = form.querySelector('input, select, textarea');
      if (first) first.focus();
    });
  }

  // ---------------------------------------------------------------------
  // Sign-in
  // ---------------------------------------------------------------------
  // Google sign-in returns to this page with ?code=..., which the client
  // exchanges for a session on load (PKCE).
  function googleButton() {
    return h('button', {
      type: 'button', class: 'btn google',
      onclick: async (event) => {
        const button = event.currentTarget;
        button.disabled = true;
        const { error } = await sb.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: location.origin + location.pathname,
            queryParams: { prompt: 'select_account' },
          },
        });
        if (error) { toast(errorText(error), true); button.disabled = false; }
      },
    }, googleMark(), 'Google로 로그인');
  }
  function googleMark() {
    const svg = s('svg', { viewBox: '0 0 18 18', width: 18, height: 18, 'aria-hidden': 'true' });
    [['#4285F4', 'M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z'],
     ['#34A853', 'M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z'],
     ['#FBBC05', 'M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z'],
     ['#EA4335', 'M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z'],
    ].forEach(([fill, d]) => svg.append(s('path', { fill, d })));
    return svg;
  }

  function renderLogin(message) {
    let mode = 'password';
    let codeSentTo = null;
    const card = h('div', { class: 'card' });
    function draw() {
      const email = h('input', { class: 'input', type: 'email', autocomplete: 'username', required: true, placeholder: 'admin@example.com', value: codeSentTo || '' });
      const password = h('input', { class: 'input', type: 'password', autocomplete: 'current-password', required: true });
      const code = h('input', { class: 'input', inputmode: 'numeric', autocomplete: 'one-time-code', required: true, placeholder: '이메일로 받은 코드' });
      const submit = h('button', { class: 'btn lime', type: 'submit' }, mode === 'password' ? '로그인' : codeSentTo ? '코드 확인' : '코드 받기');
      const form = h('form', { class: 'grid' },
        h('label', { class: 'field' }, '이메일', email),
        mode === 'password' ? h('label', { class: 'field' }, '비밀번호', password) : null,
        mode === 'code' && codeSentTo ? h('label', { class: 'field' }, '확인 코드', code) : null,
        submit);
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        submit.disabled = true;
        try {
          if (mode === 'password') {
            const { error } = await sb.auth.signInWithPassword({ email: email.value.trim(), password: password.value });
            if (error) throw error;
            await boot();
          } else if (!codeSentTo) {
            const { error } = await sb.auth.signInWithOtp({ email: email.value.trim(), options: { shouldCreateUser: false } });
            if (error) throw error;
            codeSentTo = email.value.trim();
            toast('확인 코드를 보냈습니다.');
            draw();
          } else {
            const { error } = await sb.auth.verifyOtp({ email: codeSentTo, token: code.value.trim(), type: 'email' });
            if (error) throw error;
            await boot();
          }
        } catch (error) {
          toast(errorText(error), true);
        } finally {
          submit.disabled = false;
        }
      });
      card.replaceChildren();
      append(card, [
        h('div', { class: 'brand' }, h('img', { src: '../icon.png', alt: '' }),
          h('div', null, h('div', { class: 'muted small' }, 'Plan Play'), h('h1', null, '관리자 로그인'))),
        message ? h('div', { class: 'notice danger' }, message) : null,
        googleButton(),
        h('div', { class: 'divider' }, '또는 이메일로'),
        h('div', { class: 'tabs' },
          h('button', { type: 'button', class: mode === 'password' ? 'on' : null, onclick: () => { mode = 'password'; codeSentTo = null; draw(); } }, '비밀번호'),
          h('button', { type: 'button', class: mode === 'code' ? 'on' : null, onclick: () => { mode = 'code'; draw(); } }, '이메일 코드')),
        form,
        h('p', { class: 'muted small' }, '관리자로 지정된 이메일의 Google 계정 또는 앱 계정으로 로그인합니다. 다른 계정은 들어올 수 없습니다.')]);
      (mode === 'code' && codeSentTo ? code : email).focus();
    }
    app.replaceChildren(h('div', { class: 'login' }, card));
    draw();
  }

  async function signOut() {
    await sb.auth.signOut();
    state.me = null;
    renderLogin();
  }

  // ---------------------------------------------------------------------
  // Boot and routing
  // ---------------------------------------------------------------------
  // Error or leftover code from the Google redirect, read once on load.
  const returnError = (() => {
    const params = new URLSearchParams(location.search + '&' + location.hash.replace(/^#/, ''));
    return params.get('error_description') || params.get('error') || null;
  })();
  let returnErrorShown = false;

  async function boot() {
    const { data } = await sb.auth.getSession();
    if (location.search) history.replaceState(null, '', location.pathname + (location.hash.startsWith('#/') ? location.hash : ''));
    if (!data.session && returnError && !returnErrorShown) {
      returnErrorShown = true;
      state.me = null;
      renderLogin('Google 로그인에 실패했습니다: ' + returnError);
      return;
    }
    if (!data.session) { state.me = null; renderLogin(); return; }
    try {
      state.me = await sb.rpc('admin_me').then(({ data: me, error }) => { if (error) throw error; return me; });
    } catch (error) {
      const text = errorText(error);
      await sb.auth.signOut();
      state.me = null;
      renderLogin(text);
      return;
    }
    route();
  }

  const NAV = [
    ['dashboard', '대시보드'],
    ['challenges', '챌린지'],
    ['duel-pool', '도전장 퍼즐'],
    ['users', '가입자'],
    ['reports', '닉네임 신고'],
    ['purchases', '결제 내역'],
    ['releases', '앱 버전'],
    ['admins', '관리자'],
    ['audit', '활동 기록'],
  ];

  function shell(section, content) {
    const me = state.me;
    app.replaceChildren(h('div', { class: 'shell' },
      h('nav', { class: 'side' },
        h('div', { class: 'brand' }, h('img', { src: '../icon.png', alt: '' }),
          h('div', null, h('small', null, 'ADMIN'), h('strong', null, 'Plan Play'))),
        NAV.map(([key, label]) => h('a', { href: '#/' + key, class: section === key ? 'active' : null }, label)),
        h('div', { class: 'who' },
          h('div', null, me.email), h('div', null, me.role === 'owner' ? '소유자' : '관리자'),
          h('button', { class: 'btn secondary small', onclick: signOut }, '로그아웃'))),
      h('main', { class: 'main' }, content)));
  }

  function loading(section, title) {
    shell(section, [h('div', { class: 'page-head' }, h('h1', null, title)), h('p', { class: 'muted' }, '불러오는 중…')]);
  }

  async function route() {
    if (!state.me) return;
    const parts = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
    const [section, arg] = parts;
    state.route = location.hash;
    try {
      if (section === 'challenges' && arg === 'new' && parts[2] === 'slitherlink') await pageNewChallenge();
      else if (section === 'challenges' && arg === 'new' && parts[2]) await pageNewGeneratedChallenge(decodeURIComponent(parts[2]));
      else if (section === 'challenges' && arg === 'new') await pageChooseGame();
      else if (section === 'challenges' && arg) await pageChallenge(decodeURIComponent(arg));
      else if (section === 'challenges') await pageChallenges();
      else if (section === 'duel-pool') await pageDuelPool();
      else if (section === 'users' && arg) await pageUser(decodeURIComponent(arg));
      else if (section === 'users') await pageUsers();
      else if (section === 'purchases') await pagePurchases();
      else if (section === 'releases') await pageReleases();
      else if (section === 'admins') await pageAdmins();
      else if (section === 'audit') await pageAudit();
      else if (section === 'reports') await pageReports();
      else await pageDashboard();
    } catch (error) {
      shell(section, [h('div', { class: 'notice danger' }, errorText(error))]);
    }
  }
  window.addEventListener('hashchange', route);
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  // ---------------------------------------------------------------------
  // Dashboard
  // ---------------------------------------------------------------------
  async function pageDashboard() {
    loading('dashboard', '대시보드');
    const d = await rpc('admin_dashboard');
    const stat = (label, value, note) => h('div', { class: 'stat' }, h('small', null, label), h('strong', null, value), note ? h('span', null, note) : null);
    const max = Math.max(1, ...d.signups_14d.map((x) => x.count));
    shell('dashboard', [
      h('div', { class: 'page-head' }, h('h1', null, '대시보드'),
        h('a', { class: 'btn lime', href: '#/challenges/new' }, '+ 새 챌린지')),
      h('div', { class: 'stats' },
        stat('전체 가입자', fmtNum(d.users_total), '오늘 +' + fmtNum(d.users_today)),
        stat('최근 7일 가입', fmtNum(d.users_7d)),
        stat('최근 7일 로그인', fmtNum(d.active_7d)),
        stat('랭킹 참여자', fmtNum(d.ranking_participants)),
        stat('이용 정지', fmtNum(d.banned)),
        stat('진행 중 챌린지', fmtNum(d.challenges_active), '예정 ' + fmtNum(d.challenges_scheduled)),
        stat('7일 챌린지 시도', fmtNum(d.attempts_7d), '성공 ' + fmtNum(d.accepted_7d)),
        stat('보유 열쇠 합계', fmtNum(d.keys_outstanding), '유료 ' + fmtNum(d.paid_keys_outstanding)),
        stat('30일 결제', fmtNum(d.purchases_30d) + '건', '열쇠 ' + fmtNum(d.purchased_keys_30d) + ' · 환불 ' + fmtNum(d.refunds_30d))),
      h('div', { class: 'card' }, h('h2', null, '최근 14일 가입 (KST)'),
        h('div', { class: 'bars' }, d.signups_14d.map((x) => h('div', { class: 'bar', title: x.day + ': ' + x.count },
          h('b', null, x.count),
          h('i', { style: 'height:' + Math.round((x.count / max) * 100) + '%' }),
          h('span', null, x.day.slice(5).replace('-', '/')))))),
    ]);
  }

  // ---------------------------------------------------------------------
  // Challenges
  // ---------------------------------------------------------------------
  function puzzleSummary(c) {
    const p = c.puzzle_data || {};
    if (c.game_id !== 'slitherlink') {
      const gen = GEN();
      return (gen && gen.summary(c.game_id, JSON.stringify(p))) || '—';
    }
    const clues = (p.clues || []).filter((x) => x != null).length;
    return p.size ? p.size + '×' + p.size + ' · 단서 ' + clues : '—';
  }

  // ----- Key rewards -----
  function rankRange(r) {
    return r.rank_from === r.rank_to ? r.rank_from + '위' : r.rank_from + '~' + r.rank_to + '위';
  }
  function rewardSummary(rules) {
    if (!rules || !rules.length) return '없음';
    return rules.map((r) => rankRange(r) + ' ' + fmtNum(r.keys) + '개').join(', ');
  }

  // Editable list of rank ranges and keys. getRules() returns the rules or
  // throws an Error with a message for the admin.
  function rewardEditor(initial) {
    const rowsHolder = h('div', { class: 'reward-rows' });
    const numberInput = (value, max) => h('input', { class: 'input', type: 'number', min: 1, max, step: 1, value: value == null ? '' : value });
    function addRow(rule) {
      const from = numberInput(rule ? rule.rank_from : '', 100);
      const to = numberInput(rule ? rule.rank_to : '', 100);
      const keys = numberInput(rule ? rule.keys : '', 1000);
      // Typing a start rank fills an empty end rank with the same rank.
      from.addEventListener('change', () => { if (!to.value) to.value = from.value; });
      const row = h('div', { class: 'reward-row' },
        from, h('span', { class: 'muted' }, '~'), to, h('span', { class: 'muted' }, '위'),
        keys, h('span', { class: 'muted' }, '개'),
        h('button', { type: 'button', class: 'btn ghost small', onclick: () => row.remove() }, '삭제'));
      row.read = () => ({ rank_from: Number(from.value), rank_to: Number(to.value || from.value), keys: Number(keys.value) });
      rowsHolder.append(row);
    }
    (initial && initial.length ? initial : []).forEach(addRow);
    const element = h('div', null, rowsHolder,
      h('button', { type: 'button', class: 'btn ghost small', onclick: () => {
        const rows = [...rowsHolder.children].map((r) => r.read());
        const next = rows.reduce((m, r) => Math.max(m, r.rank_to || 0), 0) + 1;
        addRow(next <= 100 ? { rank_from: next, rank_to: next, keys: '' } : null);
      } }, '+ 순위 추가'));
    function getRules() {
      const rules = [...rowsHolder.children].map((r) => r.read())
        .sort((a, b) => a.rank_from - b.rank_from);
      let prev = 0;
      for (const r of rules) {
        const ints = [r.rank_from, r.rank_to, r.keys].every((n) => Number.isInteger(n));
        if (!ints || r.rank_from < 1 || r.rank_to > 100 || r.rank_to < r.rank_from) throw new Error('순위는 1~100위, 끝 순위는 시작 순위 이상이어야 합니다.');
        if (r.keys < 1 || r.keys > 1000) throw new Error('열쇠는 1~1000개로 입력하세요.');
        if (r.rank_from <= prev) throw new Error(rankRange(r) + ' 구간이 앞 구간과 겹칩니다.');
        prev = r.rank_to;
      }
      if (rules.length > 20) throw new Error('보상은 최대 20줄입니다.');
      return rules;
    }
    return { element, getRules };
  }

  async function saveRewards(button, rpcName, args, editor, success) {
    let rules;
    try { rules = editor.getRules(); } catch (error) { toast(error.message, true); return false; }
    return act(button, () => rpc(rpcName, Object.assign({}, args, { p_rules: rules })).then(() => true), success);
  }

  async function pageChallenges() {
    loading('challenges', '챌린지');
    const [list, defaults] = await Promise.all([
      rpc('admin_list_challenges'),
      rpc('admin_get_reward_defaults'),
    ]);
    const defaultsEditor = rewardEditor(defaults);
    shell('challenges', [
      h('div', { class: 'page-head' }, h('h1', null, '챌린지'),
        h('a', { class: 'btn lime', href: '#/challenges/new' }, '+ 새 챌린지')),
      h('div', { class: 'notice' }, '앱의 랭킹 탭에는 지금 진행 중인 챌린지만 보입니다(최대 20개). 같은 게임·난이도가 동시에 여러 개 열리면 앱에서는 이름이 같게 보이니 기간을 겹치지 않게 두세요.'),
      h('div', { class: 'card' }, table([
        { label: '상태', render: (c) => statusBadge(c.status) },
        { label: '챌린지', render: (c) => [h('div', null, c.title || gameLabel(c.game_id, c.difficulty)), h('div', { class: 'mono muted' }, c.id)] },
        { label: '게임', render: (c) => gameLabel(c.game_id, c.difficulty), class: 'nowrap' },
        { label: '보드', render: puzzleSummary, class: 'nowrap' },
        { label: '기간', render: (c) => [h('div', { class: 'nowrap' }, fmtDate(c.starts_at)), h('div', { class: 'nowrap muted' }, '~ ' + fmtDate(c.ends_at))] },
        { label: '참가자', num: true, render: (c) => fmtNum(c.players) },
        { label: '시도/성공', num: true, render: (c) => fmtNum(c.attempts) + ' / ' + fmtNum(c.accepted) },
        { label: '최고 기록', num: true, render: (c) => fmtMs(c.best_ms) },
        { label: '열쇠 보상', render: (c) => [
          h('div', { class: 'small' }, rewardSummary(c.rewards)),
          c.rewards_settled_at ? h('span', { class: 'badge' }, '지급 완료') : null,
        ] },
      ], list, { empty: '챌린지가 없습니다.', onRow: (c) => go('#/challenges/' + encodeURIComponent(c.id)) })),
      h('div', { class: 'card' }, h('h2', null, '기본 열쇠 보상'),
        h('p', { class: 'muted small' }, '새로 만드는 챌린지에 이 보상이 들어갑니다. 챌린지마다 상세 화면에서 따로 바꿀 수 있고, 이미 만든 챌린지는 바뀌지 않습니다. 챌린지가 끝나면 앱 전체 랭킹 순위대로 자동 지급됩니다(5분 간격).'),
        defaultsEditor.element,
        h('div', { class: 'row', style: 'margin-top:12px' },
          h('button', { class: 'btn', onclick: async (e) => {
            if (await saveRewards(e.currentTarget, 'admin_set_reward_defaults', {}, defaultsEditor, '기본 보상을 저장했습니다.')) route();
          } }, '기본 보상 저장'))),
    ]);
  }

  function boardSvg(size, clues, edges, options) {
    const opts = options || {};
    const cell = 40, pad = 14, W = size * cell + pad * 2;
    const svg = s('svg', { viewBox: '0 0 ' + W + ' ' + W, class: opts.class || 'board', role: 'img', 'aria-label': size + '×' + size + ' 보드' });
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inside = opts.cells && opts.cells.has(Slither.cellKey(r, c));
        svg.append(s('rect', {
          x: pad + c * cell, y: pad + r * cell, width: cell, height: cell,
          class: 'cell' + (inside ? ' in' : ''),
          onclick: opts.onCell ? () => opts.onCell(r, c) : null,
        }));
      }
    }
    for (let i = 0; i <= size; i++) {
      svg.append(s('line', { x1: pad, y1: pad + i * cell, x2: pad + size * cell, y2: pad + i * cell, class: 'grid-line' }));
      svg.append(s('line', { x1: pad + i * cell, y1: pad, x2: pad + i * cell, y2: pad + size * cell, class: 'grid-line' }));
    }
    for (const key of edges || []) {
      const [k, rs, cs] = key.split('-');
      const r = Number(rs), c = Number(cs);
      const x = pad + c * cell, y = pad + r * cell;
      svg.append(k === 'h'
        ? s('line', { x1: x, y1: y, x2: x + cell, y2: y, class: 'loop' })
        : s('line', { x1: x, y1: y, x2: x, y2: y + cell, class: 'loop' }));
    }
    for (let r = 0; r <= size; r++) {
      for (let c = 0; c <= size; c++) svg.append(s('circle', { cx: pad + c * cell, cy: pad + r * cell, r: 2.6, class: 'dot' }));
    }
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const shown = clues[r * size + c];
        const ghost = opts.ghostClues ? opts.ghostClues[r * size + c] : null;
        if (shown == null && ghost == null) continue;
        svg.append(s('text', {
          x: pad + c * cell + cell / 2, y: pad + r * cell + cell / 2 + 1,
          class: 'clue' + (shown == null ? ' hidden' : ''), 'font-size': 20,
        }, String(shown == null ? ghost : shown)));
      }
    }
    return svg;
  }

  async function pageChallenge(id) {
    loading('challenges', '챌린지');
    const [list, scores, rewards] = await Promise.all([
      rpc('admin_list_challenges'),
      rpc('admin_challenge_scores', { p_id: id, p_limit: 200 }),
      rpc('admin_challenge_rewards', { p_id: id }),
    ]);
    const c = list.find((x) => x.id === id);
    if (!c) throw new Error('challenge_not_found');
    const p = c.puzzle_data;
    let showAnswer = false;
    const boardHolder = h('div');
    function drawBoard() {
      if (c.game_id === 'slitherlink') {
        boardHolder.replaceChildren(boardSvg(p.size, p.clues, showAnswer ? c.answer_data.solution_edges : []));
      } else {
        boardHolder.replaceChildren(genPreview(c.game_id, p, showAnswer ? c.answer_data : null));
      }
    }
    drawBoard();

    const title = h('input', { class: 'input', value: c.title || '', maxlength: 60, placeholder: gameLabel(c.game_id, c.difficulty) });
    const starts = h('input', { class: 'input', type: 'datetime-local', value: toLocalInput(c.starts_at), disabled: c.status !== 'scheduled' });
    const ends = h('input', { class: 'input', type: 'datetime-local', value: toLocalInput(c.ends_at), disabled: c.status === 'ended' });

    async function save(button, endsAt) {
      const startDate = c.status === 'scheduled' ? fromLocalInput(starts.value) : new Date(c.starts_at);
      const endDate = endsAt || (c.status === 'ended' ? new Date(c.ends_at) : fromLocalInput(ends.value));
      if (!startDate || !endDate) { toast('날짜를 확인하세요.', true); return; }
      const done = await act(button, () => rpc('admin_update_challenge', {
        p_id: c.id, p_title: title.value.trim() || null,
        p_starts_at: startDate.toISOString(), p_ends_at: endDate.toISOString(),
      }).then(() => true), endsAt ? '챌린지를 종료했습니다.' : '저장했습니다.');
      if (done) route();
    }

    const actions = h('div', { class: 'row' },
      h('button', { class: 'btn', onclick: (e) => save(e.currentTarget) }, '저장'),
      c.status === 'active' ? h('button', {
        class: 'btn secondary', onclick: async (e) => {
          const button = e.currentTarget;
          const ok = await ask({ title: '지금 종료할까요?', message: '종료하면 더 이상 도전할 수 없고, 앱 랭킹 탭에서도 사라집니다. 기록은 남습니다.', confirm: '종료', danger: true });
          if (ok) save(button, new Date());
        },
      }, '지금 종료') : null,
      c.attempts === 0 && c.players === 0 ? h('button', {
        class: 'btn danger', onclick: async (e) => {
          const button = e.currentTarget;
          const ok = await ask({ title: '챌린지를 삭제할까요?', message: c.id + ' 챌린지를 영구히 지웁니다.', confirm: '삭제', danger: true });
          if (!ok) return;
          const done = await act(button, () => rpc('admin_delete_challenge', { p_id: c.id }).then(() => true), '삭제했습니다.');
          if (done) go('#/challenges');
        },
      }, '삭제') : null);

    shell('challenges', [
      h('div', { class: 'crumb' }, h('a', { href: '#/challenges' }, '챌린지'), ' / ', c.id),
      h('div', { class: 'page-head' }, h('h1', null, c.title || gameLabel(c.game_id, c.difficulty)), statusBadge(c.status)),
      h('div', { class: 'editor' },
        h('div', { class: 'card' }, boardHolder,
          h('label', { class: 'row small', style: 'margin-top:10px' },
            h('input', { type: 'checkbox', onchange: (e) => { showAnswer = e.target.checked; drawBoard(); } }),
            c.game_id === 'slitherlink' ? '정답 고리 보기' : '정답 보기')),
        h('div', null,
          h('div', { class: 'card' }, h('h2', null, '정보'),
            h('dl', { class: 'kv' },
              h('dt', null, 'ID'), h('dd', { class: 'mono' }, c.id),
              h('dt', null, '게임'), h('dd', null, gameLabel(c.game_id, c.difficulty)),
              h('dt', null, '보드'), h('dd', null, puzzleSummary(c)),
              h('dt', null, '버전'), h('dd', null, '규칙 ' + c.rules_version + ' · 퍼즐 ' + c.puzzle_version),
              h('dt', null, '만든 시각'), h('dd', null, fmtDate(c.created_at)),
              h('dt', null, '참가자'), h('dd', null, fmtNum(c.players) + '명 · 시도 ' + fmtNum(c.attempts) + ' · 성공 ' + fmtNum(c.accepted)))),
          h('div', { class: 'card' }, h('h2', null, '기간과 이름'),
            h('div', { class: 'form-grid' },
              h('label', { class: 'field wide' }, '표시 이름 (관리자용)', title),
              h('label', { class: 'field' }, '시작', starts),
              h('label', { class: 'field' }, '종료', ends)),
            h('p', { class: 'muted small' }, '보드는 만든 뒤 바꿀 수 없습니다. 시작한 챌린지는 시작 시각을, 끝난 챌린지는 종료 시각을 바꿀 수 없습니다.'),
            actions))),
      rewardsCard(c, rewards),
      h('div', { class: 'card' }, h('h2', null, '기록 (' + scores.length + ')'),
        h('p', { class: 'muted small' }, '랭킹 비공개 회원의 기록도 함께 보입니다. 앱 전체 랭킹에는 랭킹 참여·공개 프로필인 회원만 나옵니다.'),
        table([
          { label: '순위', num: true, render: (r) => r.rank },
          { label: '회원', render: (r) => [h('a', { href: '#/users/' + r.user_id }, r.display_name || '—'), h('div', { class: 'muted small' }, r.email || '')] },
          { label: '공개', render: (r) => r.leaderboard_opt_in && r.public_profile ? h('span', { class: 'badge' }, '전체 공개') : r.leaderboard_opt_in ? h('span', { class: 'badge warn' }, '친구만') : h('span', { class: 'badge ended' }, '미참여') },
          { label: '기록', num: true, render: (r) => fmtMs(r.elapsed_ms) },
          { label: '실수', num: true, render: (r) => r.mistakes },
          { label: '달성', render: (r) => fmtDate(r.achieved_at), class: 'nowrap' },
          { label: '', render: (r) => h('button', { class: 'btn ghost small', onclick: (e) => removeScore(e.currentTarget, r.user_id, c.id) }, '기록 삭제') },
        ], scores, { empty: '아직 기록이 없습니다.' })),
    ]);
  }

  function rewardsCard(c, rewards) {
    if (rewards.settled_at) {
      return h('div', { class: 'card' }, h('h2', null, '열쇠 보상'),
        h('div', { class: 'notice ok' }, fmtDate(rewards.settled_at) + '에 지급했습니다. 보상: ' + rewardSummary(rewards.rules)),
        table([
          { label: '순위', num: true, render: (r) => r.rank },
          { label: '회원', render: (r) => [h('a', { href: '#/users/' + r.user_id }, r.display_name || '—'), h('div', { class: 'muted small' }, r.email || '')] },
          { label: '기록', num: true, render: (r) => fmtMs(r.elapsed_ms) },
          { label: '열쇠', num: true, render: (r) => fmtNum(r.keys) + '개' },
        ], rewards.payouts, { empty: '받을 회원이 없었습니다.' }));
    }
    const editor = rewardEditor(rewards.rules);
    return h('div', { class: 'card' }, h('h2', null, '열쇠 보상'),
      h('p', { class: 'muted small' }, '챌린지가 끝나면 앱 전체 랭킹(랭킹 참여·공개 프로필) 순위대로 열쇠를 줍니다. 이용 정지 회원은 건너뛰고 다음 회원이 그 순위를 받습니다. 지급 전까지 바꿀 수 있습니다.'),
      editor.element,
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('button', { class: 'btn', onclick: async (e) => {
          if (await saveRewards(e.currentTarget, 'admin_set_challenge_rewards', { p_id: c.id }, editor, '보상을 저장했습니다.')) route();
        } }, '보상 저장'),
        c.status === 'ended' ? h('button', { class: 'btn lime', onclick: async (e) => {
          const button = e.currentTarget;
          const ok = await ask({ title: '지금 지급할까요?', message: '저장된 보상(' + rewardSummary(rewards.rules) + ')을 지금 순위대로 지급합니다. 지급은 한 번만 할 수 있습니다.', confirm: '지급' });
          if (!ok) return;
          const result = await act(button, () => rpc('admin_settle_challenge_rewards', { p_id: c.id }));
          if (result) { toast(fmtNum(result.paid) + '명에게 지급했습니다.'); route(); }
        } }, '지금 지급') : null));
  }

  async function removeScore(button, userId, challengeId) {
    const values = await ask({
      title: '랭킹 기록을 삭제할까요?', message: '이 회원의 ' + challengeId + ' 최고 기록을 지웁니다. 회원은 다시 도전할 수 있습니다.',
      fields: [{ name: 'reason', label: '사유', placeholder: '예: 비정상 기록' }],
      confirm: '삭제', danger: true,
      validate: (v) => v.reason.trim().length < 2 ? '사유를 입력하세요.' : null,
    });
    if (!values) return;
    const done = await act(button, () => rpc('admin_remove_score', { p_user_id: userId, p_challenge_id: challengeId, p_reason: values.reason.trim() }).then(() => true), '기록을 삭제했습니다.');
    if (done) route();
  }

  // ----- New challenge editor -----
  let worker = null;
  let jobSeq = 0;
  function runWorker(job, onProgress) {
    if (!worker) worker = new Worker('slither-worker.js?v=20261211a');
    const id = ++jobSeq;
    return new Promise((resolve, reject) => {
      const listener = (event) => {
        const msg = event.data;
        if (msg.id !== id) return;
        if (msg.progress != null) { if (onProgress) onProgress(msg.progress); return; }
        worker.removeEventListener('message', listener);
        if (msg.ok) resolve(msg); else reject(new Error(msg.error));
      };
      worker.addEventListener('message', listener);
      worker.postMessage(Object.assign({ id }, job));
    });
  }
  function resetWorker() {
    if (worker) worker.terminate();
    worker = null;
  }

  async function pageNewChallenge() {
    const now = new Date();
    now.setSeconds(0, 0);
    const today = now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate());
    const ed = {
      difficulty: '초급',
      size: 5,
      cells: new Set(),
      clues: [], // visible clues (null = hidden)
      mode: 'area',
      verified: null, // { signature, unique, timedOut, ms }
      busy: false,
      seed: Math.floor(Math.random() * 1e9),
    };

    const idInput = h('input', { class: 'input mono', value: 'slitherlink_' + today + '_beginner' });
    let idTouched = false;
    idInput.addEventListener('input', () => { idTouched = true; });
    const titleInput = h('input', { class: 'input', maxlength: 60, placeholder: '예: 12월 2주차 주간 챌린지' });
    const diffSelect = h('select', { class: 'input' }, DIFFICULTIES.map((d) => h('option', { value: d }, d)));
    const sizeSelect = h('select', { class: 'input' }, [4, 5, 6, 7, 8, 9, 10].map((n) => h('option', { value: n }, n + '×' + n)));
    sizeSelect.value = '5';
    const startsInput = h('input', { class: 'input', type: 'datetime-local', value: toLocalInput(now) });
    const endsInput = h('input', { class: 'input', type: 'datetime-local', value: toLocalInput(new Date(now.getTime() + 7 * 86400000)) });
    const targetInput = h('input', { class: 'input', type: 'number', min: 1, max: 100, value: DEFAULTS['초급'].clues });

    const boardHolder = h('div');
    const checks = h('ul', { class: 'checks' });
    const progress = h('div', { class: 'muted small' });
    const createButton = h('button', { class: 'btn lime', onclick: create }, '챌린지 만들기');
    const modeArea = h('button', { type: 'button', onclick: () => setMode('area') }, '고리 영역');
    const modeClue = h('button', { type: 'button', onclick: () => setMode('clue') }, '단서 공개');
    const toolButtons = [];
    function tool(label, handler, cls) {
      const b = h('button', { class: 'btn ' + (cls || 'secondary') + ' small', type: 'button', onclick: handler }, label);
      toolButtons.push(b);
      return b;
    }

    diffSelect.addEventListener('change', () => {
      ed.difficulty = diffSelect.value;
      const d = DEFAULTS[ed.difficulty];
      sizeSelect.value = String(d.size);
      targetInput.value = d.clues;
      if (!idTouched) idInput.value = 'slitherlink_' + today + '_' + DIFF_SLUG[ed.difficulty];
      setSize(d.size);
    });
    sizeSelect.addEventListener('change', () => setSize(Number(sizeSelect.value)));

    function loopEdges() { return Slither.edgesFromCells(ed.size, ed.cells); }
    function signature() { return ed.size + '|' + [...ed.cells].sort().join(';') + '|' + JSON.stringify(ed.clues); }

    function setSize(n) {
      ed.size = n;
      ed.cells = new Set();
      ed.clues = new Array(n * n).fill(null);
      ed.verified = null;
      draw();
    }
    function setMode(mode) { ed.mode = mode; draw(); }

    function onCell(r, c) {
      if (ed.busy) return;
      const key = Slither.cellKey(r, c);
      if (ed.mode === 'area') {
        if (ed.cells.has(key)) ed.cells.delete(key); else ed.cells.add(key);
        // Visible clues follow the new loop; hidden ones stay hidden.
        const full = Slither.fullClues(ed.size, loopEdges());
        ed.clues = ed.clues.map((v, i) => (v == null ? null : full[i]));
      } else {
        const i = r * ed.size + c;
        const full = Slither.fullClues(ed.size, loopEdges());
        ed.clues[i] = ed.clues[i] == null ? full[i] : null;
      }
      ed.verified = null;
      draw();
    }

    function generate() {
      const d = DEFAULTS[ed.difficulty];
      const random = Slither.rng(ed.seed++);
      const n = ed.size;
      const area = Math.min(n * n - 2, Math.round(d.area * (n * n) / (d.size * d.size)) + Math.floor(random() * 6));
      ed.cells = Slither.growShape(n, Math.max(1, area), random);
      const full = Slither.fullClues(n, loopEdges());
      // Beginner boards skip zeros like the app's own beginner stages.
      ed.clues = full.map((v) => (ed.difficulty === '초급' && v === 0 ? null : v));
      ed.verified = null;
      draw();
    }

    function showAll() {
      ed.clues = Slither.fullClues(ed.size, loopEdges());
      ed.verified = null;
      draw();
    }

    async function verify() {
      if (!Slither.isSingleLoop(ed.size, loopEdges())) { toast('먼저 하나의 고리를 만드세요.', true); return; }
      const sig = signature();
      setBusy(true, '유일한 정답인지 확인하는 중…');
      try {
        const msg = await runWorker({ type: 'check', size: ed.size, clues: ed.clues, timeoutMs: 20000 });
        const r = msg.result;
        let unique = r.count === 1 && !r.timedOut;
        if (unique) {
          // The single solution must be the loop we drew.
          const mine = [...loopEdges()].sort().join();
          unique = r.solution.slice().sort().join() === mine;
        }
        ed.verified = { signature: sig, unique, timedOut: r.timedOut, count: r.count, ms: msg.ms };
      } catch (error) {
        toast('확인 중 오류: ' + error.message, true);
      } finally {
        setBusy(false);
      }
    }

    async function reduce() {
      if (!Slither.isSingleLoop(ed.size, loopEdges())) { toast('먼저 하나의 고리를 만드세요.', true); return; }
      const target = Math.max(1, Number(targetInput.value) || 1);
      setBusy(true, '단서를 줄이는 중…');
      try {
        const start = await runWorker({ type: 'check', size: ed.size, clues: ed.clues, timeoutMs: 20000 });
        if (start.result.count !== 1 || start.result.timedOut) {
          toast('지금 단서로는 정답이 하나로 정해지지 않습니다. 단서를 더 공개한 뒤 줄이세요.', true);
          return;
        }
        const msg = await runWorker(
          { type: 'reduce', size: ed.size, clues: ed.clues, target, seed: ed.seed++ },
          (visible) => { progress.textContent = '단서를 줄이는 중… 남은 단서 ' + visible + '개'; });
        ed.clues = msg.result.clues;
        ed.verified = null;
      } catch (error) {
        toast('오류: ' + error.message, true);
      } finally {
        setBusy(false);
      }
      await verify();
    }

    function cancel() {
      resetWorker();
      setBusy(false);
      toast('계산을 멈췄습니다.');
    }

    function setBusy(busy, text) {
      ed.busy = busy;
      progress.textContent = busy ? text || '' : '';
      draw();
    }

    function draw() {
      const n = ed.size;
      const edges = loopEdges();
      const full = Slither.fullClues(n, edges);
      const singleLoop = Slither.isSingleLoop(n, edges);
      boardHolder.replaceChildren(boardSvg(n, ed.clues, singleLoop || ed.cells.size ? [...edges] : [], {
        cells: ed.cells, onCell, ghostClues: ed.mode === 'clue' && ed.cells.size ? full : null,
      }));
      modeArea.className = ed.mode === 'area' ? 'on' : '';
      modeClue.className = ed.mode === 'clue' ? 'on' : '';

      const visible = ed.clues.filter((v) => v != null).length;
      const v = ed.verified && ed.verified.signature === signature() ? ed.verified : null;
      const item = (cls, text) => h('li', { class: cls }, text);
      checks.replaceChildren(
        item(singleLoop ? 'ok' : 'bad', singleLoop ? '하나의 닫힌 고리 (선분 ' + edges.size + '개)' : ed.cells.size ? '고리가 끊기거나 구멍이 있습니다. 칸을 이어서 하나의 덩어리로 만드세요.' : '고리 영역을 칠하거나 자동 생성하세요.'),
        item(visible ? 'ok' : 'bad', '공개한 단서 ' + visible + '개 / ' + n * n + '칸'),
        !v ? item(ed.busy ? 'wait' : '', '정답 유일성: 확인 전')
          : v.unique ? item('ok', '정답이 하나뿐입니다 (' + (v.ms / 1000).toFixed(1) + '초)')
            : v.timedOut ? item('bad', '시간 안에 판정하지 못했습니다. 단서를 더 공개하세요.')
              : item('bad', v.count === 0 ? '풀 수 없는 퍼즐입니다.' : '정답이 둘 이상입니다. 단서를 더 공개하세요.'));
      for (const b of toolButtons) b.disabled = ed.busy;
      diffSelect.disabled = ed.busy;
      sizeSelect.disabled = ed.busy;
      createButton.disabled = ed.busy || !(singleLoop && visible && v && v.unique);
    }

    async function create() {
      const edges = [...loopEdges()].sort();
      const v = ed.verified;
      if (!v || v.signature !== signature() || !v.unique) { toast('정답 유일성 확인을 먼저 하세요.', true); return; }
      const startsAt = fromLocalInput(startsInput.value);
      const endsAt = fromLocalInput(endsInput.value);
      if (!startsAt || !endsAt || endsAt <= startsAt) { toast('기간을 확인하세요.', true); return; }
      const ok = await ask({
        title: '챌린지를 만들까요?',
        message: gameLabel('slitherlink', ed.difficulty) + ' · ' + ed.size + '×' + ed.size + ' · ' + fmtDate(startsAt) + ' ~ ' + fmtDate(endsAt) + '. 만든 뒤에는 보드를 바꿀 수 없습니다.',
        confirm: '만들기',
      });
      if (!ok) return;
      const done = await act(createButton, () => rpc('admin_create_challenge', {
        p_id: idInput.value.trim(),
        p_game_id: 'slitherlink',
        p_difficulty: ed.difficulty,
        p_starts_at: startsAt.toISOString(),
        p_ends_at: endsAt.toISOString(),
        p_puzzle_data: { size: ed.size, clues: ed.clues },
        p_answer_data: { solution_edges: edges },
        p_title: titleInput.value.trim() || null,
      }).then(() => true), '챌린지를 만들었습니다.');
      if (done) go('#/challenges/' + encodeURIComponent(idInput.value.trim()));
    }

    shell('challenges', [
      h('div', { class: 'crumb' }, h('a', { href: '#/challenges' }, '챌린지'), ' / ', h('a', { href: '#/challenges/new' }, '새 챌린지'), ' / 울타리 치기'),
      h('div', { class: 'page-head' }, h('h1', null, '새 챌린지 — 울타리 치기')),
      h('div', { class: 'card' },
        h('div', { class: 'form-grid' },
          h('label', { class: 'field' }, '챌린지 ID', idInput),
          h('label', { class: 'field' }, '표시 이름 (관리자용, 선택)', titleInput),
          h('label', { class: 'field' }, '난이도', diffSelect),
          h('label', { class: 'field' }, '보드 크기', sizeSelect),
          h('label', { class: 'field' }, '시작 (내 시간대)', startsInput),
          h('label', { class: 'field' }, '종료 (내 시간대)', endsInput))),
      h('div', { class: 'editor' },
        h('div', { class: 'card' }, boardHolder),
        h('div', { class: 'card board-tools' },
          h('div', { class: 'row' }, h('div', { class: 'mode' }, modeArea, modeClue)),
          h('p', { class: 'muted small', style: 'margin:0' },
            '고리 영역: 칸을 눌러 고리 안쪽을 칠합니다. 칠한 칸들의 테두리가 정답 고리가 됩니다. ',
            '단서 공개: 칸을 눌러 숫자를 보이거나 숨깁니다(흐린 숫자는 숨겨진 단서).'),
          h('div', { class: 'row' },
            tool('자동 생성', generate, 'lime'),
            tool('단서 모두 공개', showAll),
            tool('비우기', () => setSize(ed.size), 'ghost')),
          h('div', { class: 'row' },
            h('label', { class: 'field', style: 'width:120px' }, '목표 단서 수', targetInput),
            h('div', { style: 'align-self:flex-end' }, tool('유일하게 남기며 단서 줄이기', reduce))),
          h('div', { class: 'row' },
            tool('정답 유일성 확인', verify),
            h('button', { class: 'btn ghost small', type: 'button', onclick: cancel }, '계산 멈추기')),
          progress,
          checks,
          h('div', { class: 'notice warn small' }, '서버는 제출한 고리가 정답과 정확히 같은지만 봅니다. 정답이 둘 이상인 보드는 다른 정답을 낸 회원을 실패 처리하므로, 유일성이 확인된 보드만 만들 수 있습니다.'),
          h('div', { class: 'row end' }, createButton))),
    ]);
    setSize(ed.size);
    setMode('area');
  }


  // ----- Game picker and generated boards (every game but slitherlink) -----
  const DIFF_SLUG = { 초급: 'beginner', 보통: 'normal', 도전: 'challenge', 고급: 'advanced' };

  function svgImage(svgText, label) {
    if (!svgText) return h('div', { class: 'notice warn' }, '미리보기를 그리지 못했습니다.');
    return h('img', {
      class: 'board preview', alt: label || '보드 미리보기',
      src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText),
    });
  }

  function genPreview(game, puzzle, answer) {
    const gen = GEN();
    if (!gen) return h('div', { class: 'notice warn' }, '생성기(challenge-gen.js)를 불러오지 못했습니다.');
    return svgImage(gen.preview(game, JSON.stringify(puzzle), answer ? JSON.stringify(answer) : null), GAME_TITLES[game]);
  }

  // ---------------------------------------------------------------------
  // Friend-duel puzzle pool (docs/friend-duels.md, section 2)
  // ---------------------------------------------------------------------
  // Same list as duelGames in tool/duel_pool_test.dart. rectangle_count has
  // too few distinct boards for duels. slitherlink boards come from the same
  // generator here; its shared challenges still use the editor.
  const DUEL_GAMES = ['attribute_set', 'balance_scale', 'color_link', 'equation_fill', 'hexagon_sum',
    'knight_tour', 'lamp_grid', 'largest_value', 'mental_rotation', 'montage_memory', 'next_picture', 'number_memory', 'picture_pairs', 'secret_code', 'slitherlink', 'sliding_tiles', 'symmetry_puzzle', 'target_sum_rectangles'];
  const DUEL_TARGET = 200;
  const DUEL_LOW = 50;

  // Sorted-key JSON, so the same board made twice is caught before upload.
  function canonicalJson(value) {
    if (Array.isArray(value)) return '[' + value.map(canonicalJson).join(',') + ']';
    if (value && typeof value === 'object') {
      return '{' + Object.keys(value).sort().map((k) => JSON.stringify(k) + ':' + canonicalJson(value[k])).join(',') + '}';
    }
    return JSON.stringify(value);
  }

  async function pageDuelPool() {
    loading('duel-pool', '도전장 퍼즐');
    const stock = await rpc('admin_duel_pool_stock') || [];
    const gen = GEN();
    const byKey = {};
    for (const row of stock) byKey[row.game_id + '|' + row.difficulty] = row;
    const rows = [];
    for (const game of DUEL_GAMES) {
      for (const difficulty of DIFFICULTIES) {
        rows.push(Object.assign({ game_id: game, difficulty, active: 0, unused: 0, retired: 0 },
          byKey[game + '|' + difficulty] || {}));
      }
    }
    const low = rows.filter((r) => r.unused < DUEL_LOW);

    const gameSelect = h('select', { class: 'input' },
      h('option', { value: '' }, '모든 게임'),
      DUEL_GAMES.map((g) => h('option', { value: g }, GAME_TITLES[g] || g)));
    const diffSelect = h('select', { class: 'input' },
      h('option', { value: '' }, '모든 난이도'),
      DIFFICULTIES.map((d) => h('option', { value: d }, d)));
    const targetInput = h('input', { class: 'input mono', type: 'number', min: 1, max: 1000, value: DUEL_TARGET });
    const fillButton = h('button', { class: 'btn lime', onclick: fill }, '목표까지 채우기');
    const progress = h('p', { class: 'muted small' });

    // Boards still needed per game and difficulty to reach the target
    // (counting boards in the pool that are not retired).
    function plan(target) {
      return rows.filter((r) => (!gameSelect.value || r.game_id === gameSelect.value) &&
        (!diffSelect.value || r.difficulty === diffSelect.value))
        .map((r) => ({ game: r.game_id, difficulty: r.difficulty, need: Math.max(0, target - r.active) }))
        .filter((p) => p.need > 0);
    }

    // Runs the generator for one game and difficulty, a few boards per tick
    // so the page stays responsive.
    function generateBoards(game, difficulty, need) {
      return new Promise((resolve) => {
        const seen = new Set();
        const out = [];
        let seed = 1 + Math.floor(Math.random() * 2000000000);
        let tries = 0;
        const maxTries = need * 20;
        function step() {
          const until = Date.now() + 40;
          while (out.length < need && tries < maxTries && Date.now() < until) {
            tries++;
            try {
              const draft = JSON.parse(gen.generate(game, difficulty, seed++));
              if (draft.error) continue;
              const key = canonicalJson(draft.puzzle);
              if (seen.has(key)) continue;
              seen.add(key);
              out.push({ game_id: game, difficulty, puzzle_data: draft.puzzle, answer_data: draft.answer });
            } catch (_) { /* counted as a try */ }
          }
          progress.textContent = gameLabel(game, difficulty) + ' 생성 중… ' + out.length + ' / ' + need;
          if (out.length < need && tries < maxTries) setTimeout(step, 0); else resolve(out);
        }
        step();
      });
    }

    async function fill() {
      if (!gen) { toast('생성기(challenge-gen.js)를 불러오지 못했습니다. 새로고침해 보세요.', true); return; }
      const target = Math.trunc(Number(targetInput.value));
      if (!(target >= 1 && target <= 1000)) { toast('목표는 1~1000판입니다.', true); return; }
      const jobs = plan(target);
      const total = jobs.reduce((sum, j) => sum + j.need, 0);
      if (!total) { toast('이미 목표만큼 있습니다.'); return; }
      const ok = await ask({
        title: '도전장 퍼즐을 채울까요?',
        message: jobs.length + '개 묶음에 ' + fmtNum(total) + '판을 만들어 올립니다. 서버가 판마다 형식과 정답을 다시 검사합니다. 올린 판은 지울 수 없고 사용 중지만 할 수 있습니다.',
        confirm: '채우기',
      });
      if (!ok) return;
      fillButton.disabled = gameSelect.disabled = diffSelect.disabled = targetInput.disabled = true;
      let added = 0;
      let duplicates = 0;
      const failures = [];
      try {
        for (const job of jobs) {
          const boards = await generateBoards(job.game, job.difficulty, job.need);
          for (let i = 0; i < boards.length; i += 200) {
            progress.textContent = gameLabel(job.game, job.difficulty) + ' 올리는 중… ' + Math.min(i + 200, boards.length) + ' / ' + boards.length;
            const result = await rpc('admin_add_duel_puzzles', { p_rows: boards.slice(i, i + 200) });
            added += result.added;
            for (const r of result.rejected) {
              if (r.reason === 'duplicate') duplicates++;
              else failures.push(gameLabel(job.game, job.difficulty) + ': ' + errorText({ message: r.reason }));
            }
          }
        }
        progress.textContent = '';
        toast(fmtNum(added) + '판을 추가했습니다.' + (duplicates ? ' 이미 있던 판 ' + fmtNum(duplicates) + '개는 건너뛰었습니다.' : ''));
        if (failures.length) toast('서버가 거절한 판 ' + failures.length + '개: ' + failures.slice(0, 3).join(' / '), true);
        await pageDuelPool();
      } catch (error) {
        progress.textContent = '';
        toast(errorText(error) + (added ? ' (그 전까지 ' + fmtNum(added) + '판 추가됨)' : ''), true);
        fillButton.disabled = gameSelect.disabled = diffSelect.disabled = targetInput.disabled = false;
      }
    }

    shell('duel-pool', [
      h('div', { class: 'page-head' }, h('h1', null, '도전장 퍼즐')),
      h('p', { class: 'muted' },
        '친구 도전장은 이 풀에서 두 사람 모두 본 적 없는 판을 고릅니다. ' +
        '남은 판(아직 어떤 도전장에도 쓰이지 않은 판)이 ' + DUEL_LOW + '판 아래면 채우세요.'),
      low.length ? h('div', { class: 'notice danger' }, '남은 판이 ' + DUEL_LOW + '판 아래인 묶음 ' + low.length + '개') : null,
      h('div', { class: 'card' },
        h('h2', null, '채우기'),
        h('div', { class: 'form-grid' },
          h('label', { class: 'field' }, '게임', gameSelect),
          h('label', { class: 'field' }, '난이도', diffSelect),
          h('label', { class: 'field' }, '목표 판 수 (묶음마다)', targetInput)),
        h('div', { class: 'row', style: 'margin-top:12px' }, fillButton),
        progress),
      h('div', { class: 'card' },
        h('h2', null, '재고'),
        table([
          { label: '게임', render: (r) => GAME_TITLES[r.game_id] || r.game_id },
          { label: '난이도', render: (r) => r.difficulty },
          { label: '사용 가능', num: true, render: (r) => fmtNum(r.active) },
          { label: '남은 판', num: true, render: (r) => r.unused < DUEL_LOW ? h('b', { class: 'danger-text' }, fmtNum(r.unused)) : fmtNum(r.unused) },
          { label: '사용 중지', num: true, render: (r) => fmtNum(r.retired) },
        ], rows)),
    ]);
  }

  async function pageChooseGame() {
    loading('challenges', '새 챌린지');
    let supported = [];
    let supportError = null;
    try { supported = await rpc('admin_ranked_games') || []; } catch (error) { supported = ['slitherlink']; supportError = error; }
    const gen = GEN();
    const generated = gen ? Array.from(gen.games) : [];
    const ids = ['slitherlink', ...Object.keys(GAME_TITLES).filter((g) => g !== 'slitherlink' && !RETIRED_GAMES.includes(g) && !DUEL_ONLY_GAMES.includes(g))];
    const card = (id) => {
      const serverOk = supported.includes(id);
      const clientOk = id === 'slitherlink' || generated.includes(id);
      const ok = serverOk && clientOk;
      const note = ok ? (id === 'slitherlink' ? '직접 편집·유일해 검사' : '자동 생성')
        : !serverOk ? '서버 채점 미지원' : '생성기 없음';
      return h(ok ? 'a' : 'div', { class: 'game-pick' + (ok ? '' : ' off'), href: ok ? '#/challenges/new/' + id : null },
        h('strong', null, GAME_TITLES[id] || id), h('span', { class: 'muted small' }, note));
    };
    shell('challenges', [
      h('div', { class: 'crumb' }, h('a', { href: '#/challenges' }, '챌린지'), ' / 새 챌린지'),
      h('div', { class: 'page-head' }, h('h1', null, '새 챌린지 — 게임 고르기')),
      supportError ? h('div', { class: 'notice danger' },
        '서버에서 지원 게임 목록을 받지 못해 울타리 치기만 켰습니다: ' + errorText(supportError)) : null,
      h('div', { class: 'notice' }, '앱 새 버전(여러 게임 챌린지 지원)부터 울타리 치기 외 게임의 챌린지가 랭킹 탭에 보입니다. 예전 버전 앱에는 울타리 치기 챌린지만 보입니다.'),
      h('div', { class: 'game-grid' }, ids.map(card)),
    ]);
  }

  async function pageNewGeneratedChallenge(game) {
    const gen = GEN();
    if (!GAME_TITLES[game] || game === 'slitherlink') throw new Error('unsupported_game');
    if (!gen || !Array.from(gen.games).includes(game)) {
      shell('challenges', [h('div', { class: 'notice danger' }, '생성기(challenge-gen.js)를 불러오지 못했습니다. 새로고침해 보세요.')]);
      return;
    }
    const title = GAME_TITLES[game];
    const now = new Date();
    now.setSeconds(0, 0);
    const today = now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate());
    const randomSeed = () => 1 + Math.floor(Math.random() * 2147483000);
    const ed = { difficulty: '초급', seed: randomSeed(), draft: null, showAnswer: true };

    const idInput = h('input', { class: 'input mono', value: game + '_' + today + '_beginner' });
    let idTouched = false;
    idInput.addEventListener('input', () => { idTouched = true; });
    const titleInput = h('input', { class: 'input', maxlength: 60, placeholder: '예: 12월 2주차 주간 챌린지' });
    const diffSelect = h('select', { class: 'input' }, DIFFICULTIES.map((d) => h('option', { value: d }, d)));
    const seedInput = h('input', { class: 'input mono', type: 'number', min: 1, max: 2147483647, value: ed.seed });
    const startsInput = h('input', { class: 'input', type: 'datetime-local', value: toLocalInput(now) });
    const endsInput = h('input', { class: 'input', type: 'datetime-local', value: toLocalInput(new Date(now.getTime() + 7 * 86400000)) });
    const boardHolder = h('div');
    const info = h('ul', { class: 'checks' });
    const answerToggle = h('input', { type: 'checkbox', checked: true, onchange: (e) => { ed.showAnswer = e.target.checked; drawPreview(); } });
    const createButton = h('button', { class: 'btn lime', onclick: create }, '챌린지 만들기');
    const generateButton = h('button', { class: 'btn secondary small', type: 'button', onclick: () => generate() }, '이 시드로 생성');
    const rerollButton = h('button', { class: 'btn lime small', type: 'button', onclick: () => { seedInput.value = randomSeed(); generate(); } }, '다른 판');

    diffSelect.addEventListener('change', () => {
      ed.difficulty = diffSelect.value;
      if (!idTouched) idInput.value = game + '_' + today + '_' + DIFF_SLUG[ed.difficulty];
      generate();
    });

    function drawPreview() {
      const d = ed.draft;
      if (!d) { boardHolder.replaceChildren(h('p', { class: 'muted' }, '판을 생성하세요.')); return; }
      boardHolder.replaceChildren(ed.showAnswer && d.svg ? svgImage(d.svg, title) : genPreview(game, d.puzzle, ed.showAnswer ? d.answer : null));
    }

    function draw() {
      drawPreview();
      const d = ed.draft;
      const item = (cls, text) => h('li', { class: cls }, text);
      info.replaceChildren();
      append(info, [
        d ? item('ok', d.summary || '생성 완료') : item('', '아직 생성 전'),
        d ? item('', '시드 ' + d.seed + ' · ' + ed.difficulty) : null,
        item('', '만들 때 서버가 판 형식과 정답이 맞는지 다시 검사합니다.'),
      ]);
      createButton.disabled = !d;
    }

    function generate() {
      const seed = Math.trunc(Number(seedInput.value));
      if (!(seed >= 1 && seed <= 2147483647)) { toast('시드는 1 이상의 정수여야 합니다.', true); return; }
      generateButton.disabled = rerollButton.disabled = true;
      ed.draft = null;
      boardHolder.replaceChildren(h('p', { class: 'muted' }, '생성 중…'));
      // Let the page paint "생성 중" before the (synchronous) generator runs.
      setTimeout(() => {
        try {
          const result = JSON.parse(gen.generate(game, ed.difficulty, seed));
          if (result.error) throw new Error(result.error);
          ed.draft = Object.assign(result, { seed });
        } catch (error) {
          toast('생성 실패: ' + (error.message || error), true);
        } finally {
          generateButton.disabled = rerollButton.disabled = false;
          draw();
        }
      }, 30);
    }

    async function create() {
      const d = ed.draft;
      if (!d) return;
      const startsAt = fromLocalInput(startsInput.value);
      const endsAt = fromLocalInput(endsInput.value);
      if (!startsAt || !endsAt || endsAt <= startsAt) { toast('기간을 확인하세요.', true); return; }
      const ok = await ask({
        title: '챌린지를 만들까요?',
        message: gameLabel(game, ed.difficulty) + ' · ' + (d.summary || '') + ' · ' + fmtDate(startsAt) + ' ~ ' + fmtDate(endsAt) + '. 만든 뒤에는 보드를 바꿀 수 없습니다.',
        confirm: '만들기',
      });
      if (!ok) return;
      const id = idInput.value.trim();
      const done = await act(createButton, () => rpc('admin_create_challenge', {
        p_id: id,
        p_game_id: game,
        p_difficulty: ed.difficulty,
        p_starts_at: startsAt.toISOString(),
        p_ends_at: endsAt.toISOString(),
        p_puzzle_data: d.puzzle,
        p_answer_data: d.answer,
        p_title: titleInput.value.trim() || null,
      }).then(() => true), '챌린지를 만들었습니다.');
      if (done) go('#/challenges/' + encodeURIComponent(id));
    }

    shell('challenges', [
      h('div', { class: 'crumb' }, h('a', { href: '#/challenges' }, '챌린지'), ' / ', h('a', { href: '#/challenges/new' }, '새 챌린지'), ' / ' + title),
      h('div', { class: 'page-head' }, h('h1', null, '새 챌린지 — ' + title)),
      h('div', { class: 'card' },
        h('div', { class: 'form-grid' },
          h('label', { class: 'field' }, '챌린지 ID', idInput),
          h('label', { class: 'field' }, '표시 이름 (선택)', titleInput),
          h('label', { class: 'field' }, '난이도', diffSelect),
          h('label', { class: 'field' }, '시드', seedInput),
          h('label', { class: 'field' }, '시작 (내 시간대)', startsInput),
          h('label', { class: 'field' }, '종료 (내 시간대)', endsInput))),
      h('div', { class: 'editor' },
        h('div', { class: 'card' }, boardHolder,
          h('label', { class: 'row small', style: 'margin-top:10px' }, answerToggle, '정답 보기')),
        h('div', { class: 'card board-tools' },
          h('p', { class: 'muted small', style: 'margin:0' },
            '앱과 같은 생성 규칙으로 판을 만듭니다. 같은 게임·난이도·시드는 항상 같은 판이 나옵니다. ',
            '마음에 들 때까지 "다른 판"을 누르세요.'),
          h('div', { class: 'row' }, rerollButton, generateButton),
          info,
          h('div', { class: 'row end' }, createButton))),
    ]);
    draw();
    generate();
  }

  // ---------------------------------------------------------------------
  // Members
  // ---------------------------------------------------------------------
  const usersView = { query: '', offset: 0 };

  function userState(u) {
    return [
      u.admin_role ? h('span', { class: 'badge owner' }, u.admin_role === 'owner' ? '소유자' : '관리자') : null,
      u.banned_until ? h('span', { class: 'badge danger' }, '정지') : null,
      u.email_confirmed === false ? h('span', { class: 'badge warn' }, '미인증') : null,
    ];
  }

  async function pageUsers() {
    loading('users', '가입자');
    const [data, geo] = await Promise.all([
      rpc('admin_list_users', { p_query: usersView.query || null, p_limit: PAGE_SIZE, p_offset: usersView.offset }),
      // 국가 마이그레이션을 적용하기 전에도 가입자 목록은 열려야 합니다.
      rpc('admin_member_countries').catch(() => null),
    ]);
    const search = h('input', { class: 'input', type: 'search', placeholder: '이메일, 닉네임, 회원 ID', value: usersView.query, style: 'min-width:260px' });
    const form = h('form', { class: 'row' }, search, h('button', { class: 'btn', type: 'submit' }, '검색'));
    form.addEventListener('submit', (e) => { e.preventDefault(); usersView.query = search.value.trim(); usersView.offset = 0; route(); });
    const from = data.total ? usersView.offset + 1 : 0;
    const to = usersView.offset + data.rows.length;
    shell('users', [
      h('div', { class: 'page-head' }, h('h1', null, '가입자'), form),
      geo ? h('div', { class: 'card' }, h('h2', null, '국가별 가입자'),
        h('div', { class: 'row' },
          geo.countries.map((c) => h('span', { class: 'badge' }, countryLabel(c.country) + ' ' + fmtNum(c.count) + '명')),
          h('span', { class: 'badge ended' }, '미확인 ' + fmtNum(geo.unknown) + '명')),
        h('p', { class: 'muted small' }, new Date(geo.starts_at) > new Date()
          ? fmtDate(geo.starts_at) + '부터 기록합니다.'
          : '가입 국가가 아니라 최근 접속 국가입니다. VPN을 쓰면 다를 수 있고, 기록을 시작한 뒤 접속하지 않은 회원은 미확인입니다.')) : null,
      h('div', { class: 'card' },
        h('div', { class: 'row', style: 'margin-bottom:8px' },
          h('span', { class: 'muted small' }, '총 ' + fmtNum(data.total) + '명' + (data.total ? ' · ' + from + '–' + to : '')),
          h('span', { class: 'spacer' }),
          h('button', { class: 'btn ghost small', disabled: usersView.offset === 0, onclick: () => { usersView.offset = Math.max(0, usersView.offset - PAGE_SIZE); route(); } }, '이전'),
          h('button', { class: 'btn ghost small', disabled: to >= data.total, onclick: () => { usersView.offset += PAGE_SIZE; route(); } }, '다음')),
        table([
          { label: '이메일', render: (u) => [h('div', null, u.email || '(이메일 없음)'), h('div', { class: 'row' }, userState(u))] },
          { label: '닉네임', render: (u) => u.display_name || '—', class: 'nowrap' },
          { label: '국가', render: (u) => countryLabel(u.country), class: 'nowrap' },
          { label: '가입', render: (u) => fmtDate(u.created_at), class: 'nowrap' },
          { label: '최근 로그인', render: (u) => fmtDate(u.last_sign_in_at), class: 'nowrap' },
          { label: '랭킹', render: (u) => u.leaderboard_opt_in ? (u.public_profile ? '전체 공개' : '친구만') : '—', class: 'nowrap' },
          { label: '열쇠', num: true, render: (u) => fmtNum(u.balance) + (u.paid_balance ? ' (유료 ' + fmtNum(u.paid_balance) + ')' : '') },
          { label: '기록', num: true, render: (u) => fmtNum(u.score_count) },
        ], data.rows, { empty: '검색 결과가 없습니다.', onRow: (u) => go('#/users/' + u.user_id) })),
    ]);
  }

  async function pageUser(userId) {
    loading('users', '회원');
    const u = await rpc('admin_get_user', { p_user_id: userId });
    const isSelf = u.user_id === state.me.user_id;
    const protectedUser = isSelf || !!u.admin_role;
    const reload = () => route();

    async function adjustKeys(button) {
      const values = await ask({
        title: '열쇠 조정', message: '지급은 양수, 회수는 음수로 입력하세요. 현재 ' + fmtNum(u.balance) + '개.',
        fields: [
          { name: 'delta', label: '열쇠 수', type: 'number', value: '5', step: 1 },
          { name: 'memo', label: '사유 (활동 기록에 남습니다)', placeholder: '예: 오류 보상' },
        ],
        confirm: '적용',
        validate: (v) => {
          const n = Number(v.delta);
          if (!Number.isInteger(n) || n === 0 || Math.abs(n) > 1000) return '열쇠 수는 -1000~1000 사이 정수(0 제외)입니다.';
          if (v.memo.trim().length < 2) return '사유를 입력하세요.';
          return null;
        },
      });
      if (!values) return;
      const result = await act(button, () => rpc('admin_adjust_keys', { p_user_id: u.user_id, p_delta: Number(values.delta), p_memo: values.memo.trim() }));
      if (result) { toast('열쇠 잔액: ' + fmtNum(result.balance) + '개'); reload(); }
    }

    async function editName(button) {
      const values = await ask({
        title: '닉네임 변경', fields: [{ name: 'name', label: '새 닉네임 (1~32자)', value: u.display_name || '' }], confirm: '변경',
        validate: (v) => { const t = v.name.trim(); return t.length < 1 || t.length > 32 ? '1~32자로 입력하세요.' : null; },
      });
      if (!values) return;
      const done = await act(button, () => rpc('admin_update_profile', { p_user_id: u.user_id, p_display_name: values.name.trim() }).then(() => true), '닉네임을 바꿨습니다.');
      if (done) reload();
    }

    async function hideFromGlobal(button) {
      const ok = await ask({ title: '전체 랭킹에서 숨길까요?', message: '공개 프로필을 끕니다. 친구 랭킹에는 계속 보입니다. 회원이 앱에서 다시 켤 수 있습니다.', confirm: '숨기기' });
      if (!ok) return;
      const done = await act(button, () => rpc('admin_update_profile', { p_user_id: u.user_id, p_public_profile: false }).then(() => true), '전체 랭킹에서 숨겼습니다.');
      if (done) reload();
    }

    async function ban(button) {
      const values = await ask({
        title: '이용 정지', message: '정지하면 로그인이 풀리고 기간이 끝날 때까지 다시 로그인할 수 없습니다.',
        fields: [
          { name: 'days', label: '기간', type: 'select', options: [
            { value: '1', label: '1일' }, { value: '7', label: '7일' }, { value: '30', label: '30일' },
            { value: '365', label: '1년' }, { value: '-1', label: '영구' }] },
          { name: 'reason', label: '사유', placeholder: '예: 부정 기록' },
        ],
        confirm: '정지', danger: true,
        validate: (v) => v.reason.trim().length < 2 ? '사유를 입력하세요.' : null,
      });
      if (!values) return;
      const done = await act(button, () => rpc('admin_set_ban', { p_user_id: u.user_id, p_days: Number(values.days), p_reason: values.reason.trim() }).then(() => true), '이용을 정지했습니다.');
      if (done) reload();
    }

    async function unban(button) {
      const ok = await ask({ title: '정지를 해제할까요?', confirm: '해제' });
      if (!ok) return;
      const done = await act(button, () => rpc('admin_set_ban', { p_user_id: u.user_id, p_days: 0, p_reason: null }).then(() => true), '정지를 해제했습니다.');
      if (done) reload();
    }

    async function remove(button) {
      const values = await ask({
        title: '계정을 삭제할까요?',
        message: '회원의 프로필, 랭킹 기록, 친구, 동기화 기록, 열쇠가 모두 영구히 지워지고 되돌릴 수 없습니다. 결제 영수증 기록만 법정 보관을 위해 남습니다. 확인을 위해 이메일을 그대로 입력하세요.',
        fields: [
          { name: 'email', label: '이메일 확인', placeholder: u.email || '' },
          { name: 'reason', label: '사유' },
        ],
        confirm: '영구 삭제', danger: true,
        validate: (v) => v.email.trim().toLowerCase() !== String(u.email || '').toLowerCase() ? '이메일이 일치하지 않습니다.' : v.reason.trim().length < 2 ? '사유를 입력하세요.' : null,
      });
      if (!values) return;
      const done = await act(button, () => rpc('admin_delete_user', { p_user_id: u.user_id, p_reason: values.reason.trim() }).then(() => true), '계정을 삭제했습니다.');
      if (done) go('#/users');
    }

    shell('users', [
      h('div', { class: 'crumb' }, h('a', { href: '#/users' }, '가입자'), ' / ', u.email || u.user_id),
      h('div', { class: 'page-head' }, h('h1', null, u.display_name || u.email || '회원'), userState({ ...u, email_confirmed: !!u.email_confirmed_at })),
      u.banned_until ? h('div', { class: 'notice danger' }, fmtDate(u.banned_until) + '까지 이용 정지 상태입니다.') : null,
      h('div', { class: 'grid two' },
        h('div', { class: 'card' }, h('h2', null, '계정'),
          h('dl', { class: 'kv' },
            h('dt', null, '이메일'), h('dd', null, u.email || '—'),
            h('dt', null, '회원 ID'), h('dd', { class: 'mono' }, u.user_id),
            h('dt', null, '닉네임'), h('dd', null, u.display_name || '—'),
            h('dt', null, '가입'), h('dd', null, fmtDate(u.created_at)),
            h('dt', null, '이메일 인증'), h('dd', null, fmtDate(u.email_confirmed_at)),
            h('dt', null, '최근 로그인'), h('dd', null, fmtDate(u.last_sign_in_at)),
            h('dt', null, '최근 접속 국가'), h('dd', null, countryLabel(u.country) + (u.country_seen_at ? ' · ' + fmtDate(u.country_seen_at) + ' 확인' : '')),
            h('dt', null, '랭킹'), h('dd', null, u.leaderboard_opt_in ? (u.public_profile ? '참여 · 전체 공개' : '참여 · 친구만') : '미참여'),
            h('dt', null, '친구'), h('dd', null, fmtNum(u.friend_count) + '명'),
            h('dt', null, '동기화 기록'), h('dd', null, fmtNum(u.personal_attempt_count) + '건'))),
        h('div', { class: 'card' }, h('h2', null, '관리'),
          h('div', { class: 'stats', style: 'grid-template-columns:1fr 1fr' },
            h('div', { class: 'stat', style: 'background:var(--canvas)' }, h('small', null, '열쇠'), h('strong', null, fmtNum(u.balance))),
            h('div', { class: 'stat', style: 'background:var(--canvas)' }, h('small', null, '그중 유료'), h('strong', null, fmtNum(u.paid_balance)))),
          h('div', { class: 'row' },
            h('button', { class: 'btn', onclick: (e) => adjustKeys(e.currentTarget) }, '열쇠 지급·회수'),
            h('button', { class: 'btn secondary', onclick: (e) => editName(e.currentTarget) }, '닉네임 변경'),
            u.public_profile ? h('button', { class: 'btn secondary', onclick: (e) => hideFromGlobal(e.currentTarget) }, '전체 랭킹에서 숨기기') : null),
          h('h3', null, '제재'),
          protectedUser ? h('p', { class: 'muted small' }, isSelf ? '내 계정은 정지·삭제할 수 없습니다.' : '관리자 계정은 정지·삭제할 수 없습니다. 먼저 관리자에서 제외하세요.')
            : h('div', { class: 'row' },
              u.banned_until
                ? h('button', { class: 'btn secondary', onclick: (e) => unban(e.currentTarget) }, '정지 해제')
                : h('button', { class: 'btn danger', onclick: (e) => ban(e.currentTarget) }, '이용 정지'),
              h('button', { class: 'btn ghost', onclick: (e) => remove(e.currentTarget) }, '계정 삭제')))),
      h('div', { class: 'card' }, h('h2', null, '랭킹 기록'),
        table([
          { label: '챌린지', render: (r) => [h('a', { href: '#/challenges/' + encodeURIComponent(r.challenge_id) }, r.title || gameLabel(r.game_id, r.difficulty)), h('div', { class: 'mono muted' }, r.challenge_id)] },
          { label: '기록', num: true, render: (r) => fmtMs(r.elapsed_ms) },
          { label: '실수', num: true, render: (r) => r.mistakes },
          { label: '달성', render: (r) => fmtDate(r.achieved_at), class: 'nowrap' },
          { label: '', render: (r) => h('button', { class: 'btn ghost small', onclick: (e) => removeScore(e.currentTarget, u.user_id, r.challenge_id) }, '기록 삭제') },
        ], u.scores, { empty: '랭킹 기록이 없습니다.' })),
      h('div', { class: 'grid two' },
        h('div', { class: 'card' }, h('h2', null, '최근 챌린지 시도'),
          table([
            { label: '챌린지', render: (r) => h('span', { class: 'mono' }, r.challenge_id) },
            { label: '결과', render: (r) => r.status },
            { label: '시작', render: (r) => fmtDate(r.started_at), class: 'nowrap' },
          ], u.attempts, { empty: '시도가 없습니다.' })),
        h('div', { class: 'card' }, h('h2', null, '열쇠 원장 (최근 50건)'),
          table([
            { label: '시각', render: (r) => fmtDate(r.created_at), class: 'nowrap' },
            { label: '내용', render: (r) => REASON_TEXT[r.reason] || r.reason },
            { label: '변동', num: true, render: (r) => (r.delta > 0 ? '+' : '') + r.delta },
          ], u.ledger, { empty: '서버 원장 기록이 없습니다. 게스트 지갑은 기기에만 있습니다.' }))),
      h('div', { class: 'card' }, h('h2', null, '결제'),
        table([
          { label: '스토어', render: (r) => r.store === 'play' ? 'Google Play' : 'App Store' },
          { label: '상품', render: (r) => r.product_id || '—' },
          { label: '열쇠', num: true, render: (r) => r.keys == null ? '—' : fmtNum(r.keys) },
          { label: '상태', render: (r) => r.status === 'refunded' ? h('span', { class: 'badge danger' }, '환불') : h('span', { class: 'badge' }, '지급') },
          { label: '환경', render: (r) => r.environment || '—' },
          { label: '지급', render: (r) => fmtDate(r.granted_at), class: 'nowrap' },
          { label: '환불', render: (r) => fmtDate(r.refunded_at), class: 'nowrap' },
        ], u.purchases, { empty: '결제 내역이 없습니다.' })),
    ]);
  }

  // ---------------------------------------------------------------------
  // Nickname reports (public.nickname_reports)
  // ---------------------------------------------------------------------
  const REPORT_REASONS = { offensive: '욕설·혐오', impersonation: '사칭', spam: '광고·도배', other: '기타' };

  async function pageReports() {
    loading('reports', '닉네임 신고');
    const rows = await rpc('admin_list_nickname_reports', { p_limit: 200 }) || [];

    async function resolve(button, r, action) {
      const reset = action === 'reset';
      const values = await ask({
        title: reset ? `'${r.current_name}' 닉네임을 초기화할까요?` : '문제 없음으로 처리할까요?',
        message: reset ? '무작위 닉네임으로 바꾸고 이 회원의 열린 신고를 모두 닫습니다.' : '닉네임은 그대로 두고 이 회원의 열린 신고를 닫습니다.',
        fields: [{ name: 'reason', label: '메모 (선택)', placeholder: '활동 기록에 남습니다.' }],
        confirm: reset ? '초기화' : '닫기', danger: reset,
      });
      if (!values) return;
      const done = await act(button, () => rpc('admin_resolve_nickname_reports', {
        p_user_id: r.user_id, p_action: action, p_reason: values.reason.trim() || null,
      }).then(() => true), reset ? '닉네임을 초기화했습니다.' : '신고를 닫았습니다.');
      if (done) pageReports();
    }

    shell('reports', [
      h('div', { class: 'page-head' }, h('h1', null, '닉네임 신고')),
      h('div', { class: 'card' },
        h('p', { class: 'muted small' }, '처리하지 않은 신고를 회원별로 모았습니다. 서로 다른 3명이 같은 닉네임을 신고하면 자동으로 무작위 닉네임으로 바뀌고 여기서 빠집니다. 정지·삭제는 회원 화면에서 합니다.'),
        table([
          { label: '현재 닉네임', render: (r) => h('a', { href: '#/users/' + r.user_id }, r.current_name || '(탈퇴)') },
          { label: '신고된 닉네임', render: (r) => (r.reported_names || []).join(', ') },
          { label: '사유', render: (r) => (r.reasons || []).map((x) => REPORT_REASONS[x] || x).join(', ') },
          { label: '건수', num: true, render: (r) => fmtNum(r.report_count) },
          { label: '최근 신고', render: (r) => fmtDate(r.last_reported_at), class: 'nowrap' },
          { label: '', render: (r) => h('div', { class: 'row' },
            h('button', { class: 'btn danger small', onclick: (e) => resolve(e.currentTarget, r, 'reset') }, '닉네임 초기화'),
            h('button', { class: 'btn secondary small', onclick: (e) => resolve(e.currentTarget, r, 'dismiss') }, '문제 없음')) },
        ], rows, { empty: '처리할 신고가 없습니다.' })),
    ]);
  }

  // ---------------------------------------------------------------------
  // Purchases
  // ---------------------------------------------------------------------
  async function pagePurchases() {
    loading('purchases', '결제 내역');
    const rows = await rpc('admin_list_purchases', { p_limit: 200 });
    shell('purchases', [
      h('div', { class: 'page-head' }, h('h1', null, '결제 내역')),
      h('div', { class: 'card' },
        h('p', { class: 'muted small' }, '최근 200건. 탈퇴한 회원의 영수증은 회원 없이 남습니다. sandbox·test는 실제 결제가 아닙니다.'),
        table([
          { label: '시각', render: (r) => fmtDate(r.at), class: 'nowrap' },
          { label: '회원', render: (r) => r.user_id ? h('a', { href: '#/users/' + r.user_id }, r.email || r.user_id) : h('span', { class: 'muted' }, '(탈퇴/미지정)') },
          { label: '스토어', render: (r) => r.store === 'play' ? 'Google Play' : 'App Store' },
          { label: '상품', render: (r) => r.product_id || '—' },
          { label: '열쇠', num: true, render: (r) => r.keys == null ? '—' : fmtNum(r.keys) },
          { label: '상태', render: (r) => r.status === 'refunded' ? h('span', { class: 'badge danger' }, '환불') : h('span', { class: 'badge' }, '지급') },
          { label: '환경', render: (r) => r.environment === 'production' ? '실결제' : (r.environment || '—') },
        ], rows, { empty: '결제 내역이 없습니다.' })),
    ]);
  }

  // ---------------------------------------------------------------------
  // App versions (public.app_release_policy)
  // ---------------------------------------------------------------------
  const VERSION_RE = /^\d+\.\d+\.\d+(?:\+\d+)?$/;
  function compareVersions(a, b) {
    const x = a.replace('+', '.').split('.').map(Number);
    const y = b.replace('+', '.').split('.').map(Number);
    for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0) ? -1 : 1;
    return 0;
  }
  const PLATFORMS = [
    { key: 'android', label: 'Android (Google Play)', urlHint: '비워 두면 Play 스토어 앱 페이지(com.daydrawinglab.angelgame)로 엽니다.' },
    { key: 'ios', label: 'iOS (App Store)', urlHint: '필수. 예: https://apps.apple.com/app/id1234567890 — 비어 있으면 앱에서 스토어를 열 수 없습니다.' },
  ];

  async function pageReleases() {
    loading('releases', '앱 버전');
    const rows = await rpc('admin_list_app_releases');
    const byPlatform = Object.fromEntries(rows.map((r) => [r.platform, r]));

    function releaseCard(platform) {
      const current = byPlatform[platform.key] || { latest_version: '1.0.0', min_supported_version: '0.0.0', store_url: '' };
      const latest = h('input', { class: 'input mono', value: current.latest_version, placeholder: '1.2.0', inputmode: 'decimal' });
      const min = h('input', { class: 'input mono', value: current.min_supported_version, placeholder: '1.0.0', inputmode: 'decimal' });
      const url = h('input', { class: 'input', value: current.store_url || '', placeholder: platform.key === 'ios' ? 'https://apps.apple.com/app/id…' : '(기본값 사용)' });
      const save = h('button', { class: 'btn', type: 'submit' }, '저장');
      const missingUrl = platform.key === 'ios' && !current.store_url;
      const form = h('form', null,
        h('div', { class: 'form-grid' },
          h('label', { class: 'field' }, '최신 버전 (권장 업데이트)', latest),
          h('label', { class: 'field' }, '최소 지원 버전 (강제 업데이트)', min),
          h('label', { class: 'field wide' }, '스토어 주소', url, h('span', { class: 'muted small' }, platform.urlHint))),
        h('div', { class: 'row end' }, save));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const next = { latest: latest.value.trim(), min: min.value.trim(), url: url.value.trim() };
        if (!VERSION_RE.test(next.latest) || !VERSION_RE.test(next.min)) { toast(ERRORS.invalid_version, true); return; }
        if (compareVersions(next.min, next.latest) > 0) { toast(ERRORS.min_above_latest, true); return; }
        const changes = [];
        if (next.latest !== current.latest_version) changes.push('최신 버전 ' + current.latest_version + ' → ' + next.latest + ': 이보다 낮은 앱에 "나중에"로 닫을 수 있는 업데이트 안내가 뜹니다.');
        if (next.min !== current.min_supported_version) {
          changes.push(compareVersions(next.min, current.min_supported_version) > 0
            ? '최소 지원 버전 ' + current.min_supported_version + ' → ' + next.min + ': ' + next.min + '보다 낮은 앱은 업데이트하기 전까지 쓸 수 없습니다. 옛 버전이 실제로 고장 나는 경우에만 올리세요.'
            : '최소 지원 버전 ' + current.min_supported_version + ' → ' + next.min + ': 강제 업데이트 대상이 줄어듭니다.');
        }
        if (next.url !== (current.store_url || '')) changes.push('스토어 주소를 바꿉니다.');
        if (!changes.length) { toast('바뀐 내용이 없습니다.'); return; }
        const forcing = compareVersions(next.min, current.min_supported_version) > 0;
        const ok = await ask({
          title: platform.label + ' 버전 정책을 바꿀까요?',
          message: changes.join(' ') + ' 스토어 심사가 끝나 새 버전을 받을 수 있는지 먼저 확인하세요.',
          confirm: forcing ? '강제 업데이트 적용' : '저장',
          danger: forcing,
        });
        if (!ok) return;
        const done = await act(save, () => rpc('admin_set_app_release', {
          p_platform: platform.key, p_latest_version: next.latest,
          p_min_supported_version: next.min, p_store_url: next.url || null,
        }).then(() => true), '저장했습니다. 앱은 다음 실행 때부터 반영합니다.');
        if (done) route();
      });
      return h('div', { class: 'card' },
        h('div', { class: 'row' }, h('h2', { class: 'spacer' }, platform.label),
          h('span', { class: 'muted small' }, current.updated_at ? '수정 ' + fmtDate(current.updated_at) : '아직 없음')),
        missingUrl ? h('div', { class: 'notice warn' }, 'App Store 주소가 비어 있어 iOS에서는 업데이트 버튼이 스토어를 열지 못합니다.') : null,
        form);
    }

    shell('releases', [
      h('div', { class: 'page-head' }, h('h1', null, '앱 버전')),
      h('div', { class: 'notice' },
        '앱은 실행할 때와 12시간 넘게 쉬었다 돌아올 때 이 값을 확인합니다. ',
        h('strong', null, '최신 버전'), '보다 낮으면 닫을 수 있는 안내(나중에 누르면 3일 뒤 다시), ',
        h('strong', null, '최소 지원 버전'), '보다 낮으면 닫을 수 없는 안내가 뜹니다. ',
        '새 버전이 스토어에 공개된 뒤 최신 버전을 올리고, 최소 지원 버전은 서버 변경·랭킹 규칙 변경·보안 문제처럼 옛 버전이 실제로 고장 날 때만 올리세요.'),
      h('div', { class: 'grid two' }, PLATFORMS.map(releaseCard)),
    ]);
  }

  // ---------------------------------------------------------------------
  // Admins
  // ---------------------------------------------------------------------
  async function pageAdmins() {
    loading('admins', '관리자');
    const admins = await rpc('admin_list_admins');
    const isOwner = state.me.role === 'owner';
    const email = h('input', { class: 'input', type: 'email', placeholder: 'name@example.com' });
    const role = h('select', { class: 'input' }, h('option', { value: 'admin' }, '관리자'), h('option', { value: 'owner' }, '소유자'));
    const addButton = h('button', { class: 'btn', type: 'submit' }, '추가');
    const form = h('form', { class: 'row' }, email, role, addButton);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const done = await act(addButton, () => rpc('admin_set_admin', { p_email: email.value.trim(), p_role: role.value }).then(() => true), '관리자를 추가했습니다.');
      if (done) route();
    });

    async function setRole(button, a, next) {
      const done = await act(button, () => rpc('admin_set_admin', { p_email: a.email, p_role: next }).then(() => true), '역할을 바꿨습니다.');
      if (done) route();
    }
    async function removeAdmin(button, a) {
      const ok = await ask({ title: '관리자에서 제외할까요?', message: a.email + ' 계정은 더 이상 관리자 페이지에 들어올 수 없습니다. 회원 계정은 그대로 남습니다.', confirm: '제외', danger: true });
      if (!ok) return;
      const done = await act(button, () => rpc('admin_remove_admin', { p_email: a.email }).then(() => true), '제외했습니다.');
      if (done) route();
    }

    shell('admins', [
      h('div', { class: 'page-head' }, h('h1', null, '관리자')),
      h('div', { class: 'card' },
        h('p', { class: 'muted small' }, '관리자는 앱과 같은 계정으로 로그인합니다. 목록의 이메일로 가입하고 이메일 인증을 마친 계정만 들어올 수 있습니다. 소유자는 관리자를 추가·제외할 수 있습니다.'),
        table([
          { label: '이메일', render: (a) => a.email },
          { label: '역할', render: (a) => h('span', { class: 'badge' + (a.role === 'owner' ? ' owner' : '') }, a.role === 'owner' ? '소유자' : '관리자') },
          { label: '계정', render: (a) => a.account_ready ? h('a', { href: '#/users/' + a.user_id }, '연결됨') : h('span', { class: 'badge warn' }, '가입 전') },
          { label: '최근 로그인', render: (a) => fmtDate(a.last_sign_in_at), class: 'nowrap' },
          { label: '추가한 사람', render: (a) => a.granted_by || '—' },
          { label: '', render: (a) => isOwner && a.email !== state.me.email ? h('div', { class: 'row' },
            h('button', { class: 'btn ghost small', onclick: (e) => setRole(e.currentTarget, a, a.role === 'owner' ? 'admin' : 'owner') }, a.role === 'owner' ? '관리자로' : '소유자로'),
            h('button', { class: 'btn ghost small', onclick: (e) => removeAdmin(e.currentTarget, a) }, '제외')) : null },
        ], admins)),
      isOwner ? h('div', { class: 'card' }, h('h2', null, '관리자 추가'), form)
        : h('div', { class: 'notice' }, '관리자 추가·제외는 소유자만 할 수 있습니다.'),
    ]);
  }

  // ---------------------------------------------------------------------
  // Audit log
  // ---------------------------------------------------------------------
  async function pageAudit() {
    loading('audit', '활동 기록');
    let rows = await rpc('admin_list_audit_log', { p_limit: 100 });
    const holder = h('div');
    const more = h('button', { class: 'btn ghost', onclick: loadMore }, '더 보기');
    function draw() {
      holder.replaceChildren(table([
        { label: '시각', render: (r) => fmtDate(r.created_at), class: 'nowrap' },
        { label: '관리자', render: (r) => r.admin_email },
        { label: '작업', render: (r) => ACTION_TEXT[r.action] || r.action, class: 'nowrap' },
        { label: '대상', render: (r) => /^[0-9a-f-]{36}$/.test(r.target || '') ? h('a', { href: '#/users/' + r.target, class: 'mono' }, r.target.slice(0, 8)) : (r.target || '—') },
        { label: '내용', render: (r) => h('span', { class: 'mono small' }, JSON.stringify(r.details)) },
      ], rows, { empty: '아직 기록이 없습니다.' }));
      more.hidden = rows.length === 0 || rows.length % 100 !== 0;
    }
    async function loadMore() {
      const last = rows[rows.length - 1];
      const next = await act(more, () => rpc('admin_list_audit_log', { p_limit: 100, p_before_id: last.id }));
      if (next) { rows = rows.concat(next); draw(); }
    }
    shell('audit', [
      h('div', { class: 'page-head' }, h('h1', null, '활동 기록')),
      h('div', { class: 'card' }, h('p', { class: 'muted small' }, '관리자 페이지에서 한 모든 변경이 남습니다. 기록은 지울 수 없습니다.'), holder, h('div', { class: 'row end' }, more)),
    ]);
    draw();
  }

  // ---------------------------------------------------------------------
  sb.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') { state.me = null; renderLogin(); }
  });
  boot();
})();
