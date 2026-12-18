<#
.SYNOPSIS
PowerShell runner for standalone skill repository uxd-onboarding-progressive-disclosure.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/uxd-onboarding-progressive-disclosure'
)

$ErrorActionPreference = 'Stop'
$SkillId = '288'
$SkillSlug = 'uxd-onboarding-progressive-disclosure'
$RepoUrl = 'https://github.com/vbc-official/uxd-onboarding-progressive-disclosure.git'

$RequiredInputs = @(
    @{ Field = 'Activation Goal'; Detail = 'The core action that defines user activation (e.g., first project created, first integration connected).' },
    @{ Field = 'Feature & Setting Complexity'; Detail = 'Full list of inputs/controls categorized by Basic (majority) vs. Advanced (power user).' },
    @{ Field = 'User Segments'; Detail = 'Skill levels or roles (novice self-serve vs. admin/developer) needing tailored entry paths.' },
    @{ Field = 'Persistence Rules'; Detail = 'Whether onboarding checklists can be dismissed, resumed, or hidden per workspace.' }
)
$Checklist = @(
    'First-value activation map showing deferred vs. immediate onboarding steps.',
    'Control classification table (Primary surface vs. Disclosed tier + smart defaults).',
    'Interactive onboarding checklist & sample-data specification with dismiss/resume states.',
    'Accessibility check confirming keyboard-accessible accordions (aria-expanded) and visible validation on collapsed sections.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Progressive Disclosure Patterns for Complex Workflows and Settings'
            Category = 'UI/UX & Design Systems'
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
