-- Puente Salud — initial schema
-- Public, read-only content platform. No user accounts, no personal data.
-- Writes happen only through trusted tooling (Supabase dashboard / CLI with
-- the service role), never from the browser.

create extension if not exists "pgcrypto";
create extension if not exists "unaccent";

-- Immutable wrapper so unaccent() can be used in generated columns / indexes.
create or replace function public.immutable_unaccent(text)
returns text language sql immutable parallel safe strict
as $$ select public.unaccent('public.unaccent'::regdictionary, $1) $$;

create type public.content_status as enum ('draft', 'in_review', 'published', 'archived');
create type public.review_status as enum ('sample-pending-review', 'medically-reviewed', 'fully-reviewed');
create type public.verification_status as enum ('verified', 'submitted');

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------------------------------------------------------------------------
-- Articles (Health Library)
-- content_en / content_es hold the structured sections:
--   { plainLanguage: string[], clinicalDefinition: string, whyItMatters: string[],
--     misconceptions: {myth, fact}[], keyPoints: string[] }
-- ---------------------------------------------------------------------------
create table public.articles (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category         text not null check (category in (
                     'cardiovascular','diabetes-metabolic','nutrition','mental-health',
                     'infectious-diseases','reproductive-health','preventive-medicine',
                     'neurological-health','general-medicine')),
  title_en         text not null,
  title_es         text not null,
  summary_en       text not null,
  summary_es       text not null,
  content_en       jsonb not null,
  content_es       jsonb not null,
  visual_aid       text not null default 'key-points',
  languages        text[] not null default array['en','es'],
  featured         boolean not null default false,
  reading_minutes  smallint not null check (reading_minutes between 1 and 60),
  related_terms    text[] not null default '{}',
  "references"     jsonb not null default '[]'::jsonb check (jsonb_typeof("references") = 'array'),
  publication_date date not null,
  last_reviewed    date not null,
  review_status    public.review_status not null default 'sample-pending-review',
  status           public.content_status not null default 'draft',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  search           tsvector generated always as (
                     setweight(to_tsvector('simple', public.immutable_unaccent(coalesce(title_en,'') || ' ' || coalesce(title_es,''))), 'A') ||
                     setweight(to_tsvector('simple', public.immutable_unaccent(coalesce(summary_en,'') || ' ' || coalesce(summary_es,''))), 'B')
                   ) stored,
  constraint articles_review_after_publication check (last_reviewed >= publication_date)
);
create index articles_status_pub_idx on public.articles (status, publication_date desc);
create index articles_category_idx on public.articles (category) where status = 'published';
create index articles_featured_idx on public.articles (featured) where status = 'published' and featured;
create index articles_search_idx on public.articles using gin (search);
create index articles_related_terms_idx on public.articles using gin (related_terms);
create trigger articles_updated_at before update on public.articles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Medical terms (Medical Dictionary)
-- ---------------------------------------------------------------------------
create table public.medical_terms (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  term_en             text not null,
  term_es             text not null,
  pronunciation_en    text,
  pronunciation_es    text,
  definition_en       text not null,
  definition_es       text not null,
  clinical_context_en text not null,
  clinical_context_es text not null,
  regional_notes_en   text,
  regional_notes_es   text,
  category            text not null,
  related_terms       text[] not null default '{}',
  "references"        jsonb not null default '[]'::jsonb check (jsonb_typeof("references") = 'array'),
  status              public.content_status not null default 'draft',
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  search              tsvector generated always as (
                        setweight(to_tsvector('simple', public.immutable_unaccent(term_en || ' ' || term_es)), 'A') ||
                        setweight(to_tsvector('simple', public.immutable_unaccent(definition_en || ' ' || definition_es)), 'B')
                      ) stored
);
create index medical_terms_term_en_idx on public.medical_terms (lower(term_en));
create index medical_terms_term_es_idx on public.medical_terms (lower(public.immutable_unaccent(term_es)));
create index medical_terms_category_idx on public.medical_terms (category) where status = 'published';
create index medical_terms_search_idx on public.medical_terms using gin (search);
create trigger medical_terms_updated_at before update on public.medical_terms
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Healthcare navigation guides
-- content_* = { steps: {title, body}[], tips: string[] }
-- ---------------------------------------------------------------------------
create table public.navigation_guides (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  icon             text not null default 'map-pin',
  title_en         text not null,
  title_es         text not null,
  summary_en       text not null,
  summary_es       text not null,
  content_en       jsonb not null,
  content_es       jsonb not null,
  related_terms    text[] not null default '{}',
  "references"     jsonb not null default '[]'::jsonb,
  publication_date date not null,
  last_reviewed    date not null,
  review_status    public.review_status not null default 'sample-pending-review',
  status           public.content_status not null default 'draft',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index navigation_guides_status_idx on public.navigation_guides (status);
create trigger navigation_guides_updated_at before update on public.navigation_guides
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Research summaries
-- content_* = { plainSummary, findings[], implications[], causalityNote }
-- ---------------------------------------------------------------------------
create table public.research (
  id                   uuid primary key default gen_random_uuid(),
  slug                 text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  topic                text not null check (topic in (
                         'food-insecurity','chronic-disease','healthcare-access',
                         'language-barriers','socioeconomic','social-determinants')),
  title_en             text not null,
  title_es             text not null,
  research_question_en text not null,
  research_question_es text not null,
  methodology_en       text not null,
  methodology_es       text not null,
  limitations_en       text[] not null,
  limitations_es       text[] not null,
  content_en           jsonb not null,
  content_es           jsonb not null,
  dataset              text,
  "references"         jsonb not null check (jsonb_array_length("references") >= 1),
  publication_date     date not null,
  last_reviewed        date not null,
  review_status        public.review_status not null default 'sample-pending-review',
  status               public.content_status not null default 'draft',
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);
create index research_topic_idx on public.research (topic) where status = 'published';
create trigger research_updated_at before update on public.research
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Student resources
-- ---------------------------------------------------------------------------
create table public.resources (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique,
  title_en            text not null,
  title_es            text not null,
  organization        text not null,
  description_en      text not null,
  description_es      text not null,
  category            text not null check (category in (
                        'premed','public-health','volunteer','research','scholarships',
                        'internships','college-applications','essays','careers')),
  language            text[] not null default array['en'],
  external_url        text not null check (external_url ~ '^https://'),
  verification_status public.verification_status not null default 'submitted',
  verified_at         timestamptz,
  status              public.content_status not null default 'draft',
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index resources_category_idx on public.resources (category) where status = 'published';
create index resources_verification_idx on public.resources (verification_status);
create trigger resources_updated_at before update on public.resources
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security: the public (anon + authenticated roles) may only READ
-- PUBLISHED rows. There are no insert/update/delete policies, so those are
-- denied for every role except the service role, which bypasses RLS and must
-- only be used server-side by trusted tooling.
-- ---------------------------------------------------------------------------
alter table public.articles          enable row level security;
alter table public.medical_terms     enable row level security;
alter table public.navigation_guides enable row level security;
alter table public.research          enable row level security;
alter table public.resources         enable row level security;

create policy "Public can read published articles" on public.articles
  for select to anon, authenticated using (status = 'published');
create policy "Public can read published terms" on public.medical_terms
  for select to anon, authenticated using (status = 'published');
create policy "Public can read published guides" on public.navigation_guides
  for select to anon, authenticated using (status = 'published');
create policy "Public can read published research" on public.research
  for select to anon, authenticated using (status = 'published');
create policy "Public can read published resources" on public.resources
  for select to anon, authenticated using (status = 'published');

-- Defense in depth: remove default write grants from public roles.
revoke insert, update, delete, truncate on
  public.articles, public.medical_terms, public.navigation_guides, public.research, public.resources
  from anon, authenticated;
