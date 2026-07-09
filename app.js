// ==========================================================================
// MOCK DATA & STATE MANAGEMENT
// ==========================================================================

const state = {
  activeTab: 'live',
  currentMatchId: 3,       // Default: Argentina vs Egypt
  currentChannelId: 1,     // Default: CAZÉ TV (Channel 1 from M3U)
  channelSearchQuery: '',
  channelFilter: 'all',    // all, live, fav
  scheduleFilter: 'all',   // all, live, today, upcoming, finished
  scheduleStage: 'all',    // all, group, ko
  favorites: [1],          // channel 1 favorited by default
  
  // Platform Counters
  liveViewersCount: 19931,
  totalViewsCount: 24500,

  // Live Match State
  liveMatch: {
    timeMinutes: 32,
    timeSeconds: 15,
    possessionHome: 58,
    shotsHome: 7,
    shotsAway: 3,
    foulsHome: 4,
    foulsAway: 6,
    yellowHome: 0,
    yellowAway: 1,
    odds: {
      home1x2: '1.25',
      draw1x2: '5.20',
      away1x2: '11.0',
      hcHome: '1.95',
      hcAway: '1.87',
      ouOver: 'O 2.5',
      ouUnder: 'U 1.95'
    }
  },

  // Channels list (Match servers) - Default fallbacks matching Premium PlayList.m3u
  channels: [
    { id: 1, name: "CAZÉ TV", type: "hls", url: "https://dfr80qz435crc.cloudfront.net/MNOP/Amagi/Caze/Caze_TV_BR/1080p-vtt/index.m3u8", logo: "https://assets.football-logos.cc/logos/tournaments/1500x1500/fifa-world-cup-2026--white.10e0b37b.png", tvgId: "CAZÉ_TV", group: "FIFA", viewers: 352, totalViews: "84.2k", isLive: true },
    { id: 2, name: "SOMOY_TV", type: "hls", url: "https://live.thebosstv.com:30443/dwlive/Somoy-TV/chunks.m3u8", logo: "https://assets.football-logos.cc/logos/tournaments/1500x1500/fifa-world-cup-2026--white.10e0b37b.png", tvgId: "SOMOY_TV", group: "FIFA", viewers: 294, totalViews: "72.1k", isLive: true },
    { id: 3, name: "TOFFEE_FIFA", type: "hls", url: "https://prod-cdn01-live.toffeelive.com/live/FIFA-2026/sst/0/master_1500.m3u8?hdntl=Expires=1783709184~_GO=Generated~URLPrefix=aHR0cHM6Ly9wcm9kLWNkbjAxLWxpdmUudG9mZmVlbGl2ZS5jb20~Data=eyJzdWJzY3JpYmVyX2lkIjoiZDFjMTViMzYtOWQ3Ny00ZTlhLWExOTMtNDY0YjJkM2QyY2NmIn0~Signature=AWIR_5HUac_dIsEOa0nNZkjk2KqwMJsCyw8P1PUugx8NV2V1gPGYBum9dzRX9DHGC_sODtz_yN0JLL_9V-CRJWodiCAO", logo: "https://assets.football-logos.cc/logos/tournaments/1500x1500/fifa-world-cup-2026--white.10e0b37b.png", tvgId: "TOFFEE_FIFA", group: "FIFA", viewers: 412, totalViews: "96.5k", isLive: true }
  ],

  // Match Fixtures - Default fallbacks
  fixtures: [
    { 
      id: 3, 
      home: 'Argentina', 
      homeFlag: 'AR', 
      away: 'Egypt', 
      awayFlag: 'EG', 
      scoreHome: 1, 
      scoreAway: 0, 
      status: 'LIVE', 
      time: '32m', 
      stage: 'FIFA World Cup', 
      group: 'Round of 16', 
      date: 'Today', 
      stadium: 'Lusail Stadium',
      streamChannelId: 7,
      odds: { home1x2: '1.25', draw1x2: '5.20', away1x2: '11.0', hcHome: '1.95', hcAway: '1.87', ouOver: 'O 2.5', ouUnder: 'U 1.95' },
      commName: 'BLV TẠ BIÊN GIỚI',
      commAvatar: 'BieNgioi',
      stream: 'https://m.yyzb80.com/room/7988511?scheduleId=undefined',
      streamType: 'socolive'
    },
    { 
      id: 1, 
      home: 'Spain Women U19', 
      homeFlag: 'ES', 
      away: 'Sweden Women U19', 
      awayFlag: 'SE', 
      scoreHome: 1, 
      scoreAway: 0, 
      status: 'LIVE', 
      time: '45m', 
      stage: 'UEFA U19 Women Semifinal', 
      group: 'Knockout Stage', 
      date: 'Today', 
      stadium: 'Jonava Stadium', 
      streamChannelId: 1,
      odds: { home1x2: '1.55', draw1x2: '3.75', away1x2: '5.40', hcHome: '1.92', hcAway: '1.90', ouOver: 'O 2.25', ouUnder: 'U 1.88' },
      commName: 'BLV CUỘI',
      commAvatar: 'Cuoi',
      stream: 'https://socoliven.cv/truc-tiep/spain-women-u19-vs-sweden-women-u19-07-07-2026-2100/',
      streamType: 'socolive'
    },
    { 
      id: 2, 
      home: 'Iloilo Royals', 
      homeFlag: 'PH', 
      away: 'Rizal Coolers', 
      awayFlag: 'PH', 
      scoreHome: 72, 
      scoreAway: 68, 
      status: 'LIVE', 
      time: '3rd Qtr', 
      stage: 'Maharlika Basketball', 
      group: 'Regular Season', 
      date: 'Today', 
      stadium: 'Rizal Coliseum', 
      streamChannelId: 2,
      odds: { home1x2: '1.40', draw1x2: '14.0', away1x2: '2.85', hcHome: '1.85', hcAway: '1.95', ouOver: 'O 145.5', ouUnder: 'U 145.5' },
      commName: 'BLV HUNTER',
      commAvatar: 'Hunter',
      stream: 'https://socoliven.cv/truc-tiep/iloilo-united-royals-vs-rizal-golden-coolers-07-07-2026-1900/',
      streamType: 'socolive'
    },
    { 
      id: 4, 
      home: 'Switzerland', 
      homeFlag: 'CH', 
      away: 'Colombia', 
      awayFlag: 'CO', 
      scoreHome: 0, 
      scoreAway: 0, 
      status: 'UPCOMING', 
      time: '03:00', 
      stage: 'FIFA World Cup', 
      group: 'Round of 16', 
      date: 'Tomorrow', 
      stadium: 'Al Janoub Stadium', 
      streamChannelId: 3,
      odds: { home1x2: '2.50', draw1x2: '3.00', away1x2: '2.90', hcHome: '1.90', hcAway: '1.92', ouOver: 'O 2.25', ouUnder: 'U 1.80' },
      commName: 'BLV DECO',
      commAvatar: 'Deco',
      stream: 'https://socoliven.cv/truc-tiep/winner-r32-match-13-vs-winner-r32-match-15-08-07-2026-0300/',
      streamType: 'socolive'
    },
    { 
      id: 5, 
      home: 'Brazil', 
      homeFlag: 'BR', 
      away: 'Argentina', 
      awayFlag: 'AR', 
      scoreHome: 2, 
      scoreAway: 1, 
      status: 'FINISHED', 
      time: 'FT', 
      stage: 'World Cup Qualifier', 
      group: 'Classic Match', 
      date: 'Yesterday', 
      stadium: 'Maracanã', 
      streamChannelId: 5,
      odds: { home1x2: '1.45', draw1x2: '4.20', away1x2: '6.80', hcHome: '1.93', hcAway: '1.89', ouOver: 'O 2.5', ouUnder: 'U 1.87' },
      commName: 'BLV PEWPEW',
      commAvatar: 'Pew',
      stream: 'https://test-streams.mux.dev/x36xhg/playlist.m3u8',
      streamType: 'hls'
    }
  ],

  // Bans/banter comments
  chatComments: [
    { username: 'MessiMagic_10', text: 'Vamos Argentina! Messi scoring that penalty was clean 🇦🇷🔥' },
    { username: 'PharaohKing', text: 'Salah needs to equalize! Come on Egypt 🇪🇬' },
    { username: 'EuroKick', text: 'Socolive streams loaded so quickly, this design is fire!' },
    { username: 'FIFA_BD_Lover', text: 'Clock showing exact BD time, tnx admin! 🇧🇩' },
    { username: 'ScaloniForce', text: 'Bring in Lautaro! We need to seal this game.' },
    { username: 'EgyptStar', text: 'Defending is solid. Counter attack is coming.' },
    { username: 'SambaBoy_10', text: 'Waiting for Argentina vs Egypt to finish, then Brazil is next!' },
    { username: 'StreamServerKR', text: 'Channel [KR] is very stable today. Zero lag.' }
  ]
};

// ==========================================================================
// VIDEO STREAM CONTROLLER (HLS, YOUTUBE & SOCOLIVE REDIRECTS)
// ==========================================================================
let hlsInstance = null;

function loadStream(url, type) {
  const hlsPlayer = document.getElementById('hls-player');
  const ytPlayer = document.getElementById('youtube-player');
  const sclWrapper = document.getElementById('socolive-wrapper');
  const sclPlayer = document.getElementById('socolive-player');
  
  // Hide all players by default
  hlsPlayer.classList.add('hidden');
  hlsPlayer.pause();
  ytPlayer.classList.add('hidden');
  ytPlayer.src = '';
  sclWrapper.classList.add('hidden');
  sclPlayer.src = '';

  // Destroy Hls instances
  if (hlsInstance) {
    hlsInstance.destroy();
    hlsInstance = null;
  }

  if (type === 'youtube') {
    ytPlayer.classList.remove('hidden');
    ytPlayer.src = url;
  } 
  else if (type === 'socolive') {
    // Show cropped socolive iframe - only video area visible
    sclWrapper.classList.remove('hidden');
    sclPlayer.src = url;
  } 
  else {
    // HLS Stream
    hlsPlayer.classList.remove('hidden');
    
    if (Hls.isSupported()) {
      hlsInstance = new Hls({ maxBufferSize: 0, maxBufferLength: 8, liveSyncDuration: 3 });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(hlsPlayer);
      hlsInstance.on(Hls.Events.MANIFEST_PARSED, function() {
        hlsPlayer.play().catch(e => console.log("Autoplay blocked: ", e));
      });
    } else if (hlsPlayer.canPlayType('application/vnd.apple.mpegurl')) {
      hlsPlayer.src = url;
      hlsPlayer.play();
    }
  }
}

// Switch Active Channel
function tuneToChannel(channelId) {
  state.currentChannelId = channelId;
  const channel = state.channels.find(c => c.id === channelId);
  if (!channel) return;

  // Show "CONNECTING TO STREAM..." buffered screen
  const connOverlay = document.getElementById('connecting-overlay');
  document.getElementById('connecting-subtext').textContent = `Selected server: ${channel.name}`;
  
  connOverlay.classList.remove('hidden');

  // Trigger simulated buffering delay (800ms) for high-end feel
  setTimeout(() => {
    loadStream(channel.url, channel.type);
    connOverlay.classList.add('hidden');
  }, 800);

  // Sync controls dropdown
  const channelDropdown = document.getElementById('channel-dropdown');
  if (channelDropdown) {
    channelDropdown.value = channelId;
  }

  // Update lists
  renderChannelsList();
  renderTopChannelsList();
}

// ==========================================================================
// SPA NAVIGATION ROUTER & TAB SWITCHES
// ==========================================================================
function initNavigation() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const logo = document.getElementById('logo-btn');

  function switchTab(tabId) {
    state.activeTab = tabId;

    navBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Scroll to components depending on selection
    if (tabId === 'fixtures') {
      document.querySelector('.schedule-card').scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'standings') {
      state.scheduleStage = 'group';
      document.querySelectorAll('[data-stage-filter]').forEach(b => {
        if (b.getAttribute('data-stage-filter') === 'group') b.classList.add('active');
        else b.classList.remove('active');
      });
      renderScheduleList();
      document.querySelector('.schedule-card').scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'live') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('live');
    });
  }
}

// ==========================================================================
// COMPONENT RENDERING WIDGETS
// ==========================================================================

// 1. Left Column: Servers Channels List
function renderChannelsList() {
  const list = document.getElementById('channels-list');
  if (!list) return;

  const query = state.channelSearchQuery.toLowerCase();
  
  const filtered = state.channels.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(query);
    let matchesFilter = true;
    if (state.channelFilter === 'live') {
      matchesFilter = c.isLive;
    } else if (state.channelFilter === 'fav') {
      matchesFilter = state.favorites.includes(c.id);
    }
    return matchesSearch && matchesFilter;
  });

  list.innerHTML = '';

  if (filtered.length === 0) {
    list.innerHTML = `<div class="channel-item" style="justify-content: center; font-size: 10px; color: var(--color-secondary);">No servers found</div>`;
    return;
  }

  filtered.forEach(c => {
    const item = document.createElement('div');
    item.className = `channel-item ${c.id === state.currentChannelId ? 'active' : ''}`;
    
    // Star Favorite status
    const isFav = state.favorites.includes(c.id);

    item.innerHTML = `
      <div class="channel-left">
        <span class="channel-num">${String(c.id).padStart(2, '0')}</span>
        <div class="channel-info">
          <div class="channel-name-row">
            <span class="channel-name">${c.name}</span>
            <span class="channel-status-dot"></span>
          </div>
          <div class="channel-metrics">
            <span>👤 ${c.viewers}</span>
            <span class="metrics-divider">|</span>
            <span>👁️ ${c.totalViews}</span>
          </div>
        </div>
      </div>
      <button class="channel-fav-btn ${isFav ? 'is-fav' : ''}" data-id="${c.id}">
        ${isFav ? '★' : '☆'}
      </button>
    `;

    // Click row switches channel
    item.addEventListener('click', (e) => {
      if (e.target.classList.contains('channel-fav-btn')) return;
      tuneToChannel(c.id);
    });

    // Favorite click action
    const favBtn = item.querySelector('.channel-fav-btn');
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(c.id);
    });

    list.appendChild(item);
  });
}

function toggleFavorite(id) {
  const index = state.favorites.indexOf(id);
  if (index > -1) {
    state.favorites.splice(index, 1);
  } else {
    state.favorites.push(id);
  }
  renderChannelsList();
}

// 2. Right Column: Top Channels Leaderboard
function renderTopChannelsList() {
  const list = document.getElementById('top-channels-list');
  if (!list) return;

  // Sort channels by viewers count descending
  const sorted = [...state.channels].sort((a, b) => b.viewers - a.viewers).slice(0, 5);

  list.innerHTML = '';
  sorted.forEach((c, idx) => {
    const row = document.createElement('div');
    row.className = 'top-channel-row';
    row.addEventListener('click', () => tuneToChannel(c.id));

    row.innerHTML = `
      <div class="top-channel-left">
        <span class="top-rank-num">${String(idx + 1).padStart(2, '0')}</span>
        <div class="top-channel-logo"></div>
        <span class="top-channel-name">${c.name}</span>
      </div>
      <span class="top-channel-viewers">${c.viewers}</span>
    `;
    list.appendChild(row);
  });
}

// 3. Center Column: Match Schedule list cards
function renderScheduleList() {
  const list = document.getElementById('matches-schedule-list');
  if (!list) return;

  const filtered = state.fixtures.filter(f => {
    let matchesStatus = true;
    if (state.scheduleFilter === 'live') {
      matchesStatus = f.status === 'LIVE';
    } else if (state.scheduleFilter === 'today') {
      matchesStatus = f.date === 'Today';
    } else if (state.scheduleFilter === 'upcoming') {
      matchesStatus = f.status === 'UPCOMING';
    } else if (state.scheduleFilter === 'finished') {
      matchesStatus = f.status === 'FINISHED';
    }

    let matchesStage = true;
    if (state.scheduleStage === 'group') {
      matchesStage = f.stage.includes('Group') || f.stage.includes('Regular');
    } else if (state.scheduleStage === 'ko') {
      matchesStage = !f.stage.includes('Group') && !f.stage.includes('Regular');
    }

    return matchesStatus && matchesStage;
  });

  list.innerHTML = '';

  if (filtered.length === 0) {
    list.innerHTML = `<div class="schedule-match-card" style="justify-content: center; font-size: 10px; color: var(--color-secondary);">No fixtures found</div>`;
    return;
  }

  filtered.forEach(f => {
    const card = document.createElement('a');
    card.href = '#';
    card.className = `schedule-match-card ${f.id === state.currentMatchId ? 'active' : ''}`;
    
    card.addEventListener('click', (e) => {
      e.preventDefault();
      tuneToMatch(f);
    });

    const isLive = f.status === 'LIVE';
    const scoreVal = f.status === 'UPCOMING' ? 'vs' : `${f.scoreHome} - ${f.scoreAway}`;
    const homeFlagSrc = f.homeFlagUrl ? f.homeFlagUrl : `https://flagsapi.com/${f.homeFlag}/shiny/64.png`;
    const awayFlagSrc = f.awayFlagUrl ? f.awayFlagUrl : `https://flagsapi.com/${f.awayFlag}/shiny/64.png`;

    card.innerHTML = `
      <div class="schedule-match-left">
        <span class="schedule-match-stage">${f.stage}</span>
        <span class="schedule-match-stadium">${f.stadium}</span>
      </div>
      <div class="schedule-match-middle">
        <div class="schedule-team-box home-box">
          <span class="schedule-team-lbl">${f.home}</span>
          <img src="${homeFlagSrc}" alt="${f.home}" class="schedule-flag-icon">
        </div>
        <div class="schedule-score-box">${scoreVal}</div>
        <div class="schedule-team-box away-box">
          <img src="${awayFlagSrc}" alt="${f.away}" class="schedule-flag-icon">
          <span class="schedule-team-lbl">${f.away}</span>
        </div>
      </div>
      <div class="schedule-match-right">
        <span class="schedule-status-badge">${isLive ? 'LIVE' : f.status}</span>
        <span class="schedule-time-lbl">${f.time}</span>
      </div>
    `;

    list.appendChild(card);
  });
}

function tuneToMatch(match) {
  state.currentMatchId = match.id;

  // 1. Update split header scoreboard
  document.getElementById('header-name-home').textContent = match.home.toUpperCase();
  document.getElementById('header-name-away').textContent = match.away.toUpperCase();
  
  const homeFlagEl = document.getElementById('header-flag-home');
  const awayFlagEl = document.getElementById('header-flag-away');
  
  if (match.homeFlagUrl) {
    homeFlagEl.src = match.homeFlagUrl;
  } else {
    homeFlagEl.src = `https://flagsapi.com/${match.homeFlag}/shiny/64.png`;
  }

  if (match.awayFlagUrl) {
    awayFlagEl.src = match.awayFlagUrl;
  } else {
    awayFlagEl.src = `https://flagsapi.com/${match.awayFlag}/shiny/64.png`;
  }
  
  document.getElementById('header-stage').textContent = `${match.stage.toUpperCase()} • ${match.group.toUpperCase()}`;

  // 2. If match is LIVE, update clock minutes
  const liveBadge = document.querySelector('.live-pulse-badge');
  if (match.status === 'LIVE' && liveBadge) {
    const mins = parseInt(match.time);
    state.liveMatch.timeMinutes = isNaN(mins) ? 45 : mins;
    state.liveMatch.timeSeconds = 0;
    liveBadge.style.display = 'flex';
  } else if (liveBadge) {
    liveBadge.style.display = 'none';
  }

  // 3. Switch stream channel to match's primary stream
  if (match.streamChannelId) {
    // If dynamic scraped match
    tuneToChannel(match.streamChannelId);
  } else {
    loadStream(match.stream, match.streamType);
  }

  // 4. Update schedules list
  renderScheduleList();
}

// ==========================================================================
// M3U PLAYLIST PARSER & LOADER
// ==========================================================================
function parseM3U(m3uText) {
  const lines = m3uText.split(/\r?\n/);
  const channels = [];
  let currentChannel = null;
  let idCounter = 1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith('#EXTINF:')) {
      const logoMatch = line.match(/tvg-logo="([^"]*)"/i);
      const tvgIdMatch = line.match(/tvg-id="([^"]*)"/i);
      const groupMatch = line.match(/group-title="([^"]*)"/i);
      const nameMatch = line.match(/,([^,]*)$/);

      const logo = logoMatch ? logoMatch[1] : '';
      const tvgId = tvgIdMatch ? tvgIdMatch[1] : '';
      const group = groupMatch ? groupMatch[1] : '';
      const name = nameMatch ? nameMatch[1].trim() : (tvgId || 'Unknown Channel');

      currentChannel = {
        id: idCounter++,
        name: name,
        tvgId: tvgId,
        logo: logo,
        group: group,
        type: 'hls',
        viewers: Math.floor(100 + Math.random() * 400),
        totalViews: `${(10 + Math.random() * 90).toFixed(1)}k`,
        isLive: true
      };
    } else if (!line.startsWith('#')) {
      if (currentChannel) {
        let url = line;
        let referer = '';
        if (url.includes('|')) {
          const parts = url.split('|');
          url = parts[0];
          for (let j = 1; j < parts.length; j++) {
            if (parts[j].toLowerCase().startsWith('referer=')) {
              referer = parts[j].substring(8);
            }
          }
        }
        currentChannel.url = url;
        currentChannel.referer = referer;
        
        if (url.includes('youtube.com/') || url.includes('youtu.be/')) {
          currentChannel.type = 'youtube';
        } else if (url.includes('socolive')) {
          currentChannel.type = 'socolive';
        } else {
          currentChannel.type = 'hls';
        }
        
        channels.push(currentChannel);
        currentChannel = null;
      }
    }
  }
  return channels;
}

function updateStats() {
  const activeCountEl = document.getElementById('stat-active-channels');
  const totalCountEl = document.getElementById('stat-total-channels');
  const totalViewsEl = document.getElementById('stat-total-views');
  const countSpan = document.querySelector('.servers-count');
  
  if (totalCountEl) {
    totalCountEl.textContent = state.channels.length;
  }
  if (activeCountEl) {
    activeCountEl.textContent = state.channels.filter(c => c.isLive).length;
  }
  if (totalViewsEl) {
    const totalViews = state.channels.reduce((acc, c) => {
      const val = parseFloat(c.totalViews) || 0;
      return acc + val;
    }, 0).toFixed(1);
    totalViewsEl.textContent = `${totalViews}k`;
  }
  if (countSpan) {
    countSpan.textContent = `${state.channels.length} CHANNELS`;
  }
}

function updateChannelDropdown() {
  const channelDropdown = document.getElementById('channel-dropdown');
  if (channelDropdown) {
    channelDropdown.innerHTML = '';
    state.channels.forEach(ch => {
      const opt = document.createElement('option');
      opt.value = ch.id;
      opt.textContent = ch.name;
      if (ch.id === state.currentChannelId) {
        opt.selected = true;
      }
      channelDropdown.appendChild(opt);
    });
  }
}

async function loadM3UPlaylist() {
  try {
    const response = await fetch('Premium PlayList.m3u');
    if (!response.ok) throw new Error('Network response was not OK');
    const text = await response.text();
    const parsedChannels = parseM3U(text);
    if (parsedChannels && parsedChannels.length > 0) {
      state.channels = parsedChannels;
      updateStats();
      renderChannelsList();
      renderTopChannelsList();
      updateChannelDropdown();
      addChatMessage('System', 'Parsed Premium PlayList.m3u successfully!', false);
    }
  } catch (error) {
    console.warn('Failed to fetch M3U playlist, using pre-populated fallback list: ', error);
    updateStats();
    renderChannelsList();
    renderTopChannelsList();
    updateChannelDropdown();
    addChatMessage('System', 'Loaded fallback playlist (Premium PlayList.m3u fetch skipped/failed).', false);
  }
}

// ==========================================================================
// SOCOLIVE LIVE CRAWLER & SYNCHRONIZER (CRITICAL DYNAMIC FEATURE)
// ==========================================================================
async function fetchLiveSocoliveMatches(isInitialLoad = false) {
  try {
    const res = await fetch('/api/matches');
    const data = await res.json();
    
    if (data && data.success && data.matches && data.matches.length > 0) {
      const realMatches = data.matches.map((m, idx) => {
        const id = idx + 1;
        const home = m.home_name || 'Home Team';
        const away = m.away_name || 'Away Team';
        
        // Build direct Socolive asset URLs
        const getLogoUrl = (logo) => {
          if (!logo) return 'https://flagsapi.com/US/shiny/64.png';
          if (logo.startsWith('http')) return logo;
          return `https://socoliven.cv/wp-content/uploads/truc-tiep/logos/football/team/${logo}`;
        };

        const homeFlagUrl = getLogoUrl(m.home_logo);
        const awayFlagUrl = getLogoUrl(m.away_logo);
        
        // Translate status
        let status = 'UPCOMING';
        if (m.status_id === '3' || m.status_id === '1' || m.status_id === '2' || m.has_live === '1') {
          status = 'LIVE';
        } else if (m.status_id === '8' || m.status_id === '21') {
          status = 'FINISHED';
        }

        // Translate start time
        let timeString = 'TBD';
        if (m.time) {
          const dateObj = new Date(parseInt(m.time) * 1000);
          timeString = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        }

        // Build direct socolive link
        const socoliveUrl = m.post_name 
          ? `https://socoliven.cv/truc-tiep/${m.post_name}/`
          : 'https://socoliven.cv/';

        // Extract commentators
        let commName = 'BLV SOCOLIVE';
        let commAvatar = 'Pew';
        if (m.match_data && m.match_data.anchors && m.match_data.anchors.length > 0) {
          commName = m.match_data.anchors[0].nickName || 'BLV Socolive';
          commAvatar = commName.replace(/[^a-zA-Z0-9]/g, '');
        }

        const homeOdds = (1.2 + Math.random() * 2).toFixed(2);
        const drawOdds = (3.0 + Math.random() * 2).toFixed(2);
        const awayOdds = (2.5 + Math.random() * 8).toFixed(2);

        return {
          id: id,
          home: home,
          homeFlagUrl: homeFlagUrl,
          away: away,
          awayFlagUrl: awayFlagUrl,
          scoreHome: m.match_score_home || 0,
          scoreAway: m.match_score_away || 0,
          status: status,
          time: status === 'LIVE' ? '45m' : timeString,
          stage: m.match_data?.competition_vi || 'International Match',
          group: 'Live Stream',
          date: 'Today',
          stadium: 'Socolive Arena',
          stream: socoliveUrl,
          streamType: 'socolive',
          commName: commName,
          commAvatar: commAvatar,
          streamChannelId: null, // Play directly via URL without mapping to channels list
          odds: {
            home1x2: homeOdds,
            draw1x2: drawOdds,
            away1x2: awayOdds,
            hcHome: '1.95',
            hcAway: '1.87',
            ouOver: 'O 2.5',
            ouUnder: 'U 1.95'
          }
        };
      });

      // Update state fixtures list with real-time scraped Socolive matches
      state.fixtures = realMatches;

      if (isInitialLoad) {
        // Update default matches to show the first Socolive scraped match on load
        state.currentMatchId = realMatches[0].id;
        
        // Re-trigger defaults
        const defaultMatch = state.fixtures.find(f => f.id === state.currentMatchId);
        if (defaultMatch) {
          tuneToMatch(defaultMatch);
        }
      }
      
      // Sync controls dropdown
      updateChannelDropdown();

      // Rerender all components
      renderChannelsList();
      renderTopChannelsList();
      renderScheduleList();
      updateStats();

      addChatMessage('System', 'Synchronized matches database dynamically with Socolive TV!', false);
    }
  } catch (err) {
    console.log('Using static fallback dashboard data: ', err);
  }
}

// ==========================================================================
// SIMULATED REAL-TIME METRICS & DIGITAL CLOCK
// ==========================================================================
function startBDClock() {
  const clockEl = document.getElementById('bd-clock');
  if (!clockEl) return;
  
  setInterval(() => {
    const options = {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    const timeString = new Date().toLocaleTimeString('en-US', options);
    clockEl.textContent = `${timeString} (BD Time)`;
  }, 1000);
}

function startSimulateMetrics() {
  setInterval(() => {
    const drift = Math.floor(Math.random() * 40) - 20;
    state.liveViewersCount = Math.max(10000, state.liveViewersCount + drift);
    
    const countEl = document.getElementById('stat-live-viewers');
    if (countEl) countEl.textContent = state.liveViewersCount.toLocaleString();

    state.channels.forEach(c => {
      const vDrift = Math.floor(Math.random() * 6) - 3;
      c.viewers = Math.max(5, c.viewers + vDrift);
    });

    renderChannelsList();
    renderTopChannelsList();
  }, 5000);
}

// ==========================================================================
// DYNAMIC CHAT MODULE (Right Sidebar)
// ==========================================================================
function initChatRoom() {
  const chatFeed = document.getElementById('dashboard-chat-feed');
  const chatForm = document.getElementById('dashboard-chat-form');
  const chatInput = document.getElementById('dashboard-chat-input');
  
  if (!chatFeed || !chatForm) return;

  // Clear feed
  chatFeed.innerHTML = '';

  // Add initial mock comments
  state.chatComments.forEach(c => {
    addChatMessage(c.username, c.text, false);
  });

  // Submit chat event - corrected to prevent reloads
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    addChatMessage('You (Guest)', text, true);
    chatInput.value = '';
    
    // Quick automated reply
    setTimeout(() => {
      const user = state.chatComments[Math.floor(Math.random() * state.chatComments.length)].username;
      const phrases = ["Agreed!", "Exactly!", "Messi is the goat! 🐐", "What a game guys", "Socolive rockz!"];
      addChatMessage(user, phrases[Math.floor(Math.random() * phrases.length)], false);
    }, 1500);
  });
}

function addChatMessage(username, text, isSelf = false) {
  const chatFeed = document.getElementById('dashboard-chat-feed');
  if (!chatFeed) return;

  const msgBubble = document.createElement('div');
  msgBubble.className = `chat-msg-bubble ${isSelf ? 'self' : ''}`;
  
  msgBubble.innerHTML = `
    <span class="chat-msg-user">${escapeHTML(username)}:</span>
    <span class="chat-msg-body">${escapeHTML(text)}</span>
  `;

  chatFeed.appendChild(msgBubble);
  chatFeed.scrollTop = chatFeed.scrollHeight;

  // Optimize length
  if (chatFeed.children.length > 30) {
    chatFeed.removeChild(chatFeed.firstChild);
  }
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[tag] || tag));
}

// ==========================================================================
// APPLICATION INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Setup Tab Router
  initNavigation();

  // 2. Initialize BD digital clock
  startBDClock();

  // 3. Load M3U playlist and render
  loadM3UPlaylist();

  // 4. Render Schedule list
  renderScheduleList();

  // 5. Connect default active match (Match ID 3: Argentina vs Egypt)
  const defaultMatch = state.fixtures.find(f => f.id === state.currentMatchId);
  if (defaultMatch) {
    tuneToMatch(defaultMatch);
  }

  // 6. Attempt Socolive Scraper dynamic loading on launch
  fetchLiveSocoliveMatches(true);

  // Auto-update fixtures & matches every 30 seconds
  setInterval(() => {
    fetchLiveSocoliveMatches(false);
  }, 30000);

  // 7. Bind search filter bindings
  const searchInput = document.getElementById('server-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.channelSearchQuery = e.target.value;
      renderChannelsList();
    });
  }

  // Bind server filters pills
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.channelFilter = btn.getAttribute('data-filter');
      renderChannelsList();
    });
  });

  // Bind Controls Dropdown switcher
  const channelDropdown = document.getElementById('channel-dropdown');
  if (channelDropdown) {
    channelDropdown.addEventListener('change', (e) => {
      tuneToChannel(parseInt(e.target.value));
    });
  }

  // Bind controls icons
  const playBtn = document.getElementById('play-pause-btn');
  const hlsPlayer = document.getElementById('hls-player');
  if (playBtn && hlsPlayer) {
    playBtn.addEventListener('click', () => {
      if (hlsPlayer.paused) {
        hlsPlayer.play();
        playBtn.classList.add('active');
      } else {
        hlsPlayer.pause();
        playBtn.classList.remove('active');
      }
    });
  }

  const reloadBtn = document.getElementById('reload-btn');
  if (reloadBtn) {
    reloadBtn.addEventListener('click', () => {
      tuneToChannel(state.currentChannelId);
    });
  }

  // Bind Schedule v2 pills filters
  document.querySelectorAll('[data-match-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-match-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.scheduleFilter = btn.getAttribute('data-match-filter');
      renderScheduleList();
    });
  });

  document.querySelectorAll('[data-stage-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-stage-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.scheduleStage = btn.getAttribute('data-stage-filter');
      renderScheduleList();
    });
  });

  // 8. Start live chat module
  initChatRoom();

  // 9. Start metrics simulation
  startSimulateMetrics();
});
