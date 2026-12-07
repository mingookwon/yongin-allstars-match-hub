(async () => {
  'use strict';

  await (window.GGFCReady || Promise.resolve());

  const KEYS = {
    matches: 'yongin_allstars_matches_v3',
    members: 'yongin_allstars_members_v3',
    user: 'yongin_allstars_user_v3',
    polls: 'yongin_allstars_polls_v3',
    proposals: 'yongin_allstars_proposals_v3',
    ratings: 'yongin_allstars_ratings_v3',
    manner: 'yongin_allstars_manner_reviews_v1',
    archive: 'yongin_allstars_match_archive_v1',
    community: 'yongin_allstars_community_v1',
    rewards: 'yongin_allstars_monthly_rewards_v1'
  };
  const SETTINGS_KEY = 'yongin_allstars_team_settings_v1';
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
  const pad = n => String(n).padStart(2, '0');
  const esc = value => String(value == null ? '' : value).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
  const clone = data => JSON.parse(JSON.stringify(data));
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const isoLocal = d => ymd(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  const read = (key, fallback) => { try { const x = JSON.parse(localStorage.getItem(key)); return x == null ? clone(fallback) : x; } catch (_) { return clone(fallback); } };
  const write = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
    window.GGFCServer?.save(key, value).catch(() => {});
  };
  const purgeLegacyData = () => [
    'yongin_allstars_match_hub_v1','yongin_allstars_matches_v2','yongin_allstars_user_v1','yongin_allstars_user_v2',
    'yongin_allstars_polls_v2','yongin_allstars_proposals_v2','yongin_allstars_ratings_v2'
  ].forEach(key => localStorage.removeItem(key));
  purgeLegacyData();

  let members = read(KEYS.members, []);
  const teamSettings = read(SETTINGS_KEY, {teamName:'용인 Give & Go GGFC',eyebrow:'GIVE & GO FOOTBALL CLUB',primaryVenue:'영덕레스피아 풋살장',defaultCapacity:18,defaultFee:'공지 확인'});
  if(teamSettings.teamName==='용인 올스타즈'){
    teamSettings.teamName='용인 Give & Go GGFC';teamSettings.eyebrow='GIVE & GO FOOTBALL CLUB';write(SETTINGS_KEY,teamSettings);
  }

  const emptyVotes = () => ({attend:[],maybe:[],absent:[],guests:[]});
  const defaults = [
    {id:101,title:'11월 26일 기흥호수공원 풋살',type:'예약 확정',date:'2026-11-26',time:'20:00',endTime:'22:00',deadline:'2026-11-26T14:00',capacity:18,venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'실제 예약 완료된 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:102,title:'11월 28일 영덕 풋살',type:'예약 확정',date:'2026-11-28',time:'20:00',endTime:'22:00',deadline:'2026-11-28T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 예약 완료된 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:103,title:'12월 5일 풋살',type:'장소 확인',date:'2026-12-05',time:'20:00',endTime:'22:00',deadline:'2026-12-05T14:00',capacity:18,venue:'장소 최종 확인 중',address:'영덕레스피아 / 기흥호수공원 기록 혼재',parking:'최종 장소 공지 확인',note:'두 장소 기록이 있어 잘못 확정하지 않고 최신 예약 공지를 기다리는 일정입니다.',cost:'공지 확인',votes:emptyVotes()},
    {id:104,title:'12월 12일 4시간 풋살',type:'예약 확정',date:'2026-12-12',time:'18:00',endTime:'22:00',deadline:'2026-12-12T12:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'18:00~20:00 + 20:00~22:00 연속 예약 · 총 4시간',cost:'공지 확인',votes:emptyVotes()},
    {id:105,title:'12월 18일 풋살',type:'예약 일정',date:'2026-12-18',time:'20:00',endTime:'22:00',deadline:'2026-12-18T14:00',capacity:18,venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'금요일 저녁 실제 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:106,title:'12월 22일 풋살',type:'예약 일정',date:'2026-12-22',time:'20:00',endTime:'22:00',deadline:'2026-12-22T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'화요일 저녁 실제 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:107,title:'12월 29일 영덕 풋살',type:'예약 일정',date:'2026-12-29',time:'20:00',endTime:'22:00',deadline:'2026-12-29T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'화요일 저녁 실제 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:108,title:'12월 26일 기흥호수공원 풋살',type:'예약 일정',date:'2026-12-26',time:'20:00',endTime:'22:00',deadline:'2026-12-26T14:00',capacity:18,venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'토요일 저녁 실제 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:91,title:'11월 3일 4시간 풋살',type:'경기 완료',date:'2026-11-03',time:'18:00',endTime:'22:00',deadline:'2026-11-03T12:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'18:00~20:00 + 20:00~22:00 연속 4시간 경기',cost:'기록 완료',votes:emptyVotes()},
    {id:95,title:'11월 7일 영덕 풋살',type:'경기 완료',date:'2026-11-07',time:'20:00',endTime:'22:00',deadline:'2026-11-07T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 진행 일정',cost:'기록 완료',votes:emptyVotes()},
    {id:92,title:'11월 14일 기흥호수공원 풋살',type:'경기 완료',date:'2026-11-14',time:'20:00',endTime:'22:00',deadline:'2026-11-14T14:00',capacity:18,venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'실제 진행 일정',cost:'기록 완료',votes:emptyVotes()},
    {id:93,title:'11월 17일 영덕 풋살',type:'경기 완료',date:'2026-11-17',time:'20:00',endTime:'22:00',deadline:'2026-11-17T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 진행 일정',cost:'기록 완료',votes:emptyVotes()},
    {id:94,title:'11월 21일 영덕 풋살',type:'경기 완료',date:'2026-11-21',time:'20:00',endTime:'22:00',deadline:'2026-11-21T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 진행 일정',cost:'기록 완료',votes:emptyVotes()},
    {id:96,title:'11월 24일 영덕 풋살',type:'경기 완료',date:'2026-11-24',time:'20:00',endTime:'22:00',deadline:'2026-11-24T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 진행 일정',cost:'기록 완료',votes:emptyVotes()}
  ];

  const defaultPolls = [
    {id:1,title:'12월 유니폼 상의 색상',anonymous:false,multiple:false,showResults:'always',deadline:'2026-12-05T23:59',options:[{id:'red',label:'레드',voters:[]},{id:'black',label:'블랙',voters:[]},{id:'yellow',label:'옐로',voters:[]}]},
    {id:2,title:'연말 친선경기 가능 날짜',anonymous:true,multiple:true,showResults:'after',deadline:'2026-12-10T23:59',options:[{id:'d19',label:'12월 19일(토)',voters:[]},{id:'d22',label:'12월 22일(화)',voters:[]},{id:'d26',label:'12월 26일(토)',voters:[]}]}
  ];

  let matches = read(KEYS.matches, defaults);
  let archiveMatches = read(KEYS.archive, []);
  let polls = read(KEYS.polls, defaultPolls);
  let proposals = read(KEYS.proposals, []);
  let ratingHistory = read(KEYS.ratings, []);
  let mannerReviews = read(KEYS.manner, []);
  let communityPosts = read(KEYS.community, []);
  let monthlyRewards = read(KEYS.rewards, []);
  [[KEYS.matches,matches],[KEYS.archive,archiveMatches],[KEYS.polls,polls],[KEYS.proposals,proposals],[KEYS.ratings,ratingHistory],[KEYS.manner,mannerReviews],[KEYS.community,communityPosts],[KEYS.rewards,monthlyRewards],[SETTINGS_KEY,teamSettings]].forEach(([key,value])=>{
    if(localStorage.getItem(key)==null)localStorage.setItem(key,JSON.stringify(value));
  });
  let currentUser = localStorage.getItem(KEYS.user) || '';
  let selectedId = Number(new URLSearchParams(location.search).get('id') || new URLSearchParams(location.search).get('match'));
  if (!matches.some(m => m.id === selectedId)) selectedId = matches[0]?.id || 0;
  let selected = matches.find(m => m.id === selectedId) || matches[0] || null;
  let monthCursor = selected ? new Date(selected.date + 'T12:00:00') : new Date(); monthCursor.setDate(1);
  let viewMode = 'calendar';
  let teamPlayers = [];
  let teams = [];
  let mannerScore = 0;

  const scheduleFixes = {
    101:{title:'11월 26일 기흥호수공원 풋살',type:'예약 확정',venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'실제 예약 완료된 풋살 일정'},
    102:{title:'11월 28일 영덕 풋살',type:'예약 확정',venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 예약 완료된 풋살 일정'}
  };
  const schedulePatchKey='yongin_allstars_schedule_patch_20261126_v2';
  if(!localStorage.getItem(schedulePatchKey)){
    matches.forEach(m=>{ if(scheduleFixes[m.id]&&(m.venue||'').includes('확인'))Object.assign(m,scheduleFixes[m.id]); });
    [95,96].forEach(id=>{if(!matches.some(m=>m.id===id))matches.push(clone(defaults.find(m=>m.id===id)));});
    write(KEYS.matches,matches);localStorage.setItem(schedulePatchKey,'done');
  }
  const schedulePatchV3='yongin_allstars_schedule_patch_20261204_v3';
  if(!localStorage.getItem(schedulePatchV3)){
    const match29=matches.find(m=>m.id===107);
    if(match29) Object.assign(match29,{title:'12월 29일 영덕 풋살',type:'예약 일정',time:'20:00',endTime:'22:00',deadline:'2026-12-29T14:00',venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'화요일 저녁 실제 풋살 일정'});
    if(!matches.some(m=>m.id===108)) matches.push(clone(defaults.find(m=>m.id===108)));
    write(KEYS.matches,matches);localStorage.setItem(schedulePatchV3,'done');
  }

  function archiveOldCalendarMonths() {
    const now=new Date(), cutoff=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-01';
    const old=matches.filter(m=>m.date<cutoff);
    if(old.length){
      const merged=new Map(archiveMatches.map(m=>[m.id,m])); old.forEach(m=>merged.set(m.id,m));
      archiveMatches=Array.from(merged.values()).sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||'')));
      matches=matches.filter(m=>m.date>=cutoff); write(KEYS.archive,archiveMatches); write(KEYS.matches,matches);
    }
    if(!matches.length){ matches=defaults.filter(m=>m.date>=cutoff).map(clone); write(KEYS.matches,matches); }
    if(!matches.some(m=>m.id===selectedId)) selectedId=(matches.slice().sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0]||{}).id||0;
    selected=matches.find(m=>m.id===selectedId)||matches[0];
    monthCursor=selected?new Date(selected.date+'T12:00:00'):new Date(); monthCursor.setDate(1);
  }
  archiveOldCalendarMonths();

  function allMatches() { return matches.concat(archiveMatches); }
  function monthKey(date) { return String(date||'').slice(0,7); }
  function actualAttendance(match) { return match.attendanceConfirmed ? (match.actualAttendance||[]) : []; }
  function voteStatusFor(match,name) { return ['attend','maybe','absent'].find(key=>(match.votes[key]||[]).includes(name))||''; }
  function attendanceMetrics(name,month) {
    const profile=members.find(m=>m.name===name),joined=profile&&profile.joinedAt?profile.joinedAt.slice(0,10):'0000-00-00';
    const eligible=allMatches().filter(m=>m.attendanceConfirmed&&m.date>=joined&&(!month||monthKey(m.date)===month));
    let attended=0,responses=0,promised=0,fulfilled=0,noShow=0;
    eligible.forEach(match=>{const actual=actualAttendance(match).includes(name),vote=voteStatusFor(match,name);if(actual)attended+=1;if(vote)responses+=1;if(vote==='attend'){promised+=1;if(actual)fulfilled+=1;else noShow+=1;}});
    const matchIds=new Set(eligible.map(m=>m.id)),reviews=mannerReviews.filter(r=>r.targetName===name&&matchIds.has(r.matchId));
    const mannerAverage=reviews.length?reviews.reduce((sum,r)=>sum+Number(r.score),0)/reviews.length:0,mannerBonus=reviews.length>=3&&mannerAverage>=4.5?5:0;
    return {eligible:eligible.length,attended,responses,promised,fulfilled,noShow,attendanceRate:eligible.length?Math.round(attended/eligible.length*100):0,reliability:promised?Math.round(fulfilled/promised*100):0,mannerCount:reviews.length,mannerAverage,points:attended*10+fulfilled*3+responses*2-noShow*10+mannerBonus};
  }

  function member(name) { return members.find(m => m.name === name) || {name:name,score:5,position:'멀티',role:'게스트',attendance:0,games:0,wins:0,draws:0,losses:0,titles:0,goals:0}; }
  function toast(message) { const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(() => el.classList.remove('show'),2200); }
  async function copyText(text, success) { try { await navigator.clipboard.writeText(text); } catch (_) { const a=document.createElement('textarea'); a.value=text; a.style.position='fixed'; a.style.opacity='0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } toast(success || '복사했습니다.'); }
  function openModal(id) { $('#' + id).classList.add('open'); }
  function closeModal(id) { $('#' + id).classList.remove('open'); }
  function typeColor(type) { return type === '예약 일정' ? '#0284c7' : type.includes('확인') ? '#b77906' : '#078354'; }
  function formatDate(date,time,endTime) { const d=new Date(date+'T'+(time||'12:00')); const days=['일','월','화','수','목','금','토']; return (d.getMonth()+1)+'월 '+d.getDate()+'일('+days[d.getDay()]+') '+(time?(time+(endTime?'~'+endTime:'')):'시간 확인 중'); }
  function startAt(m) { return m.time ? new Date(m.date + 'T' + m.time + ':00') : null; }
  function cutoffAt(m) { const start=startAt(m); return start ? new Date(start.getTime() - 6*60*60*1000) : null; }
  function isAfterCutoff(m) { const cutoff=cutoffAt(m); return cutoff ? Date.now() >= cutoff.getTime() : false; }
  function maskPhone(phone) { const digits=String(phone||'').replace(/\D/g,''); return digits.length >= 8 ? digits.slice(0,3)+'-****-'+digits.slice(-4) : '연락처 비공개'; }
  function isCompletedMatch(m) { if(m.type==='경기 완료') return true; const end=m.endTime||m.time; return !!end&&Date.now()>=new Date(m.date+'T'+end+':00').getTime(); }
  async function reviewerHash(matchId,name) {
    const input='yongin-allstars-manner-v1|'+matchId+'|'+name;
    if(crypto&&crypto.subtle){ const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input)); return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join(''); }
    let hash=2166136261; for(let i=0;i<input.length;i++){hash^=input.charCodeAt(i);hash=Math.imul(hash,16777619);} return 'local-'+(hash>>>0).toString(16);
  }
  async function loginHash(name,pin) {
    const input='ggfc-member-login-v1|'+name.trim().toLowerCase()+'|'+pin;
    if(crypto&&crypto.subtle){ const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input)); return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join(''); }
    let hash=2166136261; for(let i=0;i<input.length;i++){hash^=input.charCodeAt(i);hash=Math.imul(hash,16777619);} return 'local-'+(hash>>>0).toString(16);
  }

  function classify(m) {
    const cutoff=isAfterCutoff(m);
    const regular=(m.votes.attend||[]).map((name,i)=>({name:name,kind:'정회원',order:i}));
    const maybes=(m.votes.maybe||[]).map((name,i)=>({name:name,kind:'미정',order:100+i}));
    if (!cutoff) regular.push.apply(regular, maybes);
    const pre=(m.votes.guests||[]).filter(g=>g.type==='가입 전 참가').map((g,i)=>({name:g.name,kind:g.type,guest:g,order:200+i}));
    const guests=(m.votes.guests||[]).filter(g=>g.type!=='가입 전 참가').map((g,i)=>({name:g.name,kind:g.type,guest:g,order:300+i}));
    const pool=regular.concat(pre,guests).sort((a,b)=>a.order-b.order);
    const confirmed=pool.slice(0,m.capacity);
    const waiting=pool.slice(m.capacity);
    if (!cutoff) maybes.forEach(x=>{ const found=confirmed.find(p=>p.name===x.name); if (found) found.kind='미정'; });
    const absent=(m.votes.absent||[]).map(name=>({name:name,kind:'불참'}));
    if (cutoff) maybes.forEach(x=>absent.push({name:x.name,kind:'미정→불참'}));
    return {confirmed:confirmed,waiting:waiting,absent:absent,cutoff:cutoff};
  }

  function renderUser() {
    const m=member(currentUser);
    $('#userName').textContent=currentUser||'비회원 방문자';
    $('#userRole').textContent=currentUser?(m.position+' · '+m.role):'로그인·회원가입';
    $('#avatar').textContent=currentUser?currentUser.slice(-1):'방';
    renderAuthModal();
  }

  function renderAuthModal() {
    const logged=!!currentUser, m=member(currentUser);
    $('#loggedInPanel').classList.toggle('hidden',!logged); $('#authForms').classList.toggle('hidden',logged);
    if(logged){ $('#loginAvatar').textContent=currentUser.slice(-1); $('#loggedInName').textContent=currentUser; $('#loggedInMeta').textContent=m.position+' · '+m.role+' · 공용 서버에 로그인됨'; }
  }

  function setAuthTab(tab) {
    $$('.auth-tab').forEach(b=>b.classList.toggle('active',b.dataset.authTab===tab));
    $$('.auth-pane').forEach(p=>p.classList.toggle('active',p.id===(tab==='login'?'loginForm':'signupForm')));
  }

  async function loginMember(event) {
    event.preventDefault(); const name=$('#loginName').value.trim(),pin=$('#loginPin').value.trim();
    if(!/^\d{4}$/.test(pin)) return toast('전화번호 뒤 4자리를 입력해 주세요.');
    try {
      const data=await window.GGFCServer.login(name,pin); members=data.members||[];currentUser=data.currentUser||'';
      event.target.reset(); renderUser();renderMembers();renderDetail();resetMannerChoices();renderManner();renderStats();renderHome();renderMy();closeModal('userModal');toast(currentUser+'님, 로그인했습니다.');
    } catch(error) { toast(error.message); }
  }

  async function signupMember(event) {
    event.preventDefault(); const name=$('#signupName').value.trim(),phone=$('#signupPhone').value.replace(/\D/g,''),position=$('#signupPosition').value;
    if(name.length<2)return toast('이름을 2자 이상 입력해 주세요.'); if(!/^01\d{8,9}$/.test(phone))return toast('전화번호를 정확히 입력해 주세요.');
    try {
      const data=await window.GGFCServer.signup(name,phone,position);members=data.members||[];currentUser=data.currentUser||name;
      event.target.reset();renderUser();renderMembers();renderManner();renderStats();renderHome();renderMy();closeModal('userModal');toast(name+'님, 서버 회원가입과 로그인이 완료됐습니다.');
    } catch(error) { toast(error.message); }
  }

  async function logoutMember() {
    try { const data=await window.GGFCServer.logout();members=data.members||members; } catch (_) {}
    currentUser='';localStorage.removeItem(KEYS.user);setAuthTab('login');renderUser();renderMembers();renderDetail();resetMannerChoices();renderManner();renderHome();renderMy();closeModal('userModal');toast('로그아웃했습니다.');
  }

  function applyTeamSettings() {
    $('#siteTitle').textContent=teamSettings.teamName+' Match Hub';
    $('#siteEyebrow').textContent=teamSettings.eyebrow||teamSettings.teamName.toUpperCase();
    document.title=teamSettings.teamName+' 매치 허브';
  }

  function upcomingMatches() {
    return matches.filter(m=>{
      const end=m.endTime||m.time||'23:59';
      return new Date(m.date+'T'+end+':00').getTime()>=Date.now();
    }).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  }

  function ddayLabel(match) {
    const today=new Date(); today.setHours(0,0,0,0);
    const day=new Date(match.date+'T00:00:00');
    const diff=Math.round((day.getTime()-today.getTime())/86400000);
    return diff===0?'D-DAY':diff>0?'D-'+diff:'종료';
  }

  function openHomeMatch(id) {
    const match=matches.find(m=>m.id===id);
    if(!match) return;
    selectedId=id; selected=match; monthCursor=new Date(match.date+'T12:00:00'); monthCursor.setDate(1);
    history.replaceState(null,'',location.pathname+'?id='+id); renderSchedule(); renderDetail(); renderTeamSelect(); setTab('schedule');
    setTimeout(()=>$('#detailCard').scrollIntoView({behavior:'smooth',block:'start'}),250);
  }

  function renderHome() {
    const upcoming=upcomingMatches(), next=upcoming[0];
    const announcement=communityPosts.filter(post=>post.category==='공지').sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))[0];
    $('#teamAnnouncement').classList.toggle('hidden',!announcement);
    if(announcement){$('#announcementTitle').textContent=announcement.title;$('#announcementBody').textContent=announcement.body;}
    if(next){
      const lists=classify(next);
      $('#nextMatchStatus').textContent=next.type;
      $('#nextMatchDday').textContent=ddayLabel(next);
      $('#nextMatchTitle').textContent=next.title;
      $('#nextMatchDate').textContent=formatDate(next.date,next.time,next.endTime);
      $('#nextMatchVenue').textContent='📍 '+next.venue;
      $('#goNextMatch').disabled=false;
      $('#homeKpis').innerHTML='<div><span>예정 경기</span><strong>'+upcoming.length+'회</strong><small>등록된 향후 일정</small></div><div><span>다음 경기 참가</span><strong>'+lists.confirmed.length+'/'+next.capacity+'명</strong><small>현재 브라우저 기준</small></div><div><span>활동 회원</span><strong>'+members.length+'명</strong><small>새 팀 명단</small></div><div><span>주요 구장</span><strong>'+esc(teamSettings.primaryVenue.replace(' 풋살장',''))+'</strong><small>용인 기흥</small></div>';
    } else {
      $('#nextMatchStatus').textContent='일정 대기'; $('#nextMatchDday').textContent='NEXT'; $('#nextMatchTitle').textContent='새 경기 일정을 준비 중입니다'; $('#nextMatchDate').textContent='운영진 공지를 확인해 주세요.'; $('#nextMatchVenue').textContent=''; $('#goNextMatch').disabled=true;
      $('#homeKpis').innerHTML='<div><span>예정 경기</span><strong>0회</strong><small>새 일정 대기</small></div><div><span>활동 회원</span><strong>'+members.length+'명</strong><small>새 팀 명단</small></div><div><span>기본 정원</span><strong>'+teamSettings.defaultCapacity+'명</strong><small>경기별 변경 가능</small></div><div><span>주요 구장</span><strong>'+esc(teamSettings.primaryVenue.replace(' 풋살장',''))+'</strong><small>용인 기흥</small></div>';
    }
    $('#homeUpcoming').innerHTML=upcoming.length?upcoming.slice(0,4).map(m=>'<button class="upcoming-card" data-id="'+m.id+'" type="button"><span class="upcoming-date"><b>'+Number(m.date.slice(5,7))+'월</b><strong>'+Number(m.date.slice(8,10))+'</strong></span><span><strong>'+esc(m.title)+'</strong><small>'+esc(formatDate(m.date,m.time,m.endTime))+' · '+esc(m.venue)+'</small></span><em>'+ddayLabel(m)+'</em></button>').join(''):'<p class="empty">등록된 예정 경기가 없습니다.</p>';
    $$('.upcoming-card').forEach(button=>button.addEventListener('click',()=>openHomeMatch(Number(button.dataset.id))));
  }

  function renderMy() {
    const logged=!!currentUser, profile=members.find(item=>item.name===currentUser);
    $('#myLoginGate').classList.toggle('hidden',logged);
    $('#myDashboard').classList.toggle('hidden',!logged);
    $('#myRoleBadge').textContent=profile?.role||'로그인 필요';
    if(!logged||!profile)return;
    const all=attendanceMetrics(currentUser), month=attendanceMetrics(currentUser,ymd(new Date()).slice(0,7));
    $('#myAvatar').textContent=currentUser.slice(-1);$('#myName').textContent=currentUser;$('#myRole').textContent=profile.role;
    $('#myMeta').textContent=profile.position+' · 가입 '+new Date(profile.joinedAt).toLocaleDateString('ko-KR');$('#myScore').textContent=Number(profile.score||5).toFixed(1);
    $('#myKpis').innerHTML='<div><span>누적 실제 참석</span><strong>'+all.attended+'회</strong></div><div><span>누적 출석률</span><strong>'+all.attendanceRate+'%</strong></div><div><span>약속 이행률</span><strong>'+all.reliability+'%</strong></div><div><span>이번 달 포인트</span><strong>'+month.points+'P</strong></div>';
    const upcoming=upcomingMatches().slice(0,6);
    $('#myUpcoming').innerHTML=upcoming.length?upcoming.map(match=>{const vote=voteStatusFor(match,currentUser),label={attend:'참석',maybe:'미정',absent:'불참'}[vote]||'미투표';return '<button class="my-match-row" data-id="'+match.id+'" type="button"><span><strong>'+esc(match.title)+'</strong><small>'+esc(formatDate(match.date,match.time,match.endTime))+' · '+esc(match.venue)+'</small></span><em class="my-vote '+vote+'">'+label+'</em></button>';}).join(''):'<p class="empty">다가오는 경기가 없습니다.</p>';
    $$('.my-match-row').forEach(button=>button.addEventListener('click',()=>openHomeMatch(Number(button.dataset.id))));
    $('#myPosition').value=profile.position||'멀티';
    $('#myPhone').value=profile.phone&&profile.phone.replace(/\D/g,'').length>=10?profile.phone:'';
    $('#myPhone').placeholder=profile.phone?'현재 번호 끝 '+profile.phone.slice(-4):'010-1234-5678';
  }

  async function saveMyProfile(event) {
    event.preventDefault();
    const phone=$('#myPhone').value.trim();
    if(phone && !/^01\d{8,9}$/.test(phone.replace(/\D/g,'')))return toast('전화번호를 정확히 입력해 주세요.');
    try {
      const oldPin=member(currentUser).phone?.slice(-4), data=await window.GGFCServer.updateProfile($('#myPosition').value,phone);
      members=data.members||members;renderUser();renderMembers();renderMy();
      const newPin=member(currentUser).phone?.slice(-4);toast(oldPin&&newPin&&oldPin!==newPin?'프로필을 저장했습니다. 다음 로그인 번호는 '+newPin+'입니다.':'프로필을 저장했습니다.');
    } catch(error){toast(error.message);}
  }

  async function shareSite() {
    const data={title:document.title,text:'용인 Give & Go GGFC 일정과 참가 현황을 확인해 보세요.',url:location.origin+location.pathname};
    if(navigator.share){ try { await navigator.share(data); return; } catch(error) { if(error&&error.name==='AbortError') return; } }
    copyText(data.url,'GGFC 사이트 주소를 복사했습니다.');
  }

  function copyJoinTemplate() {
    copyText(['[GGFC 가입 / 게스트 문의]','이름:','출생년도:','주 포지션:','풋살 경력:','참가 희망일:'].join('\n'),'가입 문의 양식을 복사했습니다.');
  }

  function renderCalendar() {
    $('#monthLabel').textContent=monthCursor.getFullYear()+'년 '+(monthCursor.getMonth()+1)+'월';
    const first=new Date(monthCursor), start=new Date(first); start.setDate(first.getDate()-first.getDay());
    const daysInMonth=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
    const cellCount=Math.max(35,Math.ceil((first.getDay()+daysInMonth)/7)*7);
    const cells=[];
    for(let i=0;i<cellCount;i++){ const d=new Date(start); d.setDate(start.getDate()+i); const date=ymd(d); const outside=d.getMonth()!==monthCursor.getMonth(); const dayMatches=outside?[]:matches.filter(m=>m.date===date); const today=date===ymd(new Date()); cells.push('<button class="day '+(outside?'muted ':'')+(today?'today ':'')+(dayMatches.length?'has-match':'')+'" data-date="'+date+'" type="button"><span class="date-num">'+(outside?'':d.getDate())+'</span>'+dayMatches.map(m=>'<span class="event-dot" style="--event:'+typeColor(m.type)+'"><b>'+esc(m.time?(m.time+(m.endTime?'~'+m.endTime:'')):'시간 확인')+'</b><small>'+esc(m.venue.replace(' 풋살장','').replace('레스피아',''))+'</small></span>').join('')+'</button>'); }
    $('#calendar').innerHTML=cells.join('');
    $$('.day[data-date]').forEach(b=>b.addEventListener('click',()=>{ const m=matches.find(x=>x.date===b.dataset.date); if(m) selectMatch(m.id); }));
  }

  function renderList() {
    const sorted=matches.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    $('#listView').innerHTML=sorted.map(m=>{ const lists=classify(m); return '<button class="match-card '+(m.id===selectedId?'selected':'')+'" data-id="'+m.id+'" type="button"><span class="badge">'+esc(m.type)+'</span><strong>'+esc(m.title)+'</strong><div class="meta">'+formatDate(m.date,m.time,m.endTime)+'<br>'+esc(m.venue)+' · 확정 '+lists.confirmed.length+'/'+m.capacity+'명</div></button>'; }).join('');
    $$('.match-card').forEach(b=>b.addEventListener('click',()=>selectMatch(Number(b.dataset.id))));
  }

  function renderSchedule() {
    renderCalendar(); renderList();
    $('#calendarView').classList.toggle('hidden',viewMode!=='calendar'); $('#listView').classList.toggle('hidden',viewMode!=='list');
    $$('.seg-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===viewMode));
    $('#archiveNotice').textContent='지난달 일정은 삭제 없이 보관함으로 이동 · 보관 '+archiveMatches.length+'건';
  }

  function renderArchive() {
    const select=$('#archiveMonth'),months=Array.from(new Set(archiveMatches.map(m=>monthKey(m.date)))).sort().reverse(),current=select.value;
    select.innerHTML=months.length?months.map(month=>'<option value="'+month+'" '+(month===current?'selected':'')+'>'+month.replace('-','년 ')+'월</option>').join(''):'<option value="">보관된 경기 없음</option>';
    const chosen=select.value||months[0],list=archiveMatches.filter(m=>monthKey(m.date)===chosen).sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||'')));
    $('#archiveList').innerHTML=list.length?list.map(match=>{const actual=actualAttendance(match),voted=(match.votes.attend||[]).length+(match.votes.maybe||[]).length+(match.votes.absent||[]).length,query=encodeURIComponent((match.venue||'')+' '+(match.address||''));return '<article class="archive-card"><div><span class="badge">'+esc(match.type)+'</span><h3>'+esc(match.title)+'</h3><p>'+esc(formatDate(match.date,match.time,match.endTime))+' · '+esc(match.venue)+'</p><small>투표 '+voted+'명 · 실제 참석 '+(match.attendanceConfirmed?actual.length+'명 확정':'미확정')+' · 매너평가 '+mannerReviews.filter(r=>r.matchId===match.id).length+'건</small></div><div class="archive-actions"><a class="btn small map-kakao" target="_blank" rel="noopener noreferrer" href="https://map.kakao.com/link/search/'+query+'">카카오맵</a><a class="btn small map-naver" target="_blank" rel="noopener noreferrer" href="https://map.naver.com/p/search/'+query+'">네이버지도</a></div></article>';}).join(''):'<div class="empty-admin">아직 보관된 지난 경기가 없습니다.</div>';
  }

  function personPill(p) {
    const extra=p.guest?' · '+maskPhone(p.guest.phone):'';
    return '<li>'+esc(p.name)+' <small>'+esc(p.kind)+esc(extra)+'</small></li>';
  }

  function renderDetail() {
    selected=matches.find(m=>m.id===selectedId) || matches[0];
    const lists=classify(selected);
    $('#detailType').textContent=selected.type; $('#detailTitle').textContent=selected.title+' · '+formatDate(selected.date,selected.time,selected.endTime);
    const cutoff=cutoffAt(selected);
    $('#detailDeadline').textContent=selected.deadline&&cutoff?'투표 마감 '+selected.deadline.replace('T',' ')+' · 6시간 컷오프 '+isoLocal(cutoff).replace('T',' '):'시간과 투표 마감은 최신 예약 공지 확인 필요';
    $('#venueName').textContent='구장: '+selected.venue; $('#venueAddress').textContent='주소: '+selected.address; $('#venueParking').textContent='주차: '+selected.parking; $('#venueNote').textContent='안내: '+selected.note; $('#venueCost').textContent='비용: '+selected.cost;
    const mapQuery=encodeURIComponent((selected.venue||'')+' '+(selected.address||''));
    $('#kakaoMapLink').href='https://map.kakao.com/link/search/'+mapQuery;
    $('#naverMapLink').href='https://map.naver.com/p/search/'+mapQuery;
    $('#shareLink').value=location.origin+location.pathname+'?id='+selected.id;
    $('#matchKpis').innerHTML='<div><strong>'+lists.confirmed.length+'</strong><span>확정</span></div><div><strong>'+Math.max(0,selected.capacity-lists.confirmed.length)+'</strong><span>남은 자리</span></div><div><strong>'+lists.waiting.length+'</strong><span>대기</span></div><div><strong>'+selected.capacity+'</strong><span>정원</span></div>';
    $('#attendTitle').textContent='✅ 참석 확정 '+lists.confirmed.length+'명'; $('#waitingTitle').textContent='⏳ 대기 '+lists.waiting.length+'명'; $('#absentTitle').textContent='❌ 불참 '+lists.absent.length+'명';
    $('#attendList').innerHTML=lists.confirmed.length?lists.confirmed.map(personPill).join(''):'<li class="empty">아직 없습니다.</li>';
    $('#waitingList').innerHTML=lists.waiting.length?lists.waiting.map(personPill).join(''):'<li class="empty">대기자가 없습니다.</li>';
    $('#absentList').innerHTML=lists.absent.length?lists.absent.map(personPill).join(''):'<li class="empty">아직 없습니다.</li>';
    $$('.vote').forEach(b=>b.classList.toggle('selected',currentUser && (selected.votes[b.dataset.vote]||[]).includes(currentUser)));
    updateCountdown();
  }

  function updateCountdown() {
    if(!selected) return;
    if(!selected.deadline){ $('#countdown').textContent='확인 중'; return; }
    const diff=new Date(selected.deadline).getTime()-Date.now();
    if(diff<=0){ $('#countdown').textContent='마감'; return; }
    const h=Math.floor(diff/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
    $('#countdown').textContent=pad(h)+':'+pad(m)+':'+pad(s);
  }

  function selectMatch(id) {
    selectedId=id; selected=matches.find(m=>m.id===id); monthCursor=new Date(selected.date+'T12:00:00'); monthCursor.setDate(1);
    history.replaceState(null,'',location.pathname+'?id='+id); renderSchedule(); renderDetail(); renderTeamSelect(); $('#detailCard').scrollIntoView({behavior:'smooth',block:'start'});
  }

  function castVote(status) {
    if(!currentUser){ openModal('userModal'); return toast('먼저 접속 선수를 선택해 주세요.'); }
    const before=['attend','maybe','absent'].find(k=>(selected.votes[k]||[]).includes(currentUser));
    if(isAfterCutoff(selected) && before && before!=='maybe' && before!==status) return toast('시작 6시간 전부터 기존 투표는 변경할 수 없습니다.');
    ['attend','maybe','absent'].forEach(k=>selected.votes[k]=(selected.votes[k]||[]).filter(n=>n!==currentUser));
    selected.votes[status].push(currentUser); write(KEYS.matches,matches); renderSchedule(); renderDetail(); renderHome(); toast('참석 상태를 반영했습니다.');
  }

  function applyGuest(event) {
    event.preventDefault();
    if(!currentUser){openModal('userModal');return toast('게스트 신청은 회원 로그인 후 등록할 수 있습니다.');}
    if(isAfterCutoff(selected)) return toast('게스트 신청은 경기 6시간 전에 마감됩니다.');
    const birth=$('#guestBirth').value.trim(), phone=$('#guestPhone').value.trim();
    if(!/^(19|20)\d{2}$/.test(birth)) return toast('출생년도를 4자리로 입력해 주세요.');
    if(phone.replace(/\D/g,'').length<10) return toast('연락처를 정확히 입력해 주세요.');
    const guest={name:$('#guestName').value.trim(),type:$('#guestType').value,birth:birth,phone:phone,score:Number($('#guestSkill').value),registrar:currentUser,createdAt:new Date().toISOString()};
    selected.votes.guests=selected.votes.guests||[]; selected.votes.guests.push(guest); write(KEYS.matches,matches); event.target.reset(); renderSchedule(); renderDetail(); renderHome(); toast('게스트 신청을 접수했습니다.');
  }

  function rosterText() { const x=classify(selected); return ['⚽ '+teamSettings.teamName+' 참석 명단',formatDate(selected.date,selected.time,selected.endTime),selected.venue,'','✅ 확정 '+x.confirmed.length+'명',x.confirmed.map((p,i)=>(i+1)+'. '+p.name+(p.kind==='정회원'?'':' ('+p.kind+')')).join('\n'),'','⏳ 대기 '+x.waiting.length+'명',x.waiting.map((p,i)=>(i+1)+'. '+p.name).join('\n')].join('\n'); }
  function promoText() { const x=classify(selected); return ['⚽ '+teamSettings.teamName+' 풋살 모집','📅 '+formatDate(selected.date,selected.time,selected.endTime),'📍 '+selected.venue,'💰 '+selected.cost,'👥 '+x.confirmed.length+'/'+selected.capacity+'명 (남은 '+Math.max(0,selected.capacity-x.confirmed.length)+'자리)','⏰ 투표 마감 '+(selected.deadline?selected.deadline.replace('T',' '):'확인 중'),'','과격한 몸싸움·욕설·훈수 없이 즐겁게 운동합니다.'].join('\n'); }

  function scheduleListText() {
    const sorted=matches.slice().sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
    return ['⚽ '+teamSettings.teamName+' 풋살 일정',''].concat(sorted.map(m=>'✅ '+formatDate(m.date,m.time,m.endTime)+' · '+m.venue+(m.type.includes('확인')?' ['+m.type+']':''))).join('\n');
  }

  function venueFromText(text) {
    if(/기흥\s*호수/.test(text))return {venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용'};
    if(/영덕/.test(text))return {venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용'};
    if(/기흥\s*다목적/.test(text))return {venue:'기흥다목적구장',address:'주소 최신 공지 확인',parking:'시설 주차장 이용'};
    return {venue:'장소 확인 중',address:'최신 예약 공지 확인',parking:'최종 장소 공지 확인'};
  }

  function parseBulkLine(line) {
    const source=line.trim(); if(!source)return null;
    const dateMatch=source.match(/(?:(\d{4})[.\-/년]\s*)?(\d{1,2})[.\-/월]\s*(\d{1,2})(?:일)?/);
    if(!dateMatch)return {error:'날짜 없음',source:source};
    const now=new Date(),month=Number(dateMatch[2]),day=Number(dateMatch[3]); let year=Number(dateMatch[1]||now.getFullYear());
    if(!dateMatch[1]&&month<now.getMonth()+1-6)year+=1;
    const testDate=new Date(year,month-1,day); if(testDate.getFullYear()!==year||testDate.getMonth()!==month-1||testDate.getDate()!==day)return {error:'날짜 오류',source:source};
    const rest=source.replace(dateMatch[0],' '),timeMatch=rest.match(/(\d{1,2})(?::(\d{2}))?\s*시?\s*(?:~|–|—|-|부터)\s*(\d{1,2})(?::(\d{2}))?\s*시?/);
    if(!timeMatch)return {error:'시간 범위 없음',source:source};
    const sh=Number(timeMatch[1]),sm=Number(timeMatch[2]||0),eh=Number(timeMatch[3]),em=Number(timeMatch[4]||0); if(sh>23||eh>23||sm>59||em>59)return {error:'시간 오류',source:source};
    const date=year+'-'+pad(month)+'-'+pad(day),time=pad(sh)+':'+pad(sm),endTime=pad(eh)+':'+pad(em),venueInfo=venueFromText(source),start=new Date(date+'T'+time+':00'); start.setHours(start.getHours()-6);
    const shortVenue=venueInfo.venue.replace(' 풋살장','').replace('구장','');
    return {title:month+'월 '+day+'일 '+shortVenue+' 풋살',type:venueInfo.venue.includes('확인')?'장소 확인':'예약 일정',date:date,time:time,endTime:endTime,deadline:isoLocal(start),capacity:Number(teamSettings.defaultCapacity||18),venue:venueInfo.venue,address:venueInfo.address,parking:venueInfo.parking,note:'일괄 입력 · 원문: '+source,cost:teamSettings.defaultFee||'공지 확인',votes:emptyVotes()};
  }

  function parsedBulkEntries() { return $('#bulkScheduleText').value.split(/\n+/).map(parseBulkLine).filter(Boolean); }
  function previewBulkSchedule() {
    const entries=parsedBulkEntries(); $('#bulkSchedulePreview').textContent=entries.length?entries.map((m,i)=>m.error?'⚠️ '+(i+1)+'줄 '+m.error+' · '+m.source:'✅ '+formatDate(m.date,m.time,m.endTime)+' · '+m.venue).join('\n'):'입력한 일정이 여기에 미리 정리됩니다.';
  }
  function addBulkSchedules(event) {
    event.preventDefault(); const entries=parsedBulkEntries(),valid=entries.filter(m=>!m.error),existing=new Set(matches.map(m=>m.date+'|'+m.time+'|'+m.venue)),added=[]; let nextId=Math.max.apply(null,matches.concat(archiveMatches).map(m=>m.id).concat([0]))+1;
    valid.forEach(m=>{const key=m.date+'|'+m.time+'|'+m.venue;if(!existing.has(key)){m.id=nextId++;matches.push(m);existing.add(key);added.push(m);}});
    if(!added.length)return toast(entries.some(m=>m.error)?'등록할 수 있는 일정이 없습니다. 입력 형식을 확인해 주세요.':'새로운 일정이 없습니다.');
    write(KEYS.matches,matches);$('#bulkScheduleText').value='';previewBulkSchedule();closeModal('bulkScheduleModal');selectedId=added[0].id;selected=added[0];monthCursor=new Date(selected.date+'T12:00:00');monthCursor.setDate(1);renderSchedule();renderDetail();renderTeamSelect();renderHome();toast(added.length+'개 일정을 정리해 등록했습니다'+(entries.length>valid.length?' · 오류 '+(entries.length-valid.length)+'줄 제외':'')+'.');
  }

  function initializeMatchForm() { const d=new Date(); d.setDate(d.getDate()+7); d.setHours(20,0,0,0); $('#matchDate').value=ymd(d); $('#matchTime').value='20:00'; const deadline=new Date(d); deadline.setHours(deadline.getHours()-6); $('#matchDeadline').value=isoLocal(deadline); }
  function addMatch(event) {
    event.preventDefault(); const id=Math.max.apply(null,matches.map(m=>m.id).concat([0]))+1; const date=$('#matchDate').value,time=$('#matchTime').value,type=$('#matchType').value;
    const venue=$('#matchVenue').value.trim(), label=date.slice(5).replace('-','월 ')+'일 '+venue.replace(' 풋살장','')+' 풋살';
    matches.push({id:id,title:label,type:type,date:date,time:time,endTime:pad((Number(time.slice(0,2))+2)%24)+':'+time.slice(3),deadline:$('#matchDeadline').value,capacity:Number($('#matchCapacity').value),venue:venue,address:$('#matchAddress').value.trim(),parking:'시설 주차장 이용',note:$('#matchNote').value.trim(),cost:$('#matchCost').value.trim(),votes:{attend:[],maybe:[],absent:[],guests:[]}});
    write(KEYS.matches,matches); closeModal('matchModal'); selectMatch(id); toast('새 일정을 등록했습니다.');
  }

  function setTab(tab) {
    $$('.tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab)); $$('.section').forEach(s=>s.classList.toggle('active',s.id===tab+'Section'));
    if(tab==='home') renderHome(); if(tab==='my') renderMy(); if(tab==='members') renderMembers(); if(tab==='polls') renderPolls(); if(tab==='manner') renderManner(); if(tab==='stats') renderStats(); if(tab==='team') renderProposals(); if(tab==='community') renderCommunity(); window.scrollTo({top:0,behavior:'smooth'});
  }

  function renderTeamSelect() { $('#teamMatchSelect').innerHTML=matches.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(m=>'<option value="'+m.id+'" '+(m.id===selectedId?'selected':'')+'>'+formatDate(m.date,m.time)+' · '+esc(m.title)+'</option>').join(''); }
  function avg(team) { return team.length ? team.reduce((s,p)=>s+Number(p.score||5),0)/team.length : 0; }
  function averageDiff(groups) { const avgs=groups.filter(g=>g.length).map(avg); return avgs.length?Math.max.apply(null,avgs)-Math.min.apply(null,avgs):0; }
  function separated() { return true; }
  function objective(groups) {
    const sizes=groups.map(g=>g.length), sizeDiff=Math.max.apply(null,sizes)-Math.min.apply(null,sizes);
    return averageDiff(groups)*100 + Math.max(0,sizeDiff-1)*1000 + (separated(groups)?0:10000);
  }
  function balance(players) {
    const count=players.length>=13?3:2; const groups=Array.from({length:count},()=>[]);
    players.slice().sort((a,b)=>b.score-a.score).forEach((p,i)=>{ const direction=Math.floor(i/count)%2===0?i%count:count-1-(i%count); groups[direction].push(Object.assign({},p)); });
    let best=objective(groups);
    for(let pass=0;pass<250;pass++){
      let changed=false;
      for(let a=0;a<count;a++) for(let b=a+1;b<count;b++) for(let i=0;i<groups[a].length;i++) for(let j=0;j<groups[b].length;j++){
        const next=groups.map(g=>g.slice()); const t=next[a][i]; next[a][i]=next[b][j]; next[b][j]=t; const score=objective(next);
        if(score+0.0001<best){ groups.splice(0,groups.length,...next); best=score; changed=true; }
      }
      if(!changed) break;
    }
    return groups;
  }
  function renderTeams() {
    if(!teams.length){ $('#teamSummary').innerHTML='<span class="empty">일정 또는 명단을 선택하면 팀이 표시됩니다.</span>'; $('#teams').innerHTML=''; return; }
    const diff=averageDiff(teams), ok=diff<=0.5 && separated(teams); $('#teamSummary').innerHTML=teams.map((g,i)=>'<span class="metric">TEAM '+String.fromCharCode(65+i)+' · '+g.length+'명 · 평균 <b>'+avg(g).toFixed(2)+'</b></span>').join('')+'<span class="metric '+(ok?'good':'warn')+'">평균차 <b>'+diff.toFixed(2)+'</b> · '+(ok?'목표 충족':'조정 필요')+'</span>';
    const colors=['#19d38a','#38bdf8','#fbbf24']; $('#teams').innerHTML=teams.map((g,i)=>'<div class="team" data-team="'+i+'" style="--team-color:'+colors[i]+'"><h3><span>TEAM '+String.fromCharCode(65+i)+'</span><span>'+g.length+'명</span></h3><ul class="team-list">'+g.map(p=>'<li class="player" draggable="true" data-name="'+esc(p.name)+'"><span>'+esc(p.name)+' <small>'+esc(p.position)+'</small></span><span class="score">'+Number(p.score).toFixed(1)+'</span></li>').join('')+'</ul></div>').join('');
    bindDrag();
  }
  function bindDrag() {
    let moving=''; $$('.player').forEach(p=>p.addEventListener('dragstart',()=>{moving=p.dataset.name;}));
    $$('.team').forEach(t=>{ t.addEventListener('dragover',e=>{e.preventDefault();t.classList.add('drop-over');}); t.addEventListener('dragleave',()=>t.classList.remove('drop-over')); t.addEventListener('drop',e=>{e.preventDefault();t.classList.remove('drop-over'); const from=teams.findIndex(g=>g.some(p=>p.name===moving)),to=Number(t.dataset.team); if(from<0||from===to)return; if(Math.abs((teams[to].length+1)-(teams[from].length-1))>1)return toast('팀 인원 차이는 1명을 넘길 수 없습니다.'); const idx=teams[from].findIndex(p=>p.name===moving); teams[to].push(teams[from].splice(idx,1)[0]); renderTeams(); }); });
  }
  function loadTeamFromMatch() { const id=Number($('#teamMatchSelect').value), m=matches.find(x=>x.id===id), lists=classify(m); let people=lists.confirmed.slice(); if($('#includeWaiting').checked) people=people.concat(lists.waiting); teamPlayers=people.map(p=>p.guest?{name:p.name,score:Number(p.guest.score||5),position:'게스트'}:member(p.name)); if(teamPlayers.length<4)return toast('편성할 인원이 4명 미만입니다.'); teams=balance(teamPlayers); renderTeams(); toast(teamPlayers.length+'명을 '+teams.length+'팀으로 편성했습니다.'); }
  function splitNames(text) { return Array.from(new Set(text.split(/[\s,\/]+/).map(s=>s.trim()).filter(Boolean))); }
  function teamsText() { return ['⚽ '+teamSettings.teamName+' 팀 편성','평균점수 차이 '+averageDiff(teams).toFixed(2),''].concat(teams.map((g,i)=>'【TEAM '+String.fromCharCode(65+i)+'】 '+g.length+'명 · 평균 '+avg(g).toFixed(2)+'\n'+g.map((p,n)=>(n+1)+'. '+p.name).join('\n'))).join('\n\n'); }
  function saveProposal() { if(!teams.length)return toast('먼저 팀을 편성해 주세요.'); proposals.unshift({id:Date.now(),author:currentUser||'비회원',createdAt:new Date().toISOString(),avgDiff:Number(averageDiff(teams).toFixed(2)),teams:clone(teams)}); proposals=proposals.slice(0,8); write(KEYS.proposals,proposals); renderProposals(); toast('팀 편성 제안을 저장했습니다.'); }
  function renderProposals() { $('#proposalLog').innerHTML=proposals.length?'<h3>최근 팀 제안</h3>'+proposals.slice(0,4).map((p,i)=>'<div class="proposal"><span>#'+(proposals.length-i)+' · '+esc(p.author)+'</span><strong>평균차 '+p.avgDiff.toFixed(2)+'</strong><small>'+new Date(p.createdAt).toLocaleString('ko-KR')+'</small></div>').join(''):''; }

  function renderMembers() {
    const admin=member(currentUser).role.includes('운영진'),q=$('#memberSearch').value.trim(),pos=$('#memberPosition').value,sort=$('#memberSort').value; let list=members.filter(m=>(!q||m.name.includes(q))&&(!pos||m.position===pos));
    list.sort(sort==='name'?(a,b)=>a.name.localeCompare(b.name,'ko'):sort==='attendance'?(a,b)=>attendanceMetrics(b.name).attendanceRate-attendanceMetrics(a.name).attendanceRate:(a,b)=>b.score-a.score);
    const metrics=members.map(m=>attendanceMetrics(m.name)),avgAttendance=metrics.length?Math.round(metrics.reduce((s,m)=>s+m.attendanceRate,0)/metrics.length):0,avgRating=members.length?members.reduce((s,m)=>s+m.score,0)/members.length:0;
    $('#memberKpis').innerHTML='<div><span>활동 회원</span><strong>'+members.length+'명</strong></div><div><span>평균 출석률</span><strong>'+avgAttendance+'%</strong></div><div><span>평균 평점</span><strong>'+avgRating.toFixed(2)+'</strong></div><div><span>운영진</span><strong>'+members.filter(m=>m.role.includes('운영진')).length+'명</strong></div>';
    $('#memberTable').innerHTML=list.length?list.map(m=>{const activity=attendanceMetrics(m.name);return '<tr><td><b>'+esc(m.name)+'</b><small class="member-phone">'+(m.phone?esc('010-****-'+m.phone.slice(-4)):'간편로그인 미등록')+'</small></td><td><span class="role-chip">'+esc(m.role)+'</span></td><td>'+esc(m.position)+'</td><td><strong>'+m.score.toFixed(1)+'</strong></td><td><div class="progress"><span style="width:'+activity.attendanceRate+'%"></span></div><small>'+activity.attendanceRate+'% · '+activity.attended+'/'+activity.eligible+'회</small></td><td>'+activity.attended+'</td><td><button class="btn small red remove-member" data-name="'+esc(m.name)+'" type="button">삭제</button></td></tr>';}).join(''):'<tr><td colspan="7" class="empty-table">등록된 선수가 없습니다. ‘새 회원 등록’부터 시작하세요.</td></tr>';
    $$('.remove-member').forEach(b=>{b.classList.toggle('hidden',!admin);b.addEventListener('click',()=>removeMember(b.dataset.name));});
  }

  function addMember(event) {
    event.preventDefault();
    const name=$('#memberNameInput').value.trim();
    if(members.some(m=>m.name===name)) return toast('이미 등록된 이름입니다.');
    members.push({name:name,score:Number($('#memberRatingInput').value),position:$('#memberPositionInput').value,role:$('#memberRoleInput').value,attendance:0,games:0,wins:0,draws:0,losses:0,titles:0,goals:0,joinedAt:new Date().toISOString()});
    write(KEYS.members,members); event.target.reset(); $('#memberRatingInput').value='5.0'; closeModal('memberModal'); renderUser(); renderMembers(); renderManner(); renderStats(); renderHome(); toast(name+' 선수를 등록했습니다.');
  }

  function removeMember(name) {
    if(!confirm(name+' 선수 정보를 삭제할까요?')) return;
    members=members.filter(m=>m.name!==name); write(KEYS.members,members);
    if(currentUser===name){currentUser='';localStorage.removeItem(KEYS.user);}
    matches.forEach(match=>{ ['attend','maybe','absent'].forEach(k=>match.votes[k]=(match.votes[k]||[]).filter(n=>n!==name)); }); write(KEYS.matches,matches);
    mannerReviews=mannerReviews.filter(r=>r.targetName!==name); write(KEYS.manner,mannerReviews);
    renderUser(); renderMembers(); renderManner(); renderStats(); renderDetail(); renderHome(); toast(name+' 선수 정보와 해당 선수의 집계 평가를 삭제했습니다.');
  }

  function pollUser(p) { return p.anonymous?('anon-'+currentUser):currentUser; }
  function renderPolls() {
    $('#pollGrid').innerHTML=polls.map(p=>{ const closed=Date.now()>new Date(p.deadline).getTime(), user=pollUser(p), selections=p.options.filter(o=>o.voters.includes(user)).map(o=>o.id), total=p.options.reduce((s,o)=>s+o.voters.length,0), show=p.showResults==='always'||closed; return '<article class="poll-card" data-poll="'+p.id+'"><div class="poll-head"><div><span class="badge '+(closed?'amber':'')+'">'+(closed?'마감':'진행중')+'</span><h3>'+esc(p.title)+'</h3></div><span class="poll-tags">'+(p.anonymous?'익명 · ':'기명 · ')+(p.multiple?'복수선택':'단일선택')+'</span></div><div class="poll-options">'+p.options.map(o=>{ const pct=total?Math.round(o.voters.length/total*100):0; return '<label class="poll-option '+(selections.includes(o.id)?'selected':'')+'"><input type="'+(p.multiple?'checkbox':'radio')+'" name="poll-'+p.id+'" value="'+esc(o.id)+'" '+(selections.includes(o.id)?'checked':'')+' '+(closed?'disabled':'')+'><span><b>'+esc(o.label)+'</b>'+(show?'<small>'+o.voters.length+'표 · '+pct+'%</small><i style="width:'+pct+'%"></i>':'<small>결과는 마감 후 공개</small>')+'</span></label>'; }).join('')+'</div><div class="poll-foot"><span>마감 '+p.deadline.replace('T',' ')+'</span><button class="btn primary small submit-poll" type="button" '+(closed?'disabled':'')+'>투표 반영</button></div></article>'; }).join('');
    $$('.submit-poll').forEach(btn=>btn.addEventListener('click',()=>submitPoll(Number(btn.closest('.poll-card').dataset.poll))));
  }
  function submitPoll(id) { const p=polls.find(x=>x.id===id); if(!currentUser){openModal('userModal');return toast('투표는 회원 로그인 후 참여할 수 있습니다.');} const card=$('.poll-card[data-poll="'+id+'"]'),chosen=$$('input:checked',card).map(x=>x.value); if(!chosen.length)return toast('선택지를 골라 주세요.'); const user=pollUser(p); p.options.forEach(o=>{o.voters=o.voters.filter(v=>v!==user);if(chosen.includes(o.id))o.voters.push(user);}); write(KEYS.polls,polls); renderPolls(); toast('투표를 반영했습니다.'); }
  function addPoll(event) { event.preventDefault(); const options=$('#pollOptions').value.split('\n').map(x=>x.trim()).filter(Boolean); if(options.length<2)return toast('선택지를 2개 이상 입력해 주세요.'); polls.unshift({id:Date.now(),title:$('#pollTitle').value.trim(),anonymous:$('#pollAnonymous').checked,multiple:$('#pollMultiple').checked,showResults:'always',deadline:$('#pollDeadline').value,options:options.map((label,i)=>({id:'o'+i,label:label,voters:[]}))}); write(KEYS.polls,polls); event.target.reset(); closeModal('pollModal'); renderPolls(); toast('새 투표를 만들었습니다.'); }

  function resetMannerChoices() {
    mannerScore=0; $$('.manner-stars button').forEach(b=>b.classList.remove('selected')); $$('.manner-tags button').forEach(b=>b.classList.remove('selected'));
  }
  function mannerCard(name,reviews) {
    if(reviews.length<3) return '<div class="manner-locked"><strong>'+esc(name)+'</strong><br>집계 중 · 3명 이상 평가가 모이면 공개됩니다.</div>';
    const average=reviews.reduce((sum,r)=>sum+Number(r.score),0)/reviews.length;
    const tags={}; reviews.forEach(r=>(r.tags||[]).forEach(tag=>tags[tag]=(tags[tag]||0)+1));
    const top=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]+' '+x[1]).join(' · ')||'선택된 키워드 없음';
    return '<div class="manner-result"><div class="manner-result-head"><strong>'+esc(name)+'</strong><span class="manner-score">★ '+average.toFixed(1)+' / 5</span></div><div class="manner-progress"><span style="width:'+(average/5*100).toFixed(0)+'%"></span></div><small>익명 '+reviews.length+'건 · '+esc(top)+'</small></div>';
  }
  function renderMannerResults(match) {
    const matchReviews=mannerReviews.filter(r=>r.matchId===match.id), matchGroups={};
    matchReviews.forEach(r=>(matchGroups[r.targetName]||(matchGroups[r.targetName]=[])).push(r));
    const recentIds=matches.concat(archiveMatches).filter(isCompletedMatch).sort((a,b)=>(b.date+(b.endTime||b.time||'')).localeCompare(a.date+(a.endTime||a.time||''))).slice(0,5).map(m=>m.id);
    const recentGroups={}; mannerReviews.filter(r=>recentIds.includes(r.matchId)).forEach(r=>(recentGroups[r.targetName]||(recentGroups[r.targetName]=[])).push(r));
    const selectedHtml=Object.keys(matchGroups).length?Object.keys(matchGroups).sort((a,b)=>a.localeCompare(b,'ko')).map(name=>mannerCard(name,matchGroups[name])).join(''):'<p class="empty">이 경기의 매너평가가 아직 없습니다.</p>';
    const recentHtml=Object.keys(recentGroups).length?Object.keys(recentGroups).sort((a,b)=>a.localeCompare(b,'ko')).map(name=>mannerCard(name,recentGroups[name])).join(''):'<p class="empty">최근 경기 누적 결과가 아직 없습니다.</p>';
    $('#mannerResults').innerHTML='<h3>'+esc(match.title)+' 결과</h3>'+selectedHtml+'<h3 class="manner-subtitle">최근 5경기 누적</h3>'+recentHtml;
  }
  async function renderManner() {
    const completed=matches.concat(archiveMatches).filter(isCompletedMatch).sort((a,b)=>(b.date+(b.endTime||b.time||'')).localeCompare(a.date+(a.endTime||a.time||''))), select=$('#mannerMatchSelect');
    const previous=Number(select.value),chosen=completed.some(m=>m.id===previous)?previous:(completed[0]?.id||0);
    select.innerHTML=completed.length?completed.map(m=>'<option value="'+m.id+'" '+(m.id===chosen?'selected':'')+'>'+esc(formatDate(m.date,m.time,m.endTime)+' · '+m.title)+'</option>').join(''):'<option value="">완료된 경기 없음</option>';
    const match=completed.find(m=>m.id===Number(select.value)), target=$('#mannerTargetSelect'), eligibility=$('#mannerEligibility');
    target.innerHTML='<option value="">평가할 팀원 선택</option>'; target.disabled=true; $('#submitMannerReview').disabled=true;
    if(!match){eligibility.className='eligibility-box blocked';eligibility.textContent='경기 종료 후 평가할 수 있습니다.';$('#mannerResults').innerHTML='<p class="empty">완료된 경기가 없습니다.</p>';return;}
    renderMannerResults(match);
    if(!currentUser){eligibility.className='eligibility-box blocked';eligibility.textContent='먼저 오른쪽 위에서 본인 선수를 선택해 주세요.';return;}
    if(!(match.votes.attend||[]).includes(currentUser)){eligibility.className='eligibility-box blocked';eligibility.textContent='이 경기에서 참석 확정 처리된 선수만 평가할 수 있습니다.';return;}
    const hash=await reviewerHash(match.id,currentUser); if(Number(select.value)!==match.id)return;
    const reviewed=new Set(mannerReviews.filter(r=>r.matchId===match.id&&r.reviewerHash===hash).map(r=>r.targetName));
    const names=(match.votes.attend||[]).filter(name=>name!==currentUser&&!reviewed.has(name));
    target.innerHTML='<option value="">평가할 팀원 선택</option>'+names.map(name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>').join(''); target.disabled=!names.length; $('#submitMannerReview').disabled=!names.length;
    eligibility.className='eligibility-box ok'; eligibility.textContent=names.length?'참석 확인 완료 · 남은 평가 대상 '+names.length+'명':'이 경기의 모든 팀원 평가를 완료했습니다.';
  }
  async function submitMannerReview() {
    const match=matches.concat(archiveMatches).find(m=>m.id===Number($('#mannerMatchSelect').value)),target=$('#mannerTargetSelect').value;
    if(!match||!isCompletedMatch(match))return toast('경기가 끝난 뒤 평가할 수 있습니다.');
    if(!currentUser||!(match.votes.attend||[]).includes(currentUser))return toast('참석 확정 선수만 평가할 수 있습니다.');
    if(!target||target===currentUser||!(match.votes.attend||[]).includes(target))return toast('평가할 팀원을 선택해 주세요.');
    if(!mannerScore)return toast('매너 점수를 선택해 주세요.');
    const hash=await reviewerHash(match.id,currentUser); if(mannerReviews.some(r=>r.matchId===match.id&&r.reviewerHash===hash&&r.targetName===target))return toast('이미 평가한 팀원입니다.');
    const tags=$$('.manner-tags button.selected').map(b=>b.dataset.tag);
    mannerReviews.push({id:Date.now(),matchId:match.id,reviewerHash:hash,targetName:target,score:mannerScore,tags:tags,createdAt:new Date().toISOString()});
    write(KEYS.manner,mannerReviews); resetMannerChoices(); await renderManner(); toast('익명 매너평가를 반영했습니다.');
  }

  function communityTime(value) { return new Date(value).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}); }
  function renderCommunity() {
    $('#communityMemberStatus').textContent=currentUser?currentUser+'님으로 글과 댓글을 작성할 수 있습니다.':'로그인하면 글·댓글·좋아요에 참여할 수 있습니다.';
    const sorted=communityPosts.slice().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
    $('#communityFeed').innerHTML=sorted.length?sorted.map(post=>{
      const liked=(post.likedBy||[]).includes(currentUser),comments=post.comments||[];
      return '<article class="community-post" data-post="'+post.id+'"><div class="community-post-head"><div><span>'+esc(post.category)+' · '+esc(post.author)+'</span><strong>'+esc(post.title)+'</strong></div><time>'+communityTime(post.createdAt)+'</time></div><p class="community-body">'+esc(post.body)+'</p><div class="community-actions"><button class="btn small community-like '+(liked?'primary':'ghost')+'" type="button">🫶 좋아요 '+(post.likedBy||[]).length+'</button><button class="btn small ghost focus-comment" type="button">💬 댓글 '+comments.length+'</button></div><div class="community-comments">'+comments.map(c=>'<div class="community-comment"><b>'+esc(c.author)+'</b> '+esc(c.body)+' <small>'+communityTime(c.createdAt)+'</small></div>').join('')+'</div><form class="comment-form"><input required maxlength="120" placeholder="따뜻한 댓글 남기기"><button class="btn small blue" type="submit">등록</button></form></article>';
    }).join(''):'<div class="empty-admin"><strong>아직 팀 이야기가 없습니다.</strong><br>첫 운동 후기나 식사 모임을 남겨 보세요.</div>';
    $$('.community-post').forEach(card=>{const id=Number(card.dataset.post);$('.community-like',card).addEventListener('click',()=>toggleCommunityLike(id));$('.focus-comment',card).addEventListener('click',()=>$('.comment-form input',card).focus());$('.comment-form',card).addEventListener('submit',event=>addCommunityComment(event,id));});
  }
  function addCommunityPost(event) {
    event.preventDefault(); if(!currentUser){openModal('userModal');return toast('커뮤니티 글은 로그인 후 작성할 수 있습니다.');}
    if($('#communityCategory').value==='공지'&&!member(currentUser).role.includes('운영진'))return toast('공지는 운영진만 등록할 수 있습니다.');
    communityPosts.push({id:Date.now(),author:currentUser,category:$('#communityCategory').value,title:$('#communityTitle').value.trim(),body:$('#communityBody').value.trim(),likedBy:[],comments:[],createdAt:new Date().toISOString()});
    write(KEYS.community,communityPosts);event.target.reset();renderCommunity();renderHome();toast('팀 커뮤니티에 글을 올렸습니다.');
  }
  function toggleCommunityLike(id) {
    if(!currentUser){openModal('userModal');return toast('로그인 후 좋아요를 누를 수 있습니다.');}
    const post=communityPosts.find(p=>p.id===id);if(!post)return;post.likedBy=post.likedBy||[];post.likedBy=post.likedBy.includes(currentUser)?post.likedBy.filter(n=>n!==currentUser):post.likedBy.concat(currentUser);write(KEYS.community,communityPosts);renderCommunity();
  }
  function addCommunityComment(event,id) {
    event.preventDefault();if(!currentUser){openModal('userModal');return toast('댓글은 로그인 후 작성할 수 있습니다.');}
    const post=communityPosts.find(p=>p.id===id),input=$('input',event.target);if(!post||!input.value.trim())return;post.comments=post.comments||[];post.comments.push({id:Date.now(),author:currentUser,body:input.value.trim(),createdAt:new Date().toISOString()});write(KEYS.community,communityPosts);renderCommunity();toast('댓글을 등록했습니다.');
  }

  function rewardMonths() {
    const current=ymd(new Date()).slice(0,7),months=new Set([current]);allMatches().forEach(m=>months.add(monthKey(m.date)));monthlyRewards.forEach(r=>months.add(r.month));return Array.from(months).filter(Boolean).sort().reverse();
  }
  function renderMonthlyRewards() {
    const select=$('#rewardMonth'),months=rewardMonths(),previous=select.value;select.innerHTML=months.map(month=>'<option value="'+month+'" '+(month===previous?'selected':'')+'>'+month.replace('-','년 ')+'월</option>').join('');
    const month=select.value||months[0],ranking=members.map(m=>Object.assign({name:m.name},attendanceMetrics(m.name,month))).sort((a,b)=>b.points-a.points||b.attended-a.attended||a.name.localeCompare(b.name,'ko'));
    const confirmed=allMatches().filter(m=>monthKey(m.date)===month&&m.attendanceConfirmed),totalAttendance=ranking.reduce((sum,row)=>sum+row.attended,0),finalized=monthlyRewards.find(r=>r.month===month);
    $('#rewardKpis').innerHTML='<div><span>확정 경기</span><strong>'+confirmed.length+'회</strong></div><div><span>실제 참석</span><strong>'+totalAttendance+'명</strong></div><div><span>월간 1위</span><strong>'+(ranking[0]&&ranking[0].points>0?esc(ranking[0].name):'-')+'</strong></div><div><span>보상 상태</span><strong>'+(finalized?'확정':'집계 중')+'</strong></div>';
    $('#monthlyRanking').innerHTML=ranking.length?ranking.map((row,index)=>'<div class="reward-row"><b>'+(index+1)+'</b><span><strong>'+esc(row.name)+'</strong><small>출석 '+row.attended+'/'+row.eligible+' · 이행률 '+row.reliability+'%'+(row.noShow?' · 노쇼 '+row.noShow:'')+'</small></span><em>'+row.points+'P</em></div>').join(''):'<p class="empty">등록된 회원이 없습니다.</p>';
    const hall=monthlyRewards.slice().sort((a,b)=>b.month.localeCompare(a.month));$('#rewardHall').innerHTML=hall.length?hall.map(record=>'<article class="hall-card"><strong>'+record.month.replace('-','년 ')+'월</strong><div>'+(record.winners||[]).map(w=>'<span><b>'+esc(w.category)+'</b> '+esc(w.name)+' <small>'+esc(w.detail||'')+'</small></span>').join('')+'</div></article>').join(''):'<p class="empty">운영진이 월간 보상을 확정하면 수상 기록이 남습니다.</p>';
  }

  function renderStats() {
    const games=members.reduce((sum,m)=>sum+attendanceMetrics(m.name).attended,0),goals=members.reduce((s,m)=>s+m.goals,0),titles=members.reduce((s,m)=>s+m.titles,0);
    $('#statKpis').innerHTML='<div><span>누적 출전</span><strong>'+games+'회</strong></div><div><span>기록 골</span><strong>'+goals+'골</strong></div><div><span>우승 기록</span><strong>'+titles+'회</strong></div><div><span>평점 검토</span><strong>'+ratingHistory.length+'건</strong></div>';
    const ranked=members.slice().sort((a,b)=>attendanceMetrics(b.name).points-attendanceMetrics(a.name).points).slice(0,10);
    $('#rankList').innerHTML=ranked.length?ranked.map((m,i)=>{const activity=attendanceMetrics(m.name);return '<div class="rank"><b>'+String(i+1).padStart(2,'0')+'</b><span><strong>'+esc(m.name)+'</strong><small>실제 참석 '+activity.attended+'회 · 출석률 '+activity.attendanceRate+'%</small></span><em>'+activity.points+'P</em></div>';}).join(''):'<p class="empty">새 선수를 등록하면 기록이 여기에 표시됩니다.</p>';
    $('#ratingMember').innerHTML=members.length?members.map(m=>'<option value="'+esc(m.name)+'">'+esc(m.name)+' · 현재 '+m.score.toFixed(1)+'</option>').join(''):'<option value="">등록된 선수 없음</option>';
    $('#ratingHistory').innerHTML=ratingHistory.length?ratingHistory.slice(0,8).map(x=>'<li><span><b>'+esc(x.member)+'</b> '+(x.delta>0?'+':'')+x.delta.toFixed(1)+' · 검토자 '+esc(x.reviewer)+'</span><small>'+new Date(x.createdAt).toLocaleString('ko-KR')+'</small></li>').join(''):'<li class="empty">아직 검토 이력이 없습니다.</li>';
    renderMonthlyRewards();
  }
  function rate(delta) { if(!members.length)return toast('먼저 새 팀 선수를 등록해 주세요.'); if(!currentUser)return toast('검토자를 확인하려면 선수를 선택해 주세요.'); const reviewer=member(currentUser); if(!reviewer.role.includes('운영진'))return toast('평점 검토는 운영진만 기록할 수 있습니다.'); ratingHistory.unshift({id:Date.now(),member:$('#ratingMember').value,delta:delta,reviewer:currentUser,createdAt:new Date().toISOString(),status:'검토 대기'}); write(KEYS.ratings,ratingHistory); renderStats(); toast('평점 검토 의견을 기록했습니다.'); }

  function bindEvents() {
    $$('.tab-btn').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab))); $$('.seg-btn').forEach(b=>b.addEventListener('click',()=>{viewMode=b.dataset.view;renderSchedule();}));
    $('#goNextMatch').addEventListener('click',()=>{const next=upcomingMatches()[0];if(next)openHomeMatch(next.id);}); $('#goSchedule').addEventListener('click',()=>setTab('schedule')); $('#shareSite').addEventListener('click',shareSite); $('#copyJoinTemplate').addEventListener('click',copyJoinTemplate);$('#goAnnouncement').addEventListener('click',()=>setTab('community'));$('#myLoginButton').addEventListener('click',()=>openModal('userModal'));$('#myProfileForm').addEventListener('submit',saveMyProfile);
    $('#prevMonth').addEventListener('click',()=>{monthCursor.setMonth(monthCursor.getMonth()-1);renderCalendar();}); $('#nextMonth').addEventListener('click',()=>{monthCursor.setMonth(monthCursor.getMonth()+1);renderCalendar();}); $('#todayButton').addEventListener('click',()=>{monthCursor=new Date();monthCursor.setDate(1);renderCalendar();});
    $('#userButton').addEventListener('click',()=>{if(!currentUser)setAuthTab('login');renderAuthModal();openModal('userModal');}); $$('.auth-tab').forEach(b=>b.addEventListener('click',()=>setAuthTab(b.dataset.authTab))); $('#loginForm').addEventListener('submit',loginMember); $('#signupForm').addEventListener('submit',signupMember); $('#logoutButton').addEventListener('click',logoutMember);
    $$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close))); $$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id);}));
    $('#newMatchButton').addEventListener('click',()=>{initializeMatchForm();openModal('matchModal');}); $('#matchForm').addEventListener('submit',addMatch); $('#bulkScheduleButton').addEventListener('click',()=>{previewBulkSchedule();openModal('bulkScheduleModal');}); $('#bulkScheduleText').addEventListener('input',previewBulkSchedule); $('#bulkScheduleForm').addEventListener('submit',addBulkSchedules); $$('.vote').forEach(b=>b.addEventListener('click',()=>castVote(b.dataset.vote))); $('#guestForm').addEventListener('submit',applyGuest);
    $('#openArchiveButton').addEventListener('click',()=>{renderArchive();openModal('archiveModal');}); $('#archiveMonth').addEventListener('change',renderArchive);
    $('#copyLink').addEventListener('click',()=>copyText($('#shareLink').value,'일정 링크를 복사했습니다.')); $('#copyRoster').addEventListener('click',()=>copyText(rosterText(),'참석 명단을 복사했습니다.')); $('#copyPromo').addEventListener('click',()=>copyText(promoText(),'카톡 모집글을 복사했습니다.')); $('#copyScheduleList').addEventListener('click',()=>copyText(scheduleListText(),'전체 일정을 정리해 복사했습니다.'));
    $('#buildThisMatch').addEventListener('click',()=>{$('#teamMatchSelect').value=String(selectedId);setTab('team');loadTeamFromMatch();}); $('#loadMatchTeam').addEventListener('click',loadTeamFromMatch); $('#rebalance').addEventListener('click',()=>{if(!teamPlayers.length)return loadTeamFromMatch();teams=balance(teamPlayers);renderTeams();});
    $('#buildFromText').addEventListener('click',()=>{const names=splitNames($('#pasteNames').value);if(names.length<4)return toast('선수 이름을 4명 이상 입력해 주세요.');teamPlayers=names.map(member);teams=balance(teamPlayers);renderTeams();toast(names.length+'명을 자동 편성했습니다.');});
    $('#copyTeams').addEventListener('click',()=>teams.length?copyText(teamsText(),'팀 편성을 복사했습니다.'):toast('먼저 팀을 편성해 주세요.')); $('#saveProposal').addEventListener('click',saveProposal);
    ['memberSearch','memberPosition','memberSort'].forEach(id=>$('#'+id).addEventListener(id==='memberSearch'?'input':'change',renderMembers));
    $('#newMemberButton').addEventListener('click',()=>openModal('memberModal')); $('#memberForm').addEventListener('submit',addMember);
    $('#newPollButton').addEventListener('click',()=>{const d=new Date();d.setDate(d.getDate()+7);$('#pollDeadline').value=isoLocal(d);openModal('pollModal');}); $('#pollForm').addEventListener('submit',addPoll); $$('.rating-choice').forEach(b=>b.addEventListener('click',()=>rate(Number(b.dataset.rating))));
    $('#mannerMatchSelect').addEventListener('change',()=>{resetMannerChoices();renderManner();}); $$('.manner-stars button').forEach(b=>b.addEventListener('click',()=>{mannerScore=Number(b.dataset.score);$$('.manner-stars button').forEach(x=>x.classList.toggle('selected',Number(x.dataset.score)<=mannerScore));})); $$('.manner-tags button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('selected'))); $('#submitMannerReview').addEventListener('click',submitMannerReview);
    $('#communityForm').addEventListener('submit',addCommunityPost);
    $('#rewardMonth').addEventListener('change',renderMonthlyRewards);
  }

  function init() {
    bindEvents();applyTeamSettings();renderUser();renderHome();renderMy();renderSchedule();renderDetail();renderTeamSelect();renderTeams();renderMembers();renderPolls();renderManner();renderStats();renderProposals();renderCommunity();setInterval(updateCountdown,1000);
    const admin=window.GGFCServer?.currentRole?.includes('운영진');
    ['newMatchButton','bulkScheduleButton','newPollButton'].forEach(id=>{const el=$('#'+id);if(el)el.classList.toggle('hidden',!admin);});
    $('#newMemberButton').classList.add('hidden');
    const status=$('#serverStatus');if(status){status.textContent=window.GGFCServer?.online?'서버 저장 연결됨':'서버 연결 확인';status.classList.toggle('online',!!window.GGFCServer?.online);}
    document.addEventListener('ggfc-server-error',event=>toast(event.detail?.message||'서버 저장에 실패했습니다.'));
  }
  init();
})();
