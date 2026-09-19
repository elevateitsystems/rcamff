-- Structured registration fields for all WriteXrayReports account types.
alter table public.profiles
  add column if not exists account_type text,
  add column if not exists field_of_study text,
  add column if not exists institution text,
  add column if not exists year_of_study text,
  add column if not exists educator_role text,
  add column if not exists profession text,
  add column if not exists workplace_organisation text,
  add column if not exists years_of_experience text;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id, email, full_name, account_type, field_of_study, institution,
    year_of_study, educator_role, profession, workplace_organisation,
    years_of_experience
  ) values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'account_type',
    new.raw_user_meta_data ->> 'field_of_study',
    new.raw_user_meta_data ->> 'institution',
    new.raw_user_meta_data ->> 'year_of_study',
    new.raw_user_meta_data ->> 'educator_role',
    new.raw_user_meta_data ->> 'profession',
    new.raw_user_meta_data ->> 'workplace_organisation',
    new.raw_user_meta_data ->> 'years_of_experience'
  );
  return new;
end;
$$;
