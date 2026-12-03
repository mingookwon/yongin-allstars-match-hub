(() => {
  'use strict';

  const KEYS = {
    matches:'yongin_allstars_matches_v3',
    members:'yongin_allstars_members_v3',
    polls:'yongin_allstars_polls_v3',
    proposals:'yongin_allstars_proposals_v3',
    ratings:'yongin_allstars_ratings_v3',
    manner:'yongin_allstars_manner_reviews_v1',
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
  const write = (key,value) => localStorage.setItem(key,JSON.stringify(value));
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
  let members=read(KEYS.members,[]);
  let polls=read(KEYS.polls,[]);
  let mannerReviews=read(KEYS.manner,[]);
  let settings=read(KEYS.settings,{teamName:'용인 Give & Go GGFC',eyebrow:'GIVE & GO FOOTBALL CLUB',primaryVenue:'영덕레스피아 풋살장',defaultCapacity:18,defaultFee:'공지 확인'});
  if(settings.teamName==='용인 올스타즈'){settings.teamName='용인 Give & Go GGFC';settings.eyebrow='GIVE & GO FOOTBALL CLUB';write(KEYS.settings,settings);}
  const scheduleFixes={101:{title:'11월 26일 기흥호수공원 풋살',type:'예약 확정',venue:'기흥호수공원 풋살장',address:'경기 용인시 기흥구 동백죽전대로 900',parking:'공원 주차장 이용',note:'실제 예약 완료된 풋살 일정'},102:{title:'11월 28일 영덕 풋살',type:'예약 확정',venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'실제 예약 완료된 풋살 일정'}};
  const schedulePatchKey='yongin_allstars_schedule_patch_20261126_v2';if(!localStorage.getItem(schedulePatchKey)){matches.forEach(m=>{if(scheduleFixes[m.id]&&(m.venue||'').includes('확인'))Object.assign(m,scheduleFixes[m.id]);});[95,96].forEach(id=>{if(!matches.some(m=>m.id===id))matches.push(clone(scheduleDefaults.find(m=>m.id===id)));});write(KEYS.matches,matches);localStorage.setItem(schedulePatchKey,'done');}
  const schedulePatchV3='yongin_allstars_schedule_patch_20261204_v3';if(!localStorage.getItem(schedulePatchV3)){const match29=matches.find(m=>m.id===107);if(match29)Object.assign(match29,{title:'12월 29일 영덕 풋살',type:'예약 일정',time:'20:00',endTime:'22:00',deadline:'2026-12-29T14:00',venue:'영덕레스피아 풋살장',address:'경기 용인시 기흥구 영덕동 1104',parking:'구장 주차장 이용',note:'화요일 저녁 실제 풋살 일정'});if(!matches.some(m=>m.id===108))matches.push(clone(scheduleDefaults.find(m=>m.id===108)));write(KEYS.matches,matches);localStorage.setItem(schedulePatchV3,'done');}
  if(!localStorage.getItem(KEYS.matches)) write(KEYS.matches,matches);

  function toast(message) { const el=$('#adminToast'); el.textContent=message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2200); }
  function openModal(id) { $('#'+id).classList.add('open'); }
  function closeModal(id) { $('#'+id).classList.remove('open'); }
  function formatMatch(m) { return m.date+' · '+(m.time?(m.time+(m.endTime?'~'+m.endTime:'')):'시간 확인 중'); }
  function countVotes(m) { return (m.votes.attend||[]).length+(m.votes.maybe||[]).length+(m.votes.guests||[]).length; }
  function isCompletedMatch(m) { if(m.type==='경기 완료')return true;const end=m.endTime||m.time;return !!end&&Date.now()>=new Date(m.date+'T'+end+':00').getTime(); }

  function bytesToBase64(bytes) { let s=''; bytes.forEach(b=>s+=String.fromCharCode(b)); return btoa(s); }
  function base64ToBytes(text) { return Uint8Array.from(atob(text),c=>c.charCodeAt(0)); }
  async function hashPassword(password,salt) {
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:salt,iterations:120000,hash:'SHA-256'},key,256);
    return bytesToBase64(new Uint8Array(bits));
  }

  function showAuth() {
    const auth=read(KEYS.auth,null),signed=sessionStorage.getItem(KEYS.session)==='ok';
    if(auth&&signed){ $('#authGate').classList.add('hidden'); $('#adminShell').classList.remove('hidden'); $('#logoutButton').classList.remove('hidden'); renderAll(); return; }
    $('#authGate').classList.remove('hidden'); $('#adminShell').classList.add('hidden'); $('#logoutButton').classList.add('hidden');
    $('#setupPane').classList.toggle('hidden',!!auth); $('#loginPane').classList.toggle('hidden',!auth);
    if(auth) $('#loginHint').textContent=auth.name+' 관리자님, 비밀번호를 입력하세요.';
  }

  async function setupAdmin(event) {
    event.preventDefault();
    const password=$('#setupPassword').value,confirmPassword=$('#setupPasswordConfirm').value;
    if(password!==confirmPassword) return toast('비밀번호 확인이 일치하지 않습니다.');
    const salt=crypto.getRandomValues(new Uint8Array(16));
    const auth={name:$('#setupName').value.trim(),salt:bytesToBase64(salt),hash:await hashPassword(password,salt),createdAt:new Date().toISOString()};
    write(KEYS.auth,auth); sessionStorage.setItem(KEYS.session,'ok'); event.target.reset(); showAuth(); toast('첫 관리자를 등록했습니다.');
  }

  async function loginAdmin(event) {
    event.preventDefault();
    const auth=read(KEYS.auth,null); if(!auth) return showAuth();
    const hash=await hashPassword($('#loginPassword').value,base64ToBytes(auth.salt));
    if(hash!==auth.hash){ $('#loginPassword').value=''; return toast('비밀번호가 맞지 않습니다.'); }
    sessionStorage.setItem(KEYS.session,'ok'); $('#loginPassword').value=''; showAuth(); toast('관리자 모드로 로그인했습니다.');
  }

  function logout() { sessionStorage.removeItem(KEYS.session); showAuth(); }
  function setAdminTab(tab) {
    $$('.admin-tab').forEach(b=>b.classList.toggle('active',b.dataset.adminTab===tab));
    $$('.admin-section').forEach(s=>s.classList.toggle('active',s.id===tab+'AdminSection'));
    if(tab==='schedule') renderMatches(); if(tab==='members') renderMembers(); if(tab==='attendance') renderAttendance(); if(tab==='polls') renderPolls(); if(tab==='manner') renderManner(); if(tab==='settings') renderSettings();
  }

  function renderDashboard() {
    const today=new Date().toISOString().slice(0,10),upcoming=matches.filter(m=>m.date>=today).sort((a,b)=>a.date.localeCompare(b.date));
    const auth=read(KEYS.auth,{name:'관리자'}); $('#adminNameBadge').textContent=auth.name+' 관리자';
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
    $('#adminMemberTable').innerHTML=sorted.length?sorted.map(m=>'<tr><td><b>'+esc(m.name)+'</b></td><td><span class="role-chip">'+esc(m.role)+'</span></td><td>'+esc(m.position)+'</td><td>'+Number(m.score).toFixed(1)+'</td><td>'+m.games+'</td><td><div class="admin-row-actions"><button class="btn small edit-member" data-name="'+esc(m.name)+'" type="button">수정</button><button class="btn small red delete-member" data-name="'+esc(m.name)+'" type="button">삭제</button></div></td></tr>').join(''):'<tr><td colspan="6" class="empty-table">등록된 선수가 없습니다. 새 회원을 등록하세요.</td></tr>';
    $$('.edit-member').forEach(b=>b.addEventListener('click',()=>openMemberForm(b.dataset.name)));
    $$('.delete-member').forEach(b=>b.addEventListener('click',()=>deleteMember(b.dataset.name)));
  }

  function openMemberForm(name) {
    const m=name?members.find(x=>x.name===name):null; $('#adminMemberModalTitle').textContent=m?'회원 수정':'회원 등록';
    $('#adminMemberOriginalName').value=m?m.name:''; $('#adminMemberName').value=m?m.name:''; $('#adminMemberRole').value=m?m.role:'정회원'; $('#adminMemberPosition').value=m?m.position:'멀티'; $('#adminMemberRating').value=m?m.score:5;
    openModal('adminMemberModal');
  }

  function saveMember(event) {
    event.preventDefault(); const original=$('#adminMemberOriginalName').value,name=$('#adminMemberName').value.trim(); if(members.some(m=>m.name===name&&m.name!==original)) return toast('이미 등록된 이름입니다.');
    const current=members.find(m=>m.name===original),value={name:name,role:$('#adminMemberRole').value,position:$('#adminMemberPosition').value,score:Number($('#adminMemberRating').value)};
    if(current){ const old=current.name; Object.assign(current,value); if(old!==name) renameReferences(old,name); }
    else members.push(Object.assign(value,{attendance:0,games:0,wins:0,draws:0,losses:0,titles:0,goals:0}));
    write(KEYS.members,members); closeModal('adminMemberModal'); renderAll(); toast('회원 정보를 저장했습니다.');
  }

  function renameReferences(oldName,newName) {
    matches.forEach(m=>['attend','maybe','absent'].forEach(k=>m.votes[k]=(m.votes[k]||[]).map(n=>n===oldName?newName:n))); write(KEYS.matches,matches);
    mannerReviews.forEach(r=>{if(r.targetName===oldName)r.targetName=newName;});write(KEYS.manner,mannerReviews);
    if(localStorage.getItem(KEYS.user)===oldName) localStorage.setItem(KEYS.user,newName);
  }

  function deleteMember(name) {
    if(!confirm(name+' 선수와 참석 기록을 삭제할까요?')) return;
    members=members.filter(m=>m.name!==name); matches.forEach(m=>['attend','maybe','absent'].forEach(k=>m.votes[k]=(m.votes[k]||[]).filter(n=>n!==name)));mannerReviews=mannerReviews.filter(r=>r.targetName!==name);
    write(KEYS.members,members); write(KEYS.matches,matches);write(KEYS.manner,mannerReviews); if(localStorage.getItem(KEYS.user)===name)localStorage.removeItem(KEYS.user); renderAll(); toast('회원 정보와 해당 선수의 집계 평가를 삭제했습니다.');
  }

  function voteStatus(match,name) { return ['attend','maybe','absent'].find(k=>(match.votes[k]||[]).includes(name))||''; }
  function renderAttendance() {
    const select=$('#attendanceMatchSelect'),current=Number(select.value)||matches.slice().sort((a,b)=>a.date.localeCompare(b.date))[0]?.id;
    select.innerHTML=matches.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(m=>'<option value="'+m.id+'" '+(m.id===current?'selected':'')+'>'+esc(formatMatch(m)+' · '+m.title)+'</option>').join('');
    const match=matches.find(m=>m.id===Number(select.value)); if(!match){$('#attendanceMembers').innerHTML='<p class="empty">일정을 먼저 등록하세요.</p>';$('#attendanceGuests').innerHTML='<p class="empty">일정을 먼저 등록하세요.</p>';return;}
    $('#attendanceMembers').innerHTML=members.length?members.map(m=>'<div class="attendance-member"><span><strong>'+esc(m.name)+'</strong><small>'+esc(m.position)+' · '+m.score.toFixed(1)+'</small></span><select class="attendance-status" data-name="'+esc(m.name)+'"><option value="" '+(!voteStatus(match,m.name)?'selected':'')+'>미투표</option><option value="attend" '+(voteStatus(match,m.name)==='attend'?'selected':'')+'>참석</option><option value="maybe" '+(voteStatus(match,m.name)==='maybe'?'selected':'')+'>미정</option><option value="absent" '+(voteStatus(match,m.name)==='absent'?'selected':'')+'>불참</option></select></div>').join(''):'<p class="empty">등록된 회원이 없습니다.</p>';
    const guests=match.votes.guests||[]; $('#attendanceGuests').innerHTML=guests.length?guests.map((g,i)=>'<div class="guest-admin-row"><span><strong>'+esc(g.name)+'</strong><small>'+esc(g.type)+' · 등록자 '+esc(g.registrar||'-')+'</small></span><button class="btn small red remove-guest" data-index="'+i+'" type="button">삭제</button></div>').join(''):'<p class="empty">게스트 신청이 없습니다.</p>';
    $$('.attendance-status').forEach(s=>s.addEventListener('change',()=>changeAttendance(match,s.dataset.name,s.value)));
    $$('.remove-guest').forEach(b=>b.addEventListener('click',()=>removeGuest(match,Number(b.dataset.index))));
  }

  function changeAttendance(match,name,status) {
    ['attend','maybe','absent'].forEach(k=>match.votes[k]=(match.votes[k]||[]).filter(n=>n!==name)); if(status)match.votes[status].push(name); write(KEYS.matches,matches); renderDashboard(); toast('참석 상태를 변경했습니다.');
  }
  function removeGuest(match,index) { const g=(match.votes.guests||[])[index]; if(!g||!confirm(g.name+' 게스트 신청을 삭제할까요?'))return; match.votes.guests.splice(index,1);write(KEYS.matches,matches);renderAttendance();renderDashboard();toast('게스트 신청을 삭제했습니다.'); }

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
    const completed=matches.filter(isCompletedMatch).sort((a,b)=>(b.date+(b.endTime||b.time||'')).localeCompare(a.date+(a.endTime||a.time||''))),select=$('#adminMannerMatchSelect');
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
  function resetMannerMatch(){const match=matches.find(m=>m.id===Number($('#adminMannerMatchSelect').value));if(!match||!confirm(match.title+'의 익명 매너평가를 모두 초기화할까요?'))return;mannerReviews=mannerReviews.filter(r=>r.matchId!==match.id);write(KEYS.manner,mannerReviews);renderManner();renderDashboard();toast('선택한 경기의 매너평가를 초기화했습니다.');}

  function renderSettings() {
    $('#settingTeamName').value=settings.teamName||''; $('#settingEyebrow').value=settings.eyebrow||''; $('#settingVenue').value=settings.primaryVenue||''; $('#settingCapacity').value=settings.defaultCapacity||18; $('#settingFee').value=settings.defaultFee||'';
  }
  function saveSettings(event) {
    event.preventDefault(); settings={teamName:$('#settingTeamName').value.trim(),eyebrow:$('#settingEyebrow').value.trim(),primaryVenue:$('#settingVenue').value.trim(),defaultCapacity:Number($('#settingCapacity').value),defaultFee:$('#settingFee').value.trim()}; write(KEYS.settings,settings); applyBrand();toast('팀 설정을 저장했습니다.');
  }
  function applyBrand(){ $('#adminTeamTitle').textContent=(settings.teamName||'팀')+' 관리자'; document.title=(settings.teamName||'팀')+' 관리자'; }
  function resetAdminAuth(){if(!confirm('관리자 로그인을 초기화할까요? 팀 일정과 회원 데이터는 유지됩니다.'))return;localStorage.removeItem(KEYS.auth);sessionStorage.removeItem(KEYS.session);showAuth();toast('관리자 로그인을 초기화했습니다.');}

  function renderAll(){applyBrand();renderDashboard();renderMatches();renderMembers();renderAttendance();renderPolls();renderManner();renderSettings();}
  function bindEvents(){
    $('#setupForm').addEventListener('submit',setupAdmin);$('#loginForm').addEventListener('submit',loginAdmin);$('#logoutButton').addEventListener('click',logout);
    $$('.admin-tab').forEach(b=>b.addEventListener('click',()=>setAdminTab(b.dataset.adminTab)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>setAdminTab(b.dataset.go)));
    $('#adminNewMatch').addEventListener('click',()=>openMatchForm());$('#adminMatchForm').addEventListener('submit',saveMatch);$('#adminNewMember').addEventListener('click',()=>openMemberForm());$('#adminMemberForm').addEventListener('submit',saveMember);
    $('#attendanceMatchSelect').addEventListener('change',renderAttendance);$('#adminMannerMatchSelect').addEventListener('change',renderManner);$('#resetMannerMatch').addEventListener('click',resetMannerMatch);$('#settingsForm').addEventListener('submit',saveSettings);$('#resetAdminAuth').addEventListener('click',resetAdminAuth);
    $$('[data-close-admin]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.closeAdmin)));$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id);}));
  }
  bindEvents();applyBrand();showAuth();
})();
