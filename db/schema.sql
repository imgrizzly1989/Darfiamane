-- Darfiamane — schéma PostgreSQL (compatible Supabase, Neon ou tout PostgreSQL 14+)
-- Idempotent : peut être rejoué sans risque.
create extension if not exists pgcrypto;

create table if not exists app_meta (key text primary key, value text not null);

create table if not exists roles (key text primary key, label text not null, staff boolean not null);
insert into roles values
 ('super_admin','Super administrateur',true),('direction','Direction',true),
 ('responsable_agence','Responsable d''agence',true),('commercial','Commercial',true),
 ('recruteur','Recruteur',true),('responsable_privilege','Responsable Privilege',true),
 ('comptabilite','Comptabilité',true),('support','Support',true),
 ('client','Client',false),('candidat','Candidat',false)
on conflict (key) do nothing;

create table if not exists cities (key text primary key, label text not null, code char(3) not null unique);
insert into cities values ('casablanca','Casablanca','CAS'),('rabat','Rabat','RAB'),('marrakech','Marrakech','MAR'),('tanger','Tanger','TAN')
on conflict (key) do nothing;

create table if not exists services (key text primary key, label text not null, active boolean not null default true);
insert into services values ('nounou','Nounou',true),('menage','Personnel de ménage',true),('chauffeur','Chauffeur privé',true),
 ('cuisine','Cuisinière / cuisinier',true),('jardin','Jardinier',true),('gouvernante','Gouvernante',false)
on conflict (key) do nothing;

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text not null unique, whatsapp text, email text,
  contact_pref text not null default 'whatsapp', locale text not null default 'fr',
  tier text not null default 'signature' check (tier in ('signature','privilege')),
  preferences text, created_at timestamptz not null default now());

create table if not exists candidates (
  id uuid primary key default gen_random_uuid(),
  first_name text not null, last_name text not null, phone text not null, whatsapp text, email text,
  city text not null references cities, trades text[] not null, years int not null default 0 check (years between 0 and 60),
  languages text[] not null default '{}', availability text[] not null default '{}', schedule text,
  start_date date, qualifications text, experience text, locale text not null default 'fr',
  admin_status text not null default 'nouveau' check (admin_status in ('nouveau','en_etude','valide','refuse','archive')),
  availability_status text not null default 'disponible' check (availability_status in ('disponible','en_entretien','place','indisponible')),
  consent_at timestamptz not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists candidates_phone on candidates(phone);

create table if not exists candidate_skills (
  candidate_id uuid not null references candidates on delete cascade, skill text not null, primary key (candidate_id, skill));

create table if not exists professional_references (
  id uuid primary key default gen_random_uuid(), candidate_id uuid not null references candidates on delete cascade,
  name text not null, relation text, phone text, contact_allowed boolean not null default false,
  status text not null default 'a_verifier' check (status in ('a_verifier','verifiee','injoignable','non_concluante')),
  notes text, checked_by uuid, checked_at timestamptz);

create table if not exists users (
  id uuid primary key default gen_random_uuid(), role text not null references roles, name text not null,
  email text unique, phone text unique, password_hash text, locale text not null default 'fr', active boolean not null default true,
  client_id uuid references clients on delete cascade, candidate_id uuid references candidates on delete cascade,
  created_at timestamptz not null default now(), last_login_at timestamptz,
  check (email is not null or phone is not null or client_id is not null or candidate_id is not null));
create table if not exists sessions (
  token_hash text primary key, user_id uuid not null references users on delete cascade,
  expires_at timestamptz not null, created_at timestamptz not null default now());
create table if not exists access_links (
  token_hash text primary key, user_id uuid not null references users on delete cascade,
  expires_at timestamptz not null, used_at timestamptz, created_by uuid);

create table if not exists ref_counters (kind text not null, year int not null, n int not null, primary key (kind, year));

create table if not exists client_requests (
  id uuid primary key default gen_random_uuid(), ref text not null unique,
  client_id uuid not null references clients on delete cascade,
  service text not null references services, city text not null references cities,
  tier text not null default 'signature' check (tier in ('signature','privilege')),
  headcount int not null default 1 check (headcount between 1 and 50), start_date date, schedule text,
  availability text, languages text[] not null default '{}', experience_min int not null default 0,
  budget text, details jsonb not null default '{}', message text,
  stage text not null default 'nouvelle' check (stage in ('nouvelle','a_contacter','qualifiee','recherche','preselection','presentes','entretien','decision','placement','suivi','cloture')),
  assigned_to uuid references users on delete set null, source text not null default 'site',
  consent_at timestamptz, first_contact_at timestamptz, closed_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists client_requests_stage on client_requests(stage);
create index if not exists client_requests_client on client_requests(client_id);
create table if not exists request_events (
  id bigserial primary key, request_id uuid not null references client_requests on delete cascade,
  from_stage text, to_stage text not null, user_id uuid, created_at timestamptz not null default now());

create table if not exists matches (
  id uuid primary key default gen_random_uuid(), request_id uuid not null references client_requests on delete cascade,
  candidate_id uuid not null references candidates on delete cascade, score int not null, reasons jsonb not null default '[]',
  status text not null default 'preselectionne' check (status in ('preselectionne','partage','interesse','decline')),
  summary text, created_by uuid, shared_at timestamptz, created_at timestamptz not null default now(), unique (request_id, candidate_id));

create table if not exists interviews (
  id uuid primary key default gen_random_uuid(), request_id uuid references client_requests on delete cascade,
  candidate_id uuid references candidates on delete cascade, starts_at timestamptz, wish text, place text,
  status text not null default 'propose' check (status in ('demande','propose','confirme','termine','annule')),
  created_at timestamptz not null default now(), check (request_id is not null or candidate_id is not null));

create table if not exists placements (
  id uuid primary key default gen_random_uuid(), request_id uuid not null references client_requests on delete cascade,
  candidate_id uuid not null references candidates, start_date date not null, end_date date, terms text,
  status text not null default 'confirme' check (status in ('confirme','termine','interrompu')), created_at timestamptz not null default now());

create table if not exists evaluations (
  id uuid primary key default gen_random_uuid(), candidate_id uuid not null references candidates on delete cascade,
  trade text not null references services, scores jsonb not null, comment text, conclusion text not null,
  evaluator uuid not null references users, created_at timestamptz not null default now());

create table if not exists quotes (
  id uuid primary key default gen_random_uuid(), ref text not null unique, request_id uuid not null references client_requests on delete cascade,
  label text not null, amount_mad numeric(12,2) not null check (amount_mad >= 0), terms text, valid_until date,
  status text not null default 'brouillon' check (status in ('brouillon','envoye','accepte','decline')),
  decided_at timestamptz, created_at timestamptz not null default now());

create table if not exists messages (
  id bigserial primary key, channel text not null check (channel in ('portail','whatsapp')),
  client_id uuid references clients on delete cascade, candidate_id uuid references candidates on delete cascade,
  request_id uuid references client_requests on delete set null, wa_id text, wa_message_id text unique,
  direction text not null check (direction in ('entrant','sortant')), body text not null, author_id uuid,
  created_at timestamptz not null default now(), read_at timestamptz);
create index if not exists messages_client on messages(client_id, id);
create index if not exists messages_candidate on messages(candidate_id, id);

create table if not exists notes (
  id bigserial primary key, entity text not null, entity_id uuid not null, body text not null,
  author_id uuid references users on delete set null, created_at timestamptz not null default now());

create table if not exists documents (
  id uuid primary key default gen_random_uuid(), client_id uuid references clients on delete cascade,
  candidate_id uuid references candidates on delete cascade, name text not null, kind text not null default 'autre',
  mime text not null, size int not null check (size <= 3500000), data bytea not null, uploaded_by uuid,
  visible_to_owner boolean not null default true, created_at timestamptz not null default now(),
  check ((client_id is null) <> (candidate_id is null)));

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(), request_id uuid references client_requests on delete set null,
  client_id uuid references clients on delete cascade, score int not null check (score between 1 and 5), comment text,
  display_name text, publish_consent boolean not null default false,
  status text not null default 'en_attente' check (status in ('en_attente','publie','refuse')),
  created_at timestamptz not null default now(),
  check (status <> 'publie' or publish_consent));

create table if not exists partner_requests (
  id uuid primary key default gen_random_uuid(), company text not null, kind text not null, city text, name text not null,
  phone text not null, email text, message text, status text not null default 'nouveau', consent_at timestamptz not null,
  created_at timestamptz not null default now());

create table if not exists data_requests (
  id uuid primary key default gen_random_uuid(), user_id uuid references users on delete cascade,
  kind text not null check (kind in ('acces','correction','suppression')), body text,
  status text not null default 'ouverte' check (status in ('ouverte','traitee')), created_at timestamptz not null default now());

create table if not exists notifications (
  id bigserial primary key, user_id uuid references users on delete cascade, perm text, body text not null, href text,
  created_at timestamptz not null default now());
create table if not exists notification_reads (
  user_id uuid not null references users on delete cascade, last_id bigint not null, primary key (user_id));

create table if not exists message_templates (
  id uuid primary key default gen_random_uuid(), title text not null, locale text not null default 'fr', body text not null);
insert into message_templates (title, locale, body)
select * from (values
 ('Premier contact','fr','Bonjour {nom}, ici Darfiamane. Nous avons bien reçu votre demande {ref}. Quel moment vous conviendrait pour en parler quelques minutes ?'),
 ('Proposition d''entretien','fr','Bonjour {nom}, nous vous proposons une rencontre dans le cadre de votre demande {ref}. Le créneau vous convient-il ?'),
 ('First contact','en','Hello {nom}, this is Darfiamane. We have received your request {ref}. When would be a good time for a short call?'),
 ('أول اتصال','ar','السلام عليكم {nom}، معكم دارفيامان. توصلنا بطلبكم {ref}. ما هو الوقت المناسب لمكالمة قصيرة؟')
) v(title, locale, body) where not exists (select 1 from message_templates);
-- Demandes d'avis Google : même message à tous les clients, sans contrepartie ni tri (règles de Google).
insert into message_templates (title, locale, body)
select * from (values
 ('Demande d''avis Google','fr','Bonjour {nom}, merci de votre confiance. Comment se passent les premières semaines ? Si vous avez une minute, votre avis sincère aide d''autres familles à choisir : [LIEN AVIS GOOGLE]. Et si quelque chose ne va pas, répondez-moi ici, je m''en occupe.'),
 ('طلب تقييم على جوجل','ar','السلام عليكم {nom}، شكرا على ثقتكم. كيف مرت الأسابيع الأولى؟ إذا توفرت لديكم دقيقة، فرأيكم الصادق يساعد أسرا أخرى على الاختيار: [LIEN AVIS GOOGLE]. وإن كان هناك ما لا يناسبكم، راسلوني هنا وسأهتم بالأمر.'),
 ('Google review request','en','Hello {nom}, thank you for trusting us. How have the first weeks gone? If you have a minute, your honest review helps other families choose: [LIEN AVIS GOOGLE]. If anything is not right, reply here and I will look into it.')
) v(title, locale, body) where not exists (select 1 from message_templates m where m.body like '%[LIEN AVIS GOOGLE]%');

create table if not exists articles (
  id uuid primary key default gen_random_uuid(), slug text not null, locale text not null default 'fr', category text not null,
  title text not null, excerpt text not null, body text not null, status text not null default 'brouillon' check (status in ('brouillon','publie')),
  legal_review boolean not null default false, reviewed_by text, published_at timestamptz, updated_at timestamptz not null default now(),
  unique (locale, slug), check (status <> 'publie' or not legal_review or reviewed_by is not null));

create table if not exists audit_log (
  id bigserial primary key, user_id uuid, action text not null, entity text, entity_id text, data jsonb,
  created_at timestamptz not null default now());
create index if not exists audit_entity on audit_log(entity, entity_id);
create or replace function audit_log_immutable() returns trigger language plpgsql as $$ begin raise exception 'Le journal d''audit est en ajout seul'; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'audit_log_ro') then
create trigger audit_log_ro before update or delete on audit_log for each row execute function audit_log_immutable();
end if; end $$;

create table if not exists wa_conversations (
  wa_id text primary key, locale text not null default 'fr', step text not null default 'start', data jsonb not null default '{}',
  human boolean not null default false, updated_at timestamptz not null default now());

create table if not exists rate_limits (key text primary key, n int not null, reset_at timestamptz not null);

-- L'application se connecte avec le propriétaire des tables. RLS activé sans politique :
-- l'API publique de Supabase (clés anon / authenticated) ne peut donc lire aucune table.
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'public' and not rowsecurity and tablename in
   ('app_meta','roles','cities','services','clients','candidates','candidate_skills','professional_references','users','sessions','access_links','ref_counters',
    'client_requests','request_events','matches','interviews','placements','evaluations','quotes','messages','notes','documents','testimonials',
    'partner_requests','data_requests','notifications','notification_reads','message_templates','articles','audit_log','wa_conversations','rate_limits')
  loop execute format('alter table public.%I enable row level security', t); end loop; end $$;
