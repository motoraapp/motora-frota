-- Primeiro dia de atraso às 04h de Brasília (07h UTC). Mantém o comando e as proteções existentes.
do $$
declare tarefa bigint;
begin
  select jobid into strict tarefa from cron.job
   where jobname = 'motora-atraso-madrugada' and active
     and command like '%atraso_qr_madrugada%' and schedule in ('0 9 * * *','0 7 * * *');
  perform cron.alter_job(tarefa, schedule := '0 7 * * *');
end $$;
