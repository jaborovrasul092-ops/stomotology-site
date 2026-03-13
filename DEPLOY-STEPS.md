# Пайваст кардан ба база ва нашри оммавӣ (қадам ба қадам)

## 1. Сохтани база (Supabase)
1. Ба https://supabase.com дароед ва аккаунт кушоед.
2. `New project` интихоб кунед.
3. Баъди сохтани проект ба `SQL Editor` гузаред.
4. Ин SQL-ро иҷро кунед:

```sql
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  email text not null,
  source text default 'aurora-smile-landing',
  created_at timestamptz default now()
);

alter table public.leads enable row level security;

create policy "Allow anonymous insert leads"
on public.leads
for insert
to anon
with check (true);
```

5. Ба `Project Settings` -> `API` равед ва ду арзишро нусха гиред:
- `Project URL`
- `anon public key`

## 2. Танзими сайт барои база
1. Файли `config.js`-ро кушоед.
2. Арзишҳоро ҷойгир кунед:

```js
window.APP_CONFIG = {
  SUPABASE_URL: "https://YOUR_PROJECT.supabase.co",
  SUPABASE_ANON_KEY: "YOUR_ANON_PUBLIC_KEY"
};
```

3. Сайтро локалӣ санҷед (сервер):

```powershell
npx --yes serve . -l 5500
```

4. Ба `http://localhost:5500` дароед ва формаи email-ро тест кунед.

## 3. Нашри сайт барои дастрасии ҳама (Vercel)
1. Ба https://vercel.com дароед (бо GitHub қулай аст).
2. Репозитория созед ва файлҳои сайтро push кунед.
3. Дар Vercel: `Add New` -> `Project` -> репоро интихоб кунед.
4. Framework: `Other` (static site).
5. `Deploy`-ро пахш кунед.
6. Баъди deploy, линки оммавӣ мегиред (мисол: `https://your-site.vercel.app`).

## 4. Агар домени шахсӣ хоҳед
1. Дар Vercel -> `Project` -> `Settings` -> `Domains`.
2. Домени худро илова кунед.
3. DNS record-ҳои додашударо дар провайдери домен гузоред.

## 5. Натиҷа
- Сайт оммавӣ мешавад (ҳама дастрасӣ доранд).
- Email-ҳои форма ба ҷадвали `leads` дар Supabase сабт мешаванд.

## Файлҳое ки аллакай омода шуданд
- `index.html` (Supabase script + форма)
- `script.js` (insert ба table `leads`)
- `config.js` (танзими URL/KEY)
- `config.example.js` (намуна)
