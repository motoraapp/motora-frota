-- Primeiro dia de atraso às 06h de Brasília (09h UTC). Mantém o comando e as proteções existentes.
do $$
declare tarefa bigint;
begin
  select jobid into strict tarefa from cron.job
   where jobname = 'motora-atraso-madrugada' and active
     and command like '%atraso_qr_madrugada%' and schedule in ('10 3 * * *','0 9 * * *');
  perform cron.alter_job(tarefa, schedule := '0 9 * * *');
end $$;
