create table if not exists leads(id uuid primary key,kind text,service text,city text,details text,contact text,email text,created timestamptz default now());
