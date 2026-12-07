(() => {
  'use strict';

  const KEYS = {
    matches:'yongin_allstars_matches_v3', members:'yongin_allstars_members_v3', user:'yongin_allstars_user_v3',
    polls:'yongin_allstars_polls_v3', proposals:'yongin_allstars_proposals_v3', ratings:'yongin_allstars_ratings_v3',
    manner:'yongin_allstars_manner_reviews_v1', archive:'yongin_allstars_match_archive_v1',
    community:'yongin_allstars_community_v1', rewards:'yongin_allstars_monthly_rewards_v1',
    settings:'yongin_allstars_team_settings_v1'
  };
  const STATE_KEYS = [KEYS.matches,KEYS.polls,KEYS.proposals,KEYS.ratings,KEYS.manner,KEYS.archive,KEYS.community,KEYS.rewards,KEYS.settings];
  const API_BASE = location.hostname.endsWith('.github.io') ? 'https://yongin-allstars-match-hub.mingu2929.chatgpt.site' : '';
  const TOKEN_KEY = 'ggfc_api_token_v1';
  const localSnapshot = Object.fromEntries(STATE_KEYS.map(key=>[key,localStorage.getItem(key)]).filter(([,value])=>value!==null));

  async function request(path,options={}) {
    const headers=Object.assign({'content-type':'application/json'},options.headers||{}),token=localStorage.getItem(TOKEN_KEY);
    if(token)headers.authorization='Bearer '+token;
    const response=await fetch(API_BASE+path,Object.assign({},options,{credentials:API_BASE?'omit':'same-origin',headers}));
    const payload=await response.json().catch(()=>({error:'서버 응답을 읽지 못했습니다.'}));
    if(!response.ok) throw new Error(payload.error||'서버 요청에 실패했습니다.');
    return payload;
  }

  const server = {
    online:false,currentUser:'',currentRole:'',hasMembers:false,missingKeys:new Set(),localSnapshot,
    apply(data) {
      Object.entries(data.state||{}).forEach(([key,value])=>localStorage.setItem(key,JSON.stringify(value)));
      if(Array.isArray(data.members)) localStorage.setItem(KEYS.members,JSON.stringify(data.members));
      if(data.currentUser){localStorage.setItem(KEYS.user,data.currentUser);}else{localStorage.removeItem(KEYS.user);}
      this.currentUser=data.currentUser||'';this.currentRole=data.currentRole||'';this.hasMembers=!!data.hasMembers;
      this.missingKeys=new Set(data.missingKeys||[]);this.online=true;
      document.dispatchEvent(new CustomEvent('ggfc-server-status',{detail:{online:true,user:this.currentUser,role:this.currentRole}}));
      return data;
    },
    async refresh(){return this.apply(await request('/api/bootstrap'));},
    async save(key,value) {
      try {
        if(key===KEYS.members){const data=await request('/api/admin/members',{method:'PUT',body:JSON.stringify({members:value})});localStorage.setItem(KEYS.members,JSON.stringify(data.members));return data;}
        if(!STATE_KEYS.includes(key))return null;
        const data=await request('/api/state',{method:'PUT',body:JSON.stringify({key,value})});this.missingKeys.delete(key);return data;
      } catch(error) {
        document.dispatchEvent(new CustomEvent('ggfc-server-error',{detail:{message:error.message}}));throw error;
      }
    },
    async syncLocalState() {
      const source=Object.assign({},localSnapshot);
      for(const key of STATE_KEYS){
        const raw=source[key]??localStorage.getItem(key);if(raw==null)continue;
        try{await this.save(key,JSON.parse(raw));}catch(error){if(error.message.includes('권한'))break;}
      }
      return this.refresh();
    },
    async signup(name,phone,position) {
      const result=await request('/api/auth/signup',{method:'POST',body:JSON.stringify({name,phone,position})});
      if(result.token)localStorage.setItem(TOKEN_KEY,result.token);
      await this.refresh();await this.syncLocalState();return this.refresh();
    },
    async login(name,pin){const result=await request('/api/auth/login',{method:'POST',body:JSON.stringify({name,pin})});if(result.token)localStorage.setItem(TOKEN_KEY,result.token);return this.refresh();},
    async logout(){await request('/api/auth/logout',{method:'POST',body:'{}'});localStorage.removeItem(TOKEN_KEY);return this.refresh();},
    async updateProfile(position,phone){
      await request('/api/account/profile',{method:'PUT',body:JSON.stringify({position,phone})});
      return this.refresh();
    }
  };

  window.GGFCServer=server;
  window.GGFCReady=server.refresh().catch(error=>{
    server.online=false;document.dispatchEvent(new CustomEvent('ggfc-server-status',{detail:{online:false}}));
    document.dispatchEvent(new CustomEvent('ggfc-server-error',{detail:{message:'서버 연결 실패 · 임시로 이 기기에 저장합니다.'}}));
    return {state:{},members:JSON.parse(localStorage.getItem(KEYS.members)||'[]'),currentUser:localStorage.getItem(KEYS.user)||''};
  });
})();
