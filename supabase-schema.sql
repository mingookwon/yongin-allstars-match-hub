-- 용인 Give & Go GGFC Match Hub / Supabase schema draft
-- 브라우저에는 anon key만 사용하고 service-role key는 절대 노출하지 않습니다.

create extension if not exists pgcrypto;

create type public.member_role as enum ('admin','sub_admin','member','guest','acquaintance');
create type public.vote_status as enum ('attend','maybe','absent');
create type public.guest_type as enum ('mercenary','friend','prejoin');

create table public.members (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  name text not null unique,
  role public.member_role not null default 'member',
  position text not null default '멀티',
  rating numeric(3,1) not null default 5.0 check (rating between 0 and 10),
  birth_year smallint,
  phone text,
  kakao_id text,
  joined_on date not null default current_date,
  withdrawn boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.venues (
  id bigint generated always as identity primary key,
  name text not null,
  address text,
  parking text,
  note text,
  created_at timestamptz not null default now()
);

create table public.matches (
  id bigint generated always as identity primary key,
  title text not null,
  match_type text not null default '예약 일정',
  venue_id bigint references public.venues(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  vote_deadline timestamptz not null,
  capacity integer not null check (capacity between 6 and 40),
  fee integer not null default 0,
  note text,
  created_by uuid references public.members(id),
  created_at timestamptz not null default now()
);

create table public.match_votes (
  id bigint generated always as identity primary key,
  match_id bigint not null references public.matches(id) on delete cascade,
  member_id uuid references public.members(id) on delete cascade,
  status public.vote_status not null default 'attend',
  is_guest boolean not null default false,
  guest_type public.guest_type,
  guest_name text,
  guest_birth_year smallint,
  guest_phone text,
  guest_skill numeric(3,1),
  registered_by uuid references public.members(id),
  voted_at timestamptz not null default now(),
  check ((is_guest = false and member_id is not null) or (is_guest = true and guest_name is not null))
);
create unique index match_votes_member_once on public.match_votes(match_id,member_id) where member_id is not null and is_guest = false;

create table public.match_team_proposals (
  id bigint generated always as identity primary key,
  match_id bigint not null references public.matches(id) on delete cascade,
  author_id uuid not null references public.members(id),
  parent_id bigint references public.match_team_proposals(id),
  proposal_type text not null default 'initial',
  step integer not null default 1,
  teams_json jsonb not null,
  average_diff numeric(4,2) not null,
  within_0_5 boolean generated always as (average_diff <= 0.5) stored,
  swap_summary text,
  created_at timestamptz not null default now()
);

create table public.polls (
  id bigint generated always as identity primary key,
  title text not null,
  is_anonymous boolean not null default false,
  allow_multiple boolean not null default false,
  result_visibility text not null default 'always' check (result_visibility in ('always','after_close','admin_only')),
  closes_at timestamptz not null,
  created_by uuid not null references public.members(id),
  created_at timestamptz not null default now()
);

create table public.poll_options (
  id bigint generated always as identity primary key,
  poll_id bigint not null references public.polls(id) on delete cascade,
  label text not null,
  sort_order integer not null default 0
);

create table public.poll_votes (
  id bigint generated always as identity primary key,
  poll_id bigint not null references public.polls(id) on delete cascade,
  option_id bigint not null references public.poll_options(id) on delete cascade,
  member_id uuid references public.members(id) on delete cascade,
  anonymous_token uuid,
  created_at timestamptz not null default now(),
  check (member_id is not null or anonymous_token is not null)
);

create table public.rating_sessions (
  id bigint generated always as identity primary key,
  title text not null,
  reviewer_count smallint not null default 2 check (reviewer_count in (2,3)),
  status text not null default 'open' check (status in ('open','finalized','cancelled')),
  created_by uuid not null references public.members(id),
  created_at timestamptz not null default now(),
  finalized_at timestamptz
);

create table public.rating_votes (
  id bigint generated always as identity primary key,
  session_id bigint not null references public.rating_sessions(id) on delete cascade,
  target_member_id uuid not null references public.members(id) on delete cascade,
  reviewer_id uuid not null references public.members(id) on delete cascade,
  delta numeric(3,1) not null check (delta in (-1,-0.5,0,0.5,1)),
  note text,
  created_at timestamptz not null default now(),
  unique(session_id,target_member_id,reviewer_id)
);

create table public.match_manner_reviews (
  id bigint generated always as identity primary key,
  match_id bigint not null references public.matches(id) on delete cascade,
  reviewer_id uuid not null references public.members(id) on delete cascade,
  target_member_id uuid not null references public.members(id) on delete cascade,
  score smallint not null check (score between 1 and 5),
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  unique(match_id,reviewer_id,target_member_id),
  check(reviewer_id <> target_member_id)
);

create table public.match_rounds (
  id bigint generated always as identity primary key,
  match_id bigint not null references public.matches(id) on delete cascade,
  round_no integer not null,
  created_at timestamptz not null default now(),
  unique(match_id,round_no)
);

create table public.round_teams (
  id bigint generated always as identity primary key,
  round_id bigint not null references public.match_rounds(id) on delete cascade,
  team_name text not null,
  captain_id uuid references public.members(id),
  goals_for integer not null default 0,
  goals_against integer not null default 0,
  result text check (result in ('win','draw','loss')),
  is_champion boolean not null default false
);

create table public.round_players (
  round_team_id bigint not null references public.round_teams(id) on delete cascade,
  member_id uuid not null references public.members(id) on delete cascade,
  goals integer not null default 0,
  primary key(round_team_id,member_id)
);

-- 기본은 전부 잠금. 실제 운영 전 Auth/RPC 설계에 맞는 최소 정책만 추가합니다.
alter table public.members enable row level security;
alter table public.venues enable row level security;
alter table public.matches enable row level security;
alter table public.match_votes enable row level security;
alter table public.match_team_proposals enable row level security;
alter table public.polls enable row level security;
alter table public.poll_options enable row level security;
alter table public.poll_votes enable row level security;
alter table public.rating_sessions enable row level security;
alter table public.rating_votes enable row level security;
alter table public.match_manner_reviews enable row level security;
alter table public.match_rounds enable row level security;
alter table public.round_teams enable row level security;
alter table public.round_players enable row level security;

-- 예시: 로그인 사용자는 자신의 최소 회원행만 조회합니다.
create policy members_read_self on public.members
for select to authenticated
using (auth.uid() = auth_user_id);

create policy match_votes_manage_self on public.match_votes
for all to authenticated
using (member_id = (select id from public.members where auth_user_id = auth.uid()))
with check (member_id = (select id from public.members where auth_user_id = auth.uid()));

-- 운영진 전체조회/연락처 조회/평점 확정은 SECURITY DEFINER RPC에서
-- auth.uid()와 members.role을 다시 검증한 뒤 구현하세요.
-- 매너평가도 직접 SELECT 정책을 열지 않습니다. SECURITY DEFINER RPC에서 아래를 모두 확인해야 합니다.
-- 1) reviewer_id가 auth.uid()에 연결된 본인인지
-- 2) reviewer와 target 모두 해당 match_id에 attend로 확정됐는지
-- 3) matches.ends_at 이후인지, 본인 평가가 아닌지, 경기·대상별 1회인지
-- 4) 집계 RPC는 reviewer_id를 반환하지 않고 응답 3건 이상인 대상만 평균·태그 수를 반환하는지
