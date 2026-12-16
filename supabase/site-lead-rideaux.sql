-- Ouaddi CRM (Supabase) : reçoit les demandes de devis du formulaire de la page rideaux.
-- À exécuter une fois dans Supabase > SQL Editor (projet du CRM Ouaddi).
--
-- Le site n'a qu'une clé publique : il ne peut ni lire ni modifier la table leads.
-- Cette fonction est la seule chose qu'il peut appeler. Elle vérifie le nom et le téléphone,
-- puis crée un lead « nouveau », service rideaux, source « autre » avec le détail « Site web · page rideaux ».

create or replace function public.submit_site_lead(
  p_full_name text,
  p_phone     text,
  p_city      text,
  p_project   text default null,
  p_page      text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name  text := left(trim(coalesce(p_full_name, '')), 120);
  v_phone text := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
  v_city  text := left(trim(coalesce(p_city, '')), 60);
begin
  if length(v_name) < 2 then
    raise exception 'Nom invalide';
  end if;
  if v_phone !~ '^[0-9]{8,15}$' then
    raise exception 'Téléphone invalide';
  end if;

  insert into public.leads (full_name, phone, city, source, source_detail, service, stage, notes)
  values (
    v_name,
    v_phone,
    case lower(v_city)
      when 'casablanca' then 'casablanca'::city_t
      when 'rabat' then 'rabat'::city_t
      else 'autre'::city_t
    end,
    'autre'::lead_source_t,
    'Site web · page rideaux',
    'rideaux'::service_t,
    'nouveau'::lead_stage_t,
    left(concat_ws(' · ',
      'Projet : ' || nullif(left(trim(coalesce(p_project, '')), 60), ''),
      'Ville : '  || nullif(v_city, ''),
      'Page : '   || nullif(left(trim(coalesce(p_page, '')), 200), '')
    ), 500)
  );
end;
$$;

revoke all on function public.submit_site_lead(text, text, text, text, text) from public;
grant execute on function public.submit_site_lead(text, text, text, text, text) to anon, authenticated;
