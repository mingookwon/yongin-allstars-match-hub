(async () => {
  'use strict';

  await (window.GGFCReady || Promise.resolve());

  const KEYS = {
    matches:'yongin_allstars_matches_v3',
    members:'yongin_allstars_members_v3',
    polls:'yongin_allstars_polls_v3',
    proposals:'yongin_allstars_proposals_v3',
    ratings:'yongin_allstars_ratings_v3',
    manner:'yongin_allstars_manner_reviews_v1',
    archive:'yongin_allstars_match_archive_v1',
    rewards:'yongin_allstars_monthly_rewards_v1',
    settings:'yongin_allstars_team_settings_v1',
    auth:'yongin_allstars_admin_auth_v1',
    session:'yongin_allstars_admin_session_v1',
    user:'yongin_allstars_user_v3'
  };
  const $ = (q,root=document) => root.querySelector(q);
  const $$ = (q,root=document) => Array.from(root.querySelectorAll(q));
  const esc = value => String(value == null ? '' : value).replace(/[&<>'"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
  const pad = n => String(n).padStart(2,'0');
  const clone = data => JSON.parse(JSON.stringify(data));
  const read = (key,fallback) => { try { const value=JSON.parse(localStorage.getItem(key)); return value == null ? clone(fallback) : value; } catch (_) { return clone(fallback); } };
  const write = (key,value) => {
    localStorage.setItem(key,JSON.stringify(value));
    window.GGFCServer?.save(key,value).catch(()=>{});
  };
  const isoLocal = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes());
  const emptyVotes = () => ({attend:[],maybe:[],absent:[],guests:[]});

  const scheduleDefaults = [
    {id:101,title:'11월 26일 기흥호수공원 풋살',type:'예약 확정',date:'2026-11-26',time:'20:00',endTime:'22:00',deadline:'2026-11-26T14:00',capacity:18,venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'실제 예약 완료된 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:102,title:'11월 28일 영덕 풋살',type:'예약 확정',date:'2026-11-28',time:'20:00',endTime:'22:00',deadline:'2026-11-28T14:00',capacity:18,venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 예약 완료된 풋살 일정',cost:'공지 확인',votes:emptyVotes()},
    {id:103,title:'12월 5일 풋살',type:'장소 확인',date:'2026-12-05',time:'20:00',endTime:'22:00',deadline:'2026-12-05T14:00',capacity:18,venue:'장소 최종 확인 중',address:'영덕레스피아 / 기흥호수공원 기록 혼재',parking:'최종 장소 공지 확인',note:'두 장소 기록이 있어 최신 예약 공지를 기다리는 일정입니다.',cost:'공지 확인',votes:emptyVotes()},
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

  let matches=read(KEYS.matches,scheduleDefaults);
  let archiveMatches=read(KEYS.archive,[]);
  let members=read(KEYS.members,[]);
  let polls=read(KEYS.polls,[]);
  let mannerReviews=read(KEYS.manner,[]);
  let monthlyRewards=read(KEYS.rewards,[]);
  let settings=read(KEYS.settings,{teamName:'용인 Give & Go GGFC',eyebrow:'GIVE & GO FOOTBALL CLUB',primaryVenue:'영덕레스피아 풋살장',defaultCapacity:18,defaultFee:'공지 확인'});
  if(settings.teamName==='용인 올스타즈'){settings.teamName='용인 Give & Go GGFC';settings.eyebrow='GIVE & GO FOOTBALL CLUB';write(KEYS.settings,settings);}
  const scheduleFixes={101:{title:'11월 26일 기흥호수공원 풋살',type:'예약 확정',venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'실제 예약 완료된 풋살 일정'},102:{title:'11월 28일 영덕 풋살',type:'예약 확정',venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 예약 완료된 풋살 일정'}};
  const schedulePatchKey='yongin_allstars_schedule_patch_20261126_v2';if(!localStorage.getItem(schedulePatchKey)){matches.forEach(m=>{if(scheduleFixes[m.id]&&(m.venue||'').includes('확인'))Object.assign(m,scheduleFixes[m.id]);});[95,96].forEach(id=>{if(!matches.some(m=>m.id===id))matches.push(clone(scheduleDefaults.find(m=>m.id===id)));});write(KEYS.matches,matches);localStorage.setItem(schedulePatchKey,'done');}
  const schedulePatchV3='yongin_allstars_schedule_patch_20261204_v3';if(!localStorage.getItem(schedulePatchV3)){const match29=matches.find(m=>m.id===107);if(match29)Object.assign(match29,{title:'12월 29일 영덕 풋살',type:'예약 일정',time:'20:00',endTime:'22:00',deadline:'2026-12-29T14:00',venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'화요일 저녁 실제 풋살 일정'});if(!matches.some(m=>m.id===108))matches.push(clone(scheduleDefaults.find(m=>m.id===108)));write(KEYS.matches,matches);localStorage.setItem(schedulePatchV3,'done');}
  if(!localStorage.getItem(KEYS.matches)) write(KEYS.matches,matches);

  function archiveOldCalendarMonths() {
    const now=new Date(),cutoff=now.getFullYear()+'-'+pad(now.getMonth()+1)+'-01',old=matches.filter(m=>m.date<cutoff);
    if(!old.length)return;
    const merged=new Map(archiveMatches.map(m=>[m.id,m]));old.forEach(m=>merged.set(m.id,m));
    archiveMatches=Array.from(merged.values()).sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||'')));
    matches=matches.filter(m=>m.date>=cutoff);write(KEYS.archive,archiveMatches);write(KEYS.matches,matches);
  }
  archiveOldCalendarMonths();

  function toast(message) { const el=$('#adminToast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2200); }
  function openModal(id) { $('#'+id).classList.add('open'); }
  function closeModal(id) { $('#'+id).classList.remove('open'); }
  function formatMatch(m) { return m.date+' · '+(m.time?(m.time+(m.endTime?'~'+m.endTime:'')):'시간 확인 중'); }
  function countVotes(m) { return (m.votes.attend||[]).length+(m.votes.maybe||[]).length+(m.votes.guests||[]).length; }
  function isCompletedMatch(m) { if(m.type==='경기 완료')return true;const end=m.endTime||m.time;return !!end&&Date.now()>=new Date(m.date+'T'+end+':00').getTime(); }
  function formatPhone(phone) { const d=String(phone||'').replace(/\D/g,'');return d.length===11?d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7):d.length===10?d.slice(0,3)+'-'+d.slice(3,6)+'-'+d.slice(6):(phone||'-'); }
  function allMatches() { return matches.concat(archiveMatches); }
  function monthKey(date) { return String(date||'').slice(0,7); }
  function actualAttendance(match) { return match.attendanceConfirmed?(match.actualAttendance||[]):[]; }
  function saveMatchCollection(match) { if(archiveMatches.some(m=>m.id===match.id))write(KEYS.archive,archiveMatches);else write(KEYS.matches,matches); }
  function attendanceMetrics(name,month) {
    const profile=members.find(m=>m.name===name),joined=profile&&profile.joinedAt?profile.joinedAt.slice(0,10):'0000-00-00',eligible=allMatches().filter(m=>m.attendanceConfirmed&&m.date>=joined&&(!month||monthKey(m.date)===month));
    let attended=0,responses=0,promised=0,fulfilled=0,noShow=0;eligible.forEach(match=>{const actual=actualAttendance(match).includes(name),vote=voteStatus(match,name);if(actual)attended+=1;if(vote)responses+=1;if(vote==='attend'){promised+=1;if(actual)fulfilled+=1;else noShow+=1;}});
    const ids=new Set(eligible.map(m=>m.id)),reviews=mannerReviews.filter(r=>r.targetName===name&&ids.has(r.matchId)),mannerAverage=reviews.length?reviews.reduce((sum,r)=>sum+Number(r.score),0)/reviews.length:0,mannerBonus=reviews.length>=3&&mannerAverage>=4.5?5:0;
    return {eligible:eligible.length,attended,responses,promised,fulfilled,noShow,attendanceRate:eligible.length?Math.round(attended/eligible.length*100):0,reliability:promised?Math.round(fulfilled/promised*100):0,mannerCount:reviews.length,mannerAverage,points:attended*10+fulfilled*3+responses*2-noShow*10+mannerBonus};
  }

  function bytesToBase64(bytes) { let s=''; bytes.forEach(b=>s+=String.fromCharCode(b)); return btoa(s); }
  function base64ToBytes(text) { return Uint8Array.from(atob(text),c=>c.charCodeAt(0)); }
  async function hashPassword(password,salt) {
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:salt,iterations:120000,hash:'SHA-256'},key,256);
    return bytesToBase64(new Uint8Array(bits));
  }

  function showAuth() {
    const signed=window.GGFCServer?.currentUser && window.GGFCServer?.currentRole?.includes('운영진');
    if(signed){ $('#authGate').classList.add('hidden'); $('#adminShell').classList.remove('hidden'); $('#logoutButton').classList.remove('hidden'); renderAll(); return; }
    $('#authGate').classList.remove('hidden'); $('#adminShell').classList.add('hidden'); $('#logoutButton').classList.add('hidden');
    $('#setupPane').classList.toggle('hidden',!!window.GGFCServer?.hasMembers); $('#loginPane').classList.toggle('hidden',!window.GGFCServer?.hasMembers);
  }

  async function setupAdmin(event) {
    event.preventDefault();
    try {
      const data=await window.GGFCServer.signup($('#setupName').value.trim(),$('#setupPhone').value,$('#setupPosition').value);
      members=data.members||[];event.target.reset();showAuth();toast('첫 운영진 계정을 서버에 등록했습니다.');
    } catch(error) { toast(error.message); }
  }

  async function loginAdmin(event) {
    event.preventDefault();
    try {
      const data=await window.GGFCServer.login($('#adminLoginName').value.trim(),$('#adminLoginPin').value);
      if(!data.currentRole?.includes('운영진')){await window.GGFCServer.logout();return toast('운영진 계정만 관리자 페이지에 접속할 수 있습니다.');}
      members=data.members||[];event.target.reset();showAuth();toast('관리자 모드로 로그인했습니다.');
    } catch(error) { toast(error.message); }
  }

  async function logout() { await window.GGFCServer.logout().catch(()=>{});showAuth(); }
  function setAdminTab(tab) {
    $$('.admin-tab').forEach(b=>b.classList.toggle('active',b.dataset.adminTab===tab));
    $$('.admin-section').forEach(s=>s.classList.toggle('active',s.id===tab+'AdminSection'));
    if(tab==='schedule') renderMatches(); if(tab==='members') renderMembers(); if(tab==='attendance') renderAttendance(); if(tab==='polls') renderPolls(); if(tab==='manner') renderManner(); if(tab==='rewards') renderRewards(); if(tab==='settings') renderSettings();
  }

  function renderDashboard() {
    const today=new Date().toISOString().slice(0,10),upcoming=matches.filter(m=>m.date>=today).sort((a,b)=>a.date.localeCompare(b.date));
    $('#adminNameBadge').textContent=(window.GGFCServer?.currentUser||'운영진')+' 관리자';
    $('#adminKpis').innerHTML='<div><span>등록 회원</span><strong>'+members.length+'명</strong></div><div><span>예정 경기</span><strong>'+upcoming.length+'건</strong></div><div><span>진행 투표</span><strong>'+polls.filter(p=>new Date(p.deadline)>new Date()).length+'건</strong></div><div><span>게스트 신청</span><strong>'+matches.reduce((s,m)=>s+(m.votes.guests||[]).length,0)+'명</strong></div>';
    $('#upcomingAdmin').innerHTML=upcoming.length?upcoming.slice(0,5).map(m=>'<div class="rank"><b>⚽</b><span><strong>'+esc(m.title)+'</strong><small>'+esc(formatMatch(m))+' · '+esc(m.venue)+'</small></span><em>'+countVotes(m)+'명</em></div>').join(''):'<p class="empty">예정된 일정이 없습니다.</p>';
  }

  function renderMatches() {
    const sorted=matches.slice().sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||'')));
    $('#adminMatchList').innerHTML=sorted.length?sorted.map(m=>'<div class="admin-row"><div><h3>'+esc(m.title)+'</h3><p>'+esc(formatMatch(m))+' · '+esc(m.venue)+'</p></div><div class="admin-row-meta"><span class="badge">'+esc(m.type)+'</span><small>정원 '+m.capacity+'명 · 현재 '+countVotes(m)+'명</small></div><div class="admin-row-actions"><button class="btn small edit-match" data-id="'+m.id+'" type="button">수정</button><button class="btn small red delete-match" data-id="'+m.id+'" type="button">삭제</button></div></div>').join(''):'<div class="empty-admin">등록된 일정이 없습니다.</div>';
    $$('.edit-match').forEach(b=>b.addEventListener('click',()=>openMatchForm(Number(b.dataset.id))));
    $$('.delete-match').forEach(b=>b.addEventListener('click',()=>deleteMatch(Number(b.dataset.id))));
  }

  function openMatchForm(id) {
    const m=id?matches.find(x=>x.id===id):null;
    $('#adminMatchModalTitle').textContent=m?'일정 수정':'일정 등록'; $('#adminMatchId').value=m?m.id:'';
    $('#adminMatchTitle').value=m?m.title:''; $('#adminMatchDate').value=m?m.date:''; $('#adminMatchStatus').value=m?m.type:'예약 확정';
    $('#adminMatchStart').value=m?m.time:''; $('#adminMatchEnd').value=m?m.endTime:''; $('#adminMatchDeadline').value=m?m.deadline:'';
    $('#adminMatchCapacity').value=m?m.capacity:settings.defaultCapacity; $('#adminMatchVenue').value=m?m.venue:settings.primaryVenue;
    $('#adminMatchAddress').value=m?m.address:''; $('#adminMatchParking').value=m?m.parking:''; $('#adminMatchFee').value=m?m.cost:settings.defaultFee; $('#adminMatchNote').value=m?m.note:'';
    openModal('adminMatchModal');
  }

  function saveMatch(event) {
    event.preventDefault(); const id=Number($('#adminMatchId').value)||Math.max.apply(null,matches.map(m=>m.id).concat([0]))+1; let m=matches.find(x=>x.id===id);
    const value={id:id,title:$('#adminMatchTitle').value.trim(),type:$('#adminMatchStatus').value,date:$('#adminMatchDate').value,time:$('#adminMatchStart').value,endTime:$('#adminMatchEnd').value,deadline:$('#adminMatchDeadline').value,capacity:Number($('#adminMatchCapacity').value),venue:$('#adminMatchVenue').value.trim(),address:$('#adminMatchAddress').value.trim(),parking:$('#adminMatchParking').value.trim(),cost:$('#adminMatchFee').value.trim(),note:$('#adminMatchNote').value.trim(),votes:m?m.votes:emptyVotes()};
    if(m) Object.assign(m,value); else matches.push(value); write(KEYS.matches,matches); closeModal('adminMatchModal'); renderAll(); toast('일정을 저장했습니다.');
  }

  function deleteMatch(id) {
    const m=matches.find(x=>x.id===id); if(!m||!confirm(m.title+' 일정을 삭제할까요?')) return;
    matches=matches.filter(x=>x.id!==id); mannerReviews=mannerReviews.filter(r=>r.matchId!==id); write(KEYS.matches,matches);write(KEYS.manner,mannerReviews); renderAll(); toast('일정과 연결된 평가를 삭제했습니다.');
  }

  function renderMembers() {
    const sorted=members.slice().sort((a,b)=>a.name.localeCompare(b.name,'ko'));
    $('#adminMemberTable').innerHTML=sorted.length?sorted.map(m=>{const activity=attendanceMetrics(m.name);return '<tr><td><b>'+esc(m.name)+'</b></td><td>'+esc(formatPhone(m.phone))+'</td><td><span class="role-chip">'+esc(m.role)+'</span></td><td>'+esc(m.position)+'</td><td>'+Number(m.score).toFixed(1)+'</td><td>'+activity.attended+'회 · '+activity.attendanceRate+'%</td><td><div class="admin-row-actions"><button class="btn small edit-member" data-name="'+esc(m.name)+'" type="button">수정</button><button class="btn small red delete-member" data-name="'+esc(m.name)+'" type="button">삭제</button></div></td></tr>';}).join(''):'<tr><td colspan="7" class="empty-table">등록된 선수가 없습니다. 새 회원을 등록하세요.</td></tr>';
    $$('.edit-member').forEach(b=>b.addEventListener('click',()=>openMemberForm(b.dataset.name)));
    $$('.delete-member').forEach(b=>b.addEventListener('click',()=>deleteMember(b.dataset.name)));
  }

  function openMemberForm(name) {
    const m=name?members.find(x=>x.name===name):null; $('#adminMemberModalTitle').textContent=m?'회원 수정':'회원 등록';
    $('#adminMemberOriginalName').value=m?m.name:''; $('#adminMemberName').value=m?m.name:''; $('#adminMemberPhone').value=m?formatPhone(m.phone):''; $('#adminMemberRole').value=m?m.role:'정회원'; $('#adminMemberPosition').value=m?m.position:'멀티'; $('#adminMemberRating').value=m?m.score:5;
    openModal('adminMemberModal');
  }

  function saveMember(event) {
    event.preventDefault(); const original=$('#adminMemberOriginalName').value,name=$('#adminMemberName').value.trim(); if(members.some(m=>m.name===name&&m.name!==original)) return toast('이미 등록된 이름입니다.');
    const phone=$('#adminMemberPhone').value.replace(/\D/g,'');if(phone&&!/^01\d{8,9}$/.test(phone))return toast('전화번호를 정확히 입력해 주세요.');
    const current=members.find(m=>m.name===original),value={name:name,phone:phone,role:$('#adminMemberRole').value,position:$('#adminMemberPosition').value,score:Number($('#adminMemberRating').value)};
    if(current){ const old=current.name; Object.assign(current,value); if(old!==name) renameReferences(old,name); }
    else members.push(Object.assign(value,{attendance:0,games:0,wins:0,draws:0,losses:0,titles:0,goals:0,joinedAt:new Date().toISOString()}));
    write(KEYS.members,members); closeModal('adminMemberModal'); renderAll(); toast('회원 정보를 저장했습니다.');
  }

  function renameReferences(oldName,newName) {
    allMatches().forEach(m=>{['attend','maybe','absent'].forEach(k=>m.votes[k]=(m.votes[k]||[]).map(n=>n===oldName?newName:n));m.actualAttendance=(m.actualAttendance||[]).map(n=>n===oldName?newName:n);}); write(KEYS.matches,matches);write(KEYS.archive,archiveMatches);
    mannerReviews.forEach(r=>{if(r.targetName===oldName)r.targetName=newName;});write(KEYS.manner,mannerReviews);
    if(localStorage.getItem(KEYS.user)===oldName) localStorage.setItem(KEYS.user,newName);
  }

  function deleteMember(name) {
    if(!confirm(name+' 선수와 참석 기록을 삭제할까요?')) return;
    members=members.filter(m=>m.name!==name); allMatches().forEach(m=>{['attend','maybe','absent'].forEach(k=>m.votes[k]=(m.votes[k]||[]).filter(n=>n!==name));m.actualAttendance=(m.actualAttendance||[]).filter(n=>n!==name);});mannerReviews=mannerReviews.filter(r=>r.targetName!==name);
    write(KEYS.members,members); write(KEYS.matches,matches);write(KEYS.archive,archiveMatches);write(KEYS.manner,mannerReviews); if(localStorage.getItem(KEYS.user)===name)localStorage.removeItem(KEYS.user); renderAll(); toast('회원 정보와 해당 선수의 집계 평가를 삭제했습니다.');
  }

  function voteStatus(match,name) { return ['attend','maybe','absent'].find(k=>(match.votes[k]||[]).includes(name))||''; }
  function renderAttendance() {
    const select=$('#attendanceMatchSelect'),combined=allMatches().slice().sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||''))),current=Number(select.value)||combined[0]?.id;
    select.innerHTML=combined.map(m=>'<option value="'+m.id+'" '+(m.id===current?'selected':'')+'>'+esc(formatMatch(m)+' · '+m.title+(archiveMatches.some(a=>a.id===m.id)?' [보관]':''))+'</option>').join('');
    const match=combined.find(m=>m.id===Number(select.value)); if(!match){$('#attendanceMembers').innerHTML='<p class="empty">일정을 먼저 등록하세요.</p>';$('#attendanceGuests').innerHTML='<p class="empty">일정을 먼저 등록하세요.</p>';$('#finalizeAttendance').disabled=true;return;}
    const completed=isCompletedMatch(match),actual=actualAttendance(match),actualGuests=match.attendanceConfirmed?(match.actualGuests||[]):[];
    $('#attendanceConfirmBadge').textContent=match.attendanceConfirmed?'실제 참석 확정':'출석 미확정';$('#attendanceConfirmBadge').classList.toggle('amber',!match.attendanceConfirmed);$('#finalizeAttendance').disabled=!completed;$('#finalizeAttendance').textContent=match.attendanceConfirmed?'실제 참석 명단 다시 확정':'실제 참석 명단 확정';
    $('#attendanceMembers').innerHTML=members.length?members.map(m=>'<div class="attendance-member"><span><strong>'+esc(m.name)+'</strong><small>'+esc(m.position)+' · 투표 '+(voteStatus(match,m.name)||'미응답')+'</small></span><select class="attendance-status" data-name="'+esc(m.name)+'"><option value="" '+(!voteStatus(match,m.name)?'selected':'')+'>미투표</option><option value="attend" '+(voteStatus(match,m.name)==='attend'?'selected':'')+'>참석</option><option value="maybe" '+(voteStatus(match,m.name)==='maybe'?'selected':'')+'>미정</option><option value="absent" '+(voteStatus(match,m.name)==='absent'?'selected':'')+'>불참</option></select><label class="actual-check"><input class="actual-member" type="checkbox" data-name="'+esc(m.name)+'" '+(actual.includes(m.name)?'checked':'')+' '+(!completed?'disabled':'')+'> 실제 참석</label></div>').join(''):'<p class="empty">등록된 회원이 없습니다.</p>';
    const guests=match.votes.guests||[]; $('#attendanceGuests').innerHTML=guests.length?guests.map((g,i)=>'<div class="guest-admin-row"><span><strong>'+esc(g.name)+'</strong><small>'+esc(g.type)+' · 등록자 '+esc(g.registrar||'-')+'</small></span><label class="actual-check"><input class="actual-guest" type="checkbox" data-name="'+esc(g.name)+'" '+(actualGuests.includes(g.name)?'checked':'')+' '+(!completed?'disabled':'')+'> 실제 참석</label><button class="btn small red remove-guest" data-index="'+i+'" type="button">삭제</button></div>').join(''):'<p class="empty">게스트 신청이 없습니다.</p>';
    $$('.attendance-status').forEach(s=>s.addEventListener('change',()=>changeAttendance(match,s.dataset.name,s.value)));
    $$('.remove-guest').forEach(b=>b.addEventListener('click',()=>removeGuest(match,Number(b.dataset.index))));
  }

  function changeAttendance(match,name,status) {
    ['attend','maybe','absent'].forEach(k=>match.votes[k]=(match.votes[k]||[]).filter(n=>n!==name)); if(status)match.votes[status].push(name); saveMatchCollection(match); renderDashboard(); toast('투표 상태를 변경했습니다.');
  }
  function removeGuest(match,index) { const g=(match.votes.guests||[])[index]; if(!g||!confirm(g.name+' 게스트 신청을 삭제할까요?'))return; match.votes.guests.splice(index,1);saveMatchCollection(match);renderAttendance();renderDashboard();toast('게스트 신청을 삭제했습니다.'); }
  function finalizeAttendance() {
    const match=allMatches().find(m=>m.id===Number($('#attendanceMatchSelect').value));if(!match||!isCompletedMatch(match))return toast('경기가 끝난 뒤 실제 참석을 확정할 수 있습니다.');
    match.actualAttendance=$$('.actual-member:checked').map(input=>input.dataset.name);match.actualGuests=$$('.actual-guest:checked').map(input=>input.dataset.name);match.attendanceConfirmed=true;match.attendanceConfirmedAt=new Date().toISOString();saveMatchCollection(match);renderAll();toast('실제 참석 명단을 확정했습니다.');
  }

  function renderPolls() {
    $('#adminPollList').innerHTML=polls.length?polls.map(p=>{const closed=new Date(p.deadline)<=new Date(),total=p.options.reduce((s,o)=>s+o.voters.length,0);return '<div class="admin-row"><div><h3>'+esc(p.title)+'</h3><p>'+esc(p.anonymous?'익명':'기명')+' · '+esc(p.multiple?'복수선택':'단일선택')+'</p></div><div class="admin-row-meta"><span class="badge '+(closed?'amber':'')+'">'+(closed?'마감':'진행중')+'</span><small>총 '+total+'표 · '+p.deadline.replace('T',' ')+'</small></div><div class="admin-row-actions">'+(!closed?'<button class="btn small amber close-poll" data-id="'+p.id+'" type="button">마감</button>':'')+'<button class="btn small red delete-poll" data-id="'+p.id+'" type="button">삭제</button></div></div>';}).join(''):'<div class="empty-admin">등록된 일반투표가 없습니다.</div>';
    $$('.close-poll').forEach(b=>b.addEventListener('click',()=>closePoll(Number(b.dataset.id)))); $$('.delete-poll').forEach(b=>b.addEventListener('click',()=>deletePoll(Number(b.dataset.id))));
  }
  function closePoll(id){const p=polls.find(x=>x.id===id);if(!p||!confirm(p.title+' 투표를 지금 마감할까요?'))return;p.deadline=isoLocal(new Date());write(KEYS.polls,polls);renderPolls();renderDashboard();toast('투표를 마감했습니다.');}
  function deletePoll(id){const p=polls.find(x=>x.id===id);if(!p||!confirm(p.title+' 투표를 삭제할까요?'))return;polls=polls.filter(x=>x.id!==id);write(KEYS.polls,polls);renderAll();toast('투표를 삭제했습니다.');}

  function mannerAdminCard(name,reviews) {
    if(reviews.length<3)return '<div class="manner-locked"><strong>'+esc(name)+'</strong><br>익명 '+reviews.length+'건 · 공개 기준 미달</div>';
    const average=reviews.reduce((sum,r)=>sum+Number(r.score),0)/reviews.length,tags={};reviews.forEach(r=>(r.tags||[]).forEach(tag=>tags[tag]=(tags[tag]||0)+1));
    const top=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]+' '+x[1]).join(' · ')||'키워드 없음';
    return '<div class="manner-result"><div class="manner-result-head"><strong>'+esc(name)+'</strong><span class="manner-score">★ '+average.toFixed(1)+' / 5</span></div><div class="manner-progress"><span style="width:'+(average/5*100).toFixed(0)+'%"></span></div><small>익명 '+reviews.length+'건 · '+esc(top)+'</small></div>';
  }
  function renderManner() {
    const completed=matches.concat(archiveMatches).filter(isCompletedMatch).sort((a,b)=>(b.date+(b.endTime||b.time||'')).localeCompare(a.date+(a.endTime||a.time||''))),select=$('#adminMannerMatchSelect');
    const previous=Number(select.value),chosen=completed.some(m=>m.id===previous)?previous:(completed[0]?.id||0);
    select.innerHTML=completed.length?completed.map(m=>'<option value="'+m.id+'" '+(m.id===chosen?'selected':'')+'>'+esc(formatMatch(m)+' · '+m.title)+'</option>').join(''):'<option value="">완료된 경기 없음</option>';
    const match=completed.find(m=>m.id===Number(select.value)),reviews=match?mannerReviews.filter(r=>r.matchId===match.id):[],groups={};reviews.forEach(r=>(groups[r.targetName]||(groups[r.targetName]=[])).push(r));
    const names=Object.keys(groups).sort((a,b)=>a.localeCompare(b,'ko')),published=names.filter(name=>groups[name].length>=3);
    const negative=new Set(['과격한 몸싸움','욕설·비난','과도한 훈수','참여도 낮음']),signals=[];
    published.forEach(name=>{const list=groups[name],average=list.reduce((s,r)=>s+Number(r.score),0)/list.length,tags={};list.forEach(r=>(r.tags||[]).filter(tag=>negative.has(tag)).forEach(tag=>tags[tag]=(tags[tag]||0)+1));const flagged=Object.entries(tags).filter(x=>x[1]>=2);if(average<3||flagged.length)signals.push({name,average,flagged});});
    $('#mannerAdminKpis').innerHTML='<div><span>익명 평가</span><strong>'+reviews.length+'건</strong></div><div><span>평가 대상</span><strong>'+names.length+'명</strong></div><div><span>결과 공개</span><strong>'+published.length+'명</strong></div><div><span>주의 신호</span><strong>'+signals.length+'명</strong></div>';
    $('#adminMannerResults').innerHTML=names.length?names.map(name=>mannerAdminCard(name,groups[name])).join(''):'<p class="empty">선택한 경기의 평가가 없습니다.</p>';
    $('#adminMannerSignals').innerHTML=signals.length?signals.map(s=>'<div class="manner-result"><div class="manner-result-head"><strong>'+esc(s.name)+'</strong><span class="manner-score">'+s.average.toFixed(1)+'점</span></div><small>'+(s.flagged.length?esc(s.flagged.map(x=>x[0]+' '+x[1]+'건').join(' · ')):'평균 점수 확인 필요')+'</small></div>').join(''):'<p class="empty">공개 기준을 충족한 주의 신호가 없습니다.</p>';
    $('#resetMannerMatch').disabled=!match||!reviews.length;
  }
  function resetMannerMatch(){const match=matches.concat(archiveMatches).find(m=>m.id===Number($('#adminMannerMatchSelect').value));if(!match||!confirm(match.title+'의 익명 매너평가를 모두 초기화할까요?'))return;mannerReviews=mannerReviews.filter(r=>r.matchId!==match.id);write(KEYS.manner,mannerReviews);renderManner();renderDashboard();toast('선택한 경기의 매너평가를 초기화했습니다.');}

  function rewardMonths() { const months=new Set([new Date().getFullYear()+'-'+pad(new Date().getMonth()+1)]);allMatches().forEach(m=>months.add(monthKey(m.date)));monthlyRewards.forEach(r=>months.add(r.month));return Array.from(months).filter(Boolean).sort().reverse(); }
  function rewardRanking(month) { return members.map(m=>Object.assign({name:m.name},attendanceMetrics(m.name,month))).sort((a,b)=>b.points-a.points||b.attended-a.attended||a.name.localeCompare(b.name,'ko')); }
  function suggestedWinners(ranking) {
    const used=new Set(),winners=[];function take(category,list,detail){const person=list.find(row=>!used.has(row.name));if(!person)return;used.add(person.name);winners.push({category,name:person.name,detail:detail(person)});}
    take('월간 MVP',ranking.filter(r=>r.points>0),r=>r.points+'P');
    take('출석왕',ranking.filter(r=>r.attended>0).sort((a,b)=>b.attended-a.attended||b.points-a.points),r=>'실제 참석 '+r.attended+'회');
    take('약속왕',ranking.filter(r=>r.promised>=2).sort((a,b)=>b.reliability-a.reliability||b.fulfilled-a.fulfilled),r=>'약속 이행률 '+r.reliability+'%');
    take('매너왕',ranking.filter(r=>r.mannerCount>=3).sort((a,b)=>b.mannerAverage-a.mannerAverage),r=>'매너 '+r.mannerAverage.toFixed(1)+'점');
    return winners;
  }
  function renderRewards() {
    const select=$('#adminRewardMonth'),months=rewardMonths(),previous=select.value;select.innerHTML=months.map(month=>'<option value="'+month+'" '+(month===previous?'selected':'')+'>'+month.replace('-','년 ')+'월</option>').join('');
    const month=select.value||months[0],ranking=rewardRanking(month),winners=suggestedWinners(ranking),confirmed=allMatches().filter(m=>monthKey(m.date)===month&&m.attendanceConfirmed),record=monthlyRewards.find(r=>r.month===month);
    $('#adminRewardKpis').innerHTML='<div><span>실제 참석 확정</span><strong>'+confirmed.length+'경기</strong></div><div><span>집계 회원</span><strong>'+ranking.filter(r=>r.eligible).length+'명</strong></div><div><span>현재 1위</span><strong>'+(ranking[0]&&ranking[0].points>0?esc(ranking[0].name):'-')+'</strong></div><div><span>보상 상태</span><strong>'+(record?'확정':'미확정')+'</strong></div>';
    $('#adminRewardRanking').innerHTML=ranking.length?ranking.map((row,index)=>'<div class="reward-admin-row"><b>'+(index+1)+'</b><span><strong>'+esc(row.name)+'</strong><small>출석 '+row.attended+'/'+row.eligible+' · 이행 '+row.reliability+'% · 노쇼 '+row.noShow+'</small></span><em>'+row.points+'P</em></div>').join(''):'<p class="empty">회원이 없습니다.</p>';
    $('#adminRewardWinners').innerHTML=winners.length?winners.map(w=>'<div class="winner-card"><span>'+esc(w.category)+'</span><strong>'+esc(w.name)+'</strong><small>'+esc(w.detail)+'</small></div>').join(''):'<p class="empty">실제 참석을 확정하면 추천 수상자가 표시됩니다.</p>';
    $('#adminRewardHistory').innerHTML=monthlyRewards.length?monthlyRewards.slice().sort((a,b)=>b.month.localeCompare(a.month)).map(r=>'<div class="reward-history-row"><strong>'+r.month.replace('-','년 ')+'월</strong><span>'+(r.winners||[]).map(w=>esc(w.category)+' '+esc(w.name)).join(' · ')+'</span></div>').join(''):'<p class="empty">확정된 월간 보상이 없습니다.</p>';
    $('#finalizeMonthlyReward').textContent=record?'이달 보상 다시 확정':'이달 보상 확정';$('#finalizeMonthlyReward').disabled=!confirmed.length||!winners.length;
  }
  function finalizeMonthlyReward() {
    const month=$('#adminRewardMonth').value,ranking=rewardRanking(month),winners=suggestedWinners(ranking),existing=monthlyRewards.find(r=>r.month===month);if(!winners.length)return toast('확정할 수상자가 없습니다.');
    if(!confirm(month+' 월간 보상을 '+(existing?'다시 ':'')+'확정할까요?'))return;const record={month,winners,finalizedAt:new Date().toISOString(),finalizedBy:(window.GGFCServer?.currentUser||'운영진')};if(existing)Object.assign(existing,record);else monthlyRewards.push(record);write(KEYS.rewards,monthlyRewards);renderRewards();toast('월간 보상과 명예의 전당을 확정했습니다.');
  }

  function renderSettings() {
    $('#settingTeamName').value=settings.teamName||''; $('#settingEyebrow').value=settings.eyebrow||''; $('#settingVenue').value=settings.primaryVenue||''; $('#settingCapacity').value=settings.defaultCapacity||18; $('#settingFee').value=settings.defaultFee||'';
  }
  function saveSettings(event) {
    event.preventDefault(); settings={teamName:$('#settingTeamName').value.trim(),eyebrow:$('#settingEyebrow').value.trim(),primaryVenue:$('#settingVenue').value.trim(),defaultCapacity:Number($('#settingCapacity').value),defaultFee:$('#settingFee').value.trim()}; write(KEYS.settings,settings); applyBrand();toast('팀 설정을 저장했습니다.');
  }
  function applyBrand(){ $('#adminTeamTitle').textContent=(settings.teamName||'팀')+' 관리자'; document.title=(settings.teamName||'팀')+' 관리자'; }
  async function resetAdminAuth(){if(!confirm('이 기기에서 로그아웃할까요? 팀 데이터는 서버에 유지됩니다.'))return;await logout();toast('로그아웃했습니다.');}

  function renderAll(){applyBrand();renderDashboard();renderMatches();renderMembers();renderAttendance();renderPolls();renderManner();renderRewards();renderSettings();}
  function bindEvents(){
    $('#setupForm').addEventListener('submit',setupAdmin);$('#loginForm').addEventListener('submit',loginAdmin);$('#logoutButton').addEventListener('click',logout);
    $$('.admin-tab').forEach(b=>b.addEventListener('click',()=>setAdminTab(b.dataset.adminTab)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>setAdminTab(b.dataset.go)));
    $('#adminNewMatch').addEventListener('click',()=>openMatchForm());$('#adminMatchForm').addEventListener('submit',saveMatch);$('#adminNewMember').addEventListener('click',()=>openMemberForm());$('#adminMemberForm').addEventListener('submit',saveMember);
    $('#attendanceMatchSelect').addEventListener('change',renderAttendance);$('#finalizeAttendance').addEventListener('click',finalizeAttendance);$('#adminMannerMatchSelect').addEventListener('change',renderManner);$('#resetMannerMatch').addEventListener('click',resetMannerMatch);$('#adminRewardMonth').addEventListener('change',renderRewards);$('#finalizeMonthlyReward').addEventListener('click',finalizeMonthlyReward);$('#settingsForm').addEventListener('submit',saveSettings);$('#resetAdminAuth').addEventListener('click',resetAdminAuth);
    $$('[data-close-admin]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.closeAdmin)));$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id);}));
  }
  document.addEventListener('ggfc-server-error',event=>toast(event.detail?.message||'서버 저장에 실패했습니다.'));
  bindEvents();applyBrand();showAuth();
})();
