# Gera a definição em memória. Não registra nem habilita uma tarefa.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
$node = (Get-Command node.exe -CommandType Application | Select-Object -First 1).Source
$acao = New-ScheduledTaskAction -Execute $node -WorkingDirectory (Join-Path $raiz 'packages\db') `
  -Argument '--import tsx src/backup/cli.ts copiar'
$horario = New-ScheduledTaskTrigger -Daily -At '04:30'
$config = New-ScheduledTaskSettingsSet -Disable -StartWhenAvailable -MultipleInstances IgnoreNew `
  -ExecutionTimeLimit (New-TimeSpan -Hours 1) -RestartCount 2 -RestartInterval (New-TimeSpan -Minutes 15)
$usuario = New-ScheduledTaskPrincipal -UserId ([System.Security.Principal.WindowsIdentity]::GetCurrent().Name) `
  -LogonType Interactive -RunLevel Limited
New-ScheduledTask -Action $acao -Trigger $horario -Settings $config -Principal $usuario `
  -Description 'Ratione - backup local cifrado. Verificar resultado, retencao e restauracao.'
