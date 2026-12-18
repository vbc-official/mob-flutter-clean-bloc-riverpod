<#
.SYNOPSIS
PowerShell runner for standalone skill repository mob-flutter-clean-bloc-riverpod.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mob-flutter-clean-bloc-riverpod'
)

$ErrorActionPreference = 'Stop'
$SkillId = '077'
$SkillSlug = 'mob-flutter-clean-bloc-riverpod'
$RepoUrl = 'https://github.com/vbc-official/mob-flutter-clean-bloc-riverpod.git'

$RequiredInputs = @(
    @{ Field = 'State Management Choice'; Detail = 'Riverpod 2.x (code-gen) or flutter_bloc with Equatable/Freezed.' },
    @{ Field = 'Domain Entities & APIs'; Detail = 'Core business models, REST/GraphQL endpoints, and local storage needs.' },
    @{ Field = 'Routing Strategy'; Detail = 'GoRouter or AutoRoute declarative configuration with auth redirects.' },
    @{ Field = 'Testing Targets'; Detail = 'Required unit, bloc/provider, and golden widget test coverage thresholds.' }
)
$Checklist = @(
    'Clean Architecture folder structure with domain/data/presentation separation.',
    'Sealed state models and repository abstractions with DTO mappers.',
    'Declarative GoRouter setup with typed route parameters and auth redirect.',
    'Passing flutter analyze and unit/widget test suite.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Flutter Clean Architecture with Riverpod or BLoC State Management'
            Category = 'Mobile, Desktop & Extensions'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
