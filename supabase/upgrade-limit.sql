-- 已建立過資料表的人，執行這段把資料大小上限調高（新版會多存單字庫資料）
alter table public.progress drop constraint if exists progress_data_check;
alter table public.progress add constraint progress_data_check check (octet_length(data::text) < 200000);
