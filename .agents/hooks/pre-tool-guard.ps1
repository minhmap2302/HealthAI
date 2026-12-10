# HealthMate AI Vietnam — PreToolUse Local Guardrail Hook (Windows PowerShell 5.1)
# Security layer: Conditional Enforcement (paired with Antigravity Permissions + Sandbox + GitHub CI)
# Always exits 0 with strict camelCase JSON on stdout; never alters platform permissions.

$ErrorActionPreference = 'Stop'

function Emit-Decision {
    param(
        [Parameter(Mandatory = $true)]
        [ValidateSet('allow', 'deny', 'ask', 'force_ask')]
        [string]$Decision,
        [string]$Reason = ''
    )
    $obj = [ordered]@{ decision = $Decision }
    if ($Reason) { $obj.reason = $Reason }
    [Console]::Out.WriteLine(($obj | ConvertTo-Json -Compress))
    exit 0
}

function Test-HasUnsafeLink {
    param(
        [string]$FullPath,
        [string]$WorkspaceRoot
    )
    $current = $FullPath
    while ($current -and $current.Length -gt $WorkspaceRoot.Length) {
        if (Test-Path -LiteralPath $current) {
            $item = Get-Item -LiteralPath $current -Force -ErrorAction SilentlyContinue
            if ($null -ne $item) {
                $linkType = [string]$item.LinkType
                if ($linkType -eq 'SymbolicLink' -or $linkType -eq 'Junction' -or $linkType -eq 'HardLink') {
                    return $true
                }
            }
        }
        $parent = Split-Path -Path $current -Parent
        if (-not $parent -or $parent -eq $current) { break }
        $current = $parent
    }
    return $false
}

function Resolve-SafeWorkspacePath {
    param(
        [string]$RawPath,
        [string]$BaseDir,
        [string]$WorkspaceRoot
    )
    $result = [ordered]@{
        isValid   = $false
        reason    = ''
        fullPath  = ''
        relPath   = ''
        isOutside = $false
        isLink    = $false
    }

    if ([string]::IsNullOrWhiteSpace($RawPath)) {
        $result.reason = 'Empty path'
        return $result
    }
    if ($RawPath.IndexOf([char]0) -ge 0) {
        $result.reason = 'Null byte in path'
        return $result
    }
    if ($RawPath -match '^(\\\\|//)') {
        $result.reason = 'UNC or device path blocked'
        $result.isOutside = $true
        return $result
    }
    # Block Windows drive-relative paths (e.g., C:AGENTS.md)
    if ($RawPath -match '^[A-Za-z]:(?![\\/])') {
        $result.reason = 'Drive-relative path blocked'
        $result.isOutside = $true
        return $result
    }
    # Block Windows Alternate Data Streams (colon after drive letter)
    $withoutDrive = if ($RawPath -match '^[A-Za-z]:') { $RawPath.Substring(2) } else { $RawPath }
    if ($withoutDrive.Contains(':')) {
        $result.reason = 'Alternate data stream or invalid colon in path'
        $result.isOutside = $true
        return $result
    }

    # Check raw segments for trailing dots/spaces and Windows reserved device names
    $rawSegments = $withoutDrive -split '[\\/]'
    foreach ($seg in $rawSegments) {
        if ([string]::IsNullOrEmpty($seg) -or $seg -eq '.' -or $seg -eq '..') { continue }
        if ($seg -match '[\. ]$') {
            $result.reason = 'Trailing dot or space in Windows path segment blocked'
            return $result
        }
        if ($seg -match '(?i)^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\..*)?$') {
            $result.reason = 'Windows reserved device name blocked'
            return $result
        }
    }

    try {
        $combined = if ([System.IO.Path]::IsPathRooted($RawPath)) {
            $RawPath
        } else {
            [System.IO.Path]::Combine($BaseDir, $RawPath)
        }
        $full = [System.IO.Path]::GetFullPath($combined).TrimEnd('\', '/')
        $wsNorm = [System.IO.Path]::GetFullPath($WorkspaceRoot).TrimEnd('\', '/')
    } catch {
        $result.reason = 'Invalid Windows path syntax'
        return $result
    }

    $inWorkspace = $full.Equals($wsNorm, [System.StringComparison]::OrdinalIgnoreCase) -or
                   $full.StartsWith($wsNorm + '\', [System.StringComparison]::OrdinalIgnoreCase)
    if (-not $inWorkspace) {
        $result.reason = 'Path outside workspace boundary'
        $result.isOutside = $true
        $result.fullPath = $full
        return $result
    }

    if (Test-HasUnsafeLink -FullPath $full -WorkspaceRoot $wsNorm) {
        $result.reason = 'SymbolicLink, Junction, or HardLink blocked'
        $result.isLink = $true
        $result.fullPath = $full
        return $result
    }

    $rel = if ($full.Equals($wsNorm, [System.StringComparison]::OrdinalIgnoreCase)) {
        ''
    } else {
        $full.Substring($wsNorm.Length + 1).Replace('\', '/')
    }

    $result.isValid  = $true
    $result.fullPath = $full
    $result.relPath  = $rel
    return $result
}

function Test-IsSecretPath {
    param([string]$RelPath)
    if ([string]::IsNullOrWhiteSpace($RelPath)) { return $false }

    # Check sensitive directory segments FIRST (so secrets/.env.example is still blocked)
    $segments = $RelPath.Split('/')
    if ($segments.Count -gt 1) {
        for ($i = 0; $i -lt ($segments.Count - 1); $i++) {
            $dirSeg = $segments[$i]
            if ($dirSeg -match '(?i)^(\.ssh|\.aws|\.gnupg|secrets?|credentials?)$') {
                return $true
            }
        }
    }

    $fileName = [System.IO.Path]::GetFileName($RelPath)
    if ($fileName.Equals('.env.example', [System.StringComparison]::OrdinalIgnoreCase)) {
        return $false
    }
    if ($fileName -match '^\.env(\..+)?$') { return $true }
    if ($fileName -match '\.(pem|key|p12|pfx|jks|keystore)$') { return $true }
    if ($fileName -match '(?i)(^|[-_.])(credentials|secret|secrets|private[-_]?key)([-_.].*)?\.(json|ya?ml|xml|properties|txt|env|ini|conf)$') {
        return $true
    }
    return $false
}

function Test-IsGuardrailPath {
    param([string]$RelPath)
    if ([string]::IsNullOrWhiteSpace($RelPath)) { return $false }
    return $RelPath.Equals('.agents/hooks.json', [System.StringComparison]::OrdinalIgnoreCase) -or
           $RelPath.Equals('.agents/hooks', [System.StringComparison]::OrdinalIgnoreCase) -or
           $RelPath.StartsWith('.agents/hooks/', [System.StringComparison]::OrdinalIgnoreCase)
}

function Test-IsGitInternalPath {
    param([string]$RelPath)
    if ([string]::IsNullOrWhiteSpace($RelPath)) { return $false }
    return $RelPath.Equals('.git', [System.StringComparison]::OrdinalIgnoreCase) -or
           $RelPath.StartsWith('.git/', [System.StringComparison]::OrdinalIgnoreCase)
}

function Test-IsProtectedPath {
    param([string]$RelPath)
    if ([string]::IsNullOrWhiteSpace($RelPath)) { return $false }
    return $RelPath.Equals('AGENTS.md', [System.StringComparison]::OrdinalIgnoreCase) -or
           $RelPath.Equals('docs/00-discovery', [System.StringComparison]::OrdinalIgnoreCase) -or
           $RelPath.StartsWith('docs/00-discovery/', [System.StringComparison]::OrdinalIgnoreCase)
}

function Extract-PathsFromArgs {
    param($ArgsObj)
    $out = [ordered]@{
        paths      = New-Object System.Collections.Generic.List[string]
        incomplete = $false
    }
    if ($null -eq $ArgsObj) { return $out }

    $pathKeys = @(
        'Path', 'path', 'TargetFile', 'targetFile', 'AbsolutePath', 'absolutePath',
        'FilePath', 'filePath', 'Destination', 'destination', 'DirectoryPath', 'directoryPath',
        'SearchPath', 'searchPath', 'Source', 'source', 'Paths', 'paths', 'Files', 'files'
    )
    $maxDepth = 4
    $maxNodes = 100
    $script:VisitedNodes = 0

    function Walk-Node {
        param($Node, [int]$Depth, [bool]$InPathKey)
        if ($null -eq $Node) { return }
        $script:VisitedNodes++
        if ($script:VisitedNodes -gt $maxNodes -or $Depth -gt $maxDepth) {
            $out.incomplete = $true
            return
        }

        if ($Node -is [string]) {
            if ($InPathKey -and -not [string]::IsNullOrWhiteSpace($Node)) {
                $out.paths.Add($Node)
            }
            return
        }

        if ($Node -is [System.Collections.IDictionary]) {
            foreach ($k in $Node.Keys) {
                $isKey = ($pathKeys -contains [string]$k)
                Walk-Node -Node $Node[$k] -Depth ($Depth + 1) -InPathKey ($InPathKey -or $isKey)
            }
            return
        }

        if ($Node -is [PSCustomObject]) {
            foreach ($prop in $Node.PSObject.Properties) {
                $isKey = ($pathKeys -contains $prop.Name)
                Walk-Node -Node $prop.Value -Depth ($Depth + 1) -InPathKey ($InPathKey -or $isKey)
            }
            return
        }

        if ($Node -is [System.Collections.IEnumerable]) {
            foreach ($entry in $Node) {
                Walk-Node -Node $entry -Depth ($Depth + 1) -InPathKey $InPathKey
            }
            return
        }
    }

    Walk-Node -Node $ArgsObj -Depth 0 -InPathKey $false
    return $out
}

function Load-TaskScope {
    param([string]$WorkspaceRoot)
    # Fixed path adjacent to this script; no environment variable or CLI override in production
    $scopePath = Join-Path $PSScriptRoot 'task-scope.json'

    $state = [ordered]@{
        valid              = $false
        reason             = ''
        taskId             = 'NONE'
        allowProtectedEdit = $false
        allowedRelPaths    = New-Object System.Collections.Generic.List[string]
    }

    if (-not (Test-Path -LiteralPath $scopePath)) {
        $state.reason = 'task-scope.json missing (default-deny)'
        return $state
    }

    try {
        $raw = Get-Content -LiteralPath $scopePath -Raw -Encoding UTF8
        $cfg = $raw | ConvertFrom-Json
    } catch {
        $state.reason = 'task-scope.json invalid JSON (default-deny)'
        return $state
    }

    if ($null -eq $cfg -or -not ($cfg -is [PSCustomObject])) {
        $state.reason = 'task-scope.json root must be a JSON object (default-deny)'
        return $state
    }

    # Strict schema key check
    $allowedKeys = @('enabled', 'taskId', 'allowedWritePaths', 'allowProtectedEdit')
    foreach ($p in $cfg.PSObject.Properties) {
        if ($allowedKeys -notcontains $p.Name) {
            $state.reason = "Unknown key '$($p.Name)' in task-scope.json (default-deny)"
            return $state
        }
    }
    foreach ($req in $allowedKeys) {
        if ($null -eq $cfg.PSObject.Properties[$req]) {
            $state.reason = "Missing required key '$req' in task-scope.json (default-deny)"
            return $state
        }
    }

    # Strict type checks
    if (-not ($cfg.enabled -is [bool]) -or $cfg.enabled -ne $true) {
        $state.reason = 'task-scope.json enabled must be boolean true (default-deny)'
        return $state
    }
    if (-not ($cfg.allowProtectedEdit -is [bool])) {
        $state.reason = 'task-scope.json allowProtectedEdit must be boolean (default-deny)'
        return $state
    }
    if (-not ($cfg.taskId -is [string]) -or [string]::IsNullOrWhiteSpace($cfg.taskId) -or
        $cfg.taskId.Equals('NONE', [System.StringComparison]::OrdinalIgnoreCase)) {
        $state.reason = 'No active task approved (taskId=NONE or invalid, default-deny)'
        return $state
    }
    if (-not ($cfg.allowedWritePaths -is [System.Array]) -or $cfg.allowedWritePaths.Count -eq 0) {
        $state.reason = 'allowedWritePaths must be a non-empty array (default-deny)'
        return $state
    }

    foreach ($entry in $cfg.allowedWritePaths) {
        if (-not ($entry -is [string]) -or [string]::IsNullOrWhiteSpace($entry) -or
            $entry.Contains('*') -or $entry.Contains('?')) {
            $state.reason = 'Invalid, non-string, or wildcard path in allowedWritePaths'
            return $state
        }
        $resolved = Resolve-SafeWorkspacePath -RawPath $entry -BaseDir $WorkspaceRoot -WorkspaceRoot $WorkspaceRoot
        if (-not $resolved.isValid -or [string]::IsNullOrWhiteSpace($resolved.relPath)) {
            $state.reason = 'Invalid or repository-root path in allowedWritePaths'
            return $state
        }
        if (Test-IsSecretPath -RelPath $resolved.relPath) {
            $state.reason = 'Secret path disallowed in allowedWritePaths'
            return $state
        }
        if (Test-IsGuardrailPath -RelPath $resolved.relPath) {
            $state.reason = 'Guardrail path disallowed in allowedWritePaths'
            return $state
        }
        if (Test-IsGitInternalPath -RelPath $resolved.relPath) {
            $state.reason = 'Git internal path disallowed in allowedWritePaths'
            return $state
        }
        if ((Test-IsProtectedPath -RelPath $resolved.relPath) -and (-not $cfg.allowProtectedEdit)) {
            $state.reason = 'Protected path disallowed when allowProtectedEdit is false'
            return $state
        }
        $state.allowedRelPaths.Add($resolved.relPath)
    }

    $state.valid = $true
    $state.taskId = $cfg.taskId
    $state.allowProtectedEdit = $cfg.allowProtectedEdit
    return $state
}

function Test-SafeReadOnlyGitCommand {
    param([string]$TrimmedCmd)
    # Strict allowlist of verified read-only git subcommands and safe flags only.
    # Rejects --output, --ext-diff, --no-index, --textconv, -c, --exec-path, --git-dir, --work-tree, or unknown flags.
    $tokens = @($TrimmedCmd -split '\s+')
    if ($tokens.Count -lt 2 -or -not $tokens[0].Equals('git', [System.StringComparison]::OrdinalIgnoreCase)) {
        return $false
    }

    $idx = 1
    if ($tokens[$idx] -eq '--no-pager') {
        $idx++
        if ($idx -ge $tokens.Count) { return $false }
    }

    $sub = $tokens[$idx].ToLowerInvariant()
    $rest = if (($idx + 1) -lt $tokens.Count) { @($tokens[($idx + 1)..($tokens.Count - 1)]) } else { @() }

    switch ($sub) {
        'status' {
            foreach ($t in $rest) {
                if ($t -notmatch '^(--short|-s|--branch|-b|--porcelain|--untracked-files(=all|=no|=normal)?)$') {
                    return $false
                }
            }
            return $true
        }
        'log' {
            for ($i = 0; $i -lt $rest.Count; $i++) {
                $t = $rest[$i]
                if ($t -match '^(--oneline|--stat|-[1-9][0-9]?)$') { continue }
                if ($t -eq '-n' -and ($i + 1) -lt $rest.Count -and $rest[$i + 1] -match '^[1-9][0-9]?$') {
                    $i++
                    continue
                }
                return $false
            }
            return $true
        }
        'diff' {
            $afterDashDash = $false
            foreach ($t in $rest) {
                if ($afterDashDash) {
                    if ($t -match '^-' -or $t.Contains('..') -or $t.StartsWith('/') -or $t.StartsWith('\') -or $t -match '^[A-Za-z]:') {
                        return $false
                    }
                    continue
                }
                if ($t -eq '--') {
                    $afterDashDash = $true
                    continue
                }
                if ($t -notmatch '^(--stat|--check|--name-only|--name-status|--cached|--staged|--no-ext-diff)$') {
                    return $false
                }
            }
            return $true
        }
        'rev-parse' {
            if ($rest.Count -eq 0) { return $false }
            foreach ($t in $rest) {
                if ($t -notmatch '^(--short|HEAD|--abbrev-ref|--is-inside-work-tree|--show-toplevel)$') {
                    return $false
                }
            }
            return $true
        }
        default { return $false }
    }
}

function Evaluate-Command {
    param([string]$Cmd)
    if ([string]::IsNullOrWhiteSpace($Cmd)) {
        Emit-Decision -Decision 'force_ask' -Reason 'Empty command requires manual approval'
    }
    $trimmed = $Cmd.Trim()

    # 1. Immediate DENY: destructive Git or bulk delete
    if ($trimmed -match '(?i)\bgit\s+push\b.*(--force\b|--force-with-lease\b|\s-f\b)') {
        Emit-Decision -Decision 'deny' -Reason 'Destructive git push --force is blocked'
    }
    if ($trimmed -match '(?i)\bgit\s+reset\b.*--hard\b') {
        Emit-Decision -Decision 'deny' -Reason 'Destructive git reset --hard is blocked'
    }
    if ($trimmed -match '(?i)\bgit\s+clean\b.*-[a-z]*f') {
        Emit-Decision -Decision 'deny' -Reason 'Destructive git clean -f is blocked'
    }
    if ($trimmed -match '(?i)(^|[\s;|&])(rm\s+-[a-z]*(rf|fr)|del\s+/s|rmdir\s+/s|rd\s+/s)\b') {
        Emit-Decision -Decision 'deny' -Reason 'Bulk destructive deletion command is blocked'
    }
    if ($trimmed -match '(?i)\bRemove-Item\b.*((-Recurse\b.*-Force\b)|(-Force\b.*-Recurse\b))') {
        Emit-Decision -Decision 'deny' -Reason 'Recursive forced Remove-Item is blocked'
    }

    # 2. Immediate DENY: secret file or sensitive directory references in terminal (allow standalone .env.example)
    $cmdNoExample = $trimmed -replace '(?i)(?<![a-z0-9_.-])\.env\.example\b', ''
    if ($trimmed -match '(?i)(^|[\s"''\\/])(\.ssh|\.aws|\.gnupg|secrets)[\\/]' -or
        $cmdNoExample -match '(?i)(^|[\s"''\\/])(\.env(\.[a-z0-9_-]+)?|[^\s"''\\/]+\.(pem|key|p12|pfx))(\b|["''\s]|$)') {
        Emit-Decision -Decision 'deny' -Reason 'Terminal access to secret or private key path is blocked'
    }

    # 3. Immediate DENY: terminal write/modify targeting protected files or guardrails (including git diff --output)
    $touchesProtected = ($trimmed -match '(?i)(AGENTS\.md|docs[\\/]00-discovery|\.agents[\\/]hooks|\.git[\\/])')
    $hasWriteVerb = ($trimmed -match '(?i)(>|>>|--output(=|\s)|\bSet-Content\b|\bAdd-Content\b|\bOut-File\b|\bClear-Content\b|\bRemove-Item\b|\bMove-Item\b|\bCopy-Item\b|\bRename-Item\b|\bNew-Item\b|\bdel\b|\brm\b|\bmv\b|\btee\b)')
    if ($touchesProtected -and $hasWriteVerb) {
        Emit-Decision -Decision 'deny' -Reason 'Terminal modification of protected or guardrail files is blocked'
    }

    # 4. Compound commands, pipelines, redirects, subshells, indirect execution -> force_ask
    if ($trimmed -match '[;|&><`]|(\$\()|[\r\n]') {
        Emit-Decision -Decision 'force_ask' -Reason 'Compound, piped, or redirected command requires manual approval'
    }
    if ($trimmed -match '(?i)\b(Invoke-Expression|iex|Start-Process|cmd(\.exe)?|powershell(\.exe)?|pwsh(\.exe)?)\b|(?i)-enc(odedcommand)?\b') {
        Emit-Decision -Decision 'force_ask' -Reason 'Indirect shell or script execution requires manual approval'
    }

    # 5. Dependency installation -> force_ask
    if ($trimmed -match '(?i)\b(npm|pnpm|yarn)\s+(install|i|add|update|upgrade|ci|dlx)\b' -or
        $trimmed -match '(?i)\b(npx|pnpx)\b' -or
        $trimmed -match '(?i)\b(pip3?|uv\s+pip|uv\s+tool|uv)\s+(install|add)\b' -or
        $trimmed -match '(?i)\b(winget|choco)\s+install\b') {
        Emit-Decision -Decision 'force_ask' -Reason 'Dependency or tool installation requires manual approval'
    }

    # 6. Git state-changing operations -> force_ask
    if ($trimmed -match '(?i)\bgit\s+(commit|push|branch|switch|checkout|merge|rebase|worktree|restore|reset|clean|tag|stash|add|rm|mv|cherry-pick|revert|config)\b') {
        Emit-Decision -Decision 'force_ask' -Reason 'Git state-changing command requires manual approval'
    }

    # 7. Strict allowlist of verified safe single read-only commands -> allow
    if (Test-SafeReadOnlyGitCommand -TrimmedCmd $trimmed) {
        Emit-Decision -Decision 'allow' -Reason 'Verified read-only git command'
    }
    if ($trimmed -match '(?i)^Get-ExecutionPolicy(\s+-List)?$') {
        Emit-Decision -Decision 'allow' -Reason 'Verified read-only command'
    }

    # 8. Default for all other commands (including Get-FileHash and unknown git flags) -> force_ask
    Emit-Decision -Decision 'force_ask' -Reason 'Unrecognized or unverified terminal command requires manual approval'
}

try {
    $rawInput = [Console]::In.ReadToEnd()
    if ([string]::IsNullOrWhiteSpace($rawInput)) {
        Emit-Decision -Decision 'force_ask' -Reason 'Empty hook payload - manual approval required'
    }

    $payload = $rawInput | ConvertFrom-Json
    if ($null -eq $payload -or -not ($payload -is [PSCustomObject]) -or
        $null -eq $payload.toolCall -or -not ($payload.toolCall -is [PSCustomObject])) {
        Emit-Decision -Decision 'force_ask' -Reason 'Malformed hook payload schema - manual approval required'
    }

    $toolName = [string]$payload.toolCall.name
    if ([string]::IsNullOrWhiteSpace($toolName)) {
        Emit-Decision -Decision 'force_ask' -Reason 'Missing toolCall.name - manual approval required'
    }
    $argsObj = $payload.toolCall.args

    $cwd = if (-not [string]::IsNullOrWhiteSpace([string]$payload.cwd)) {
        [string]$payload.cwd
    } else {
        (Get-Location).Path
    }

    $workspaceRoot = if ($payload.workspacePaths -and @($payload.workspacePaths).Count -gt 0) {
        [string]@($payload.workspacePaths)[0]
    } else {
        $cwd
    }

    $readTools = @('read_file', 'view_file', 'view_file_outline', 'view_code_item', 'list_dir', 'find_by_name', 'grep_search')
    $writeTools = @('write_file', 'edit_file', 'write_to_file', 'replace_file_content', 'multi_replace_file_content', 'delete_file')

    if ($toolName -eq 'run_command') {
        $cmdLine = ''
        if ($null -ne $argsObj) {
            if ($argsObj.PSObject.Properties['CommandLine']) { $cmdLine = [string]$argsObj.CommandLine }
            elseif ($argsObj.PSObject.Properties['command']) { $cmdLine = [string]$argsObj.command }
        }
        Evaluate-Command -Cmd $cmdLine
    }

    if ($readTools -contains $toolName) {
        $extracted = Extract-PathsFromArgs -ArgsObj $argsObj
        if ($extracted.incomplete -or $extracted.paths.Count -eq 0) {
            Emit-Decision -Decision 'force_ask' -Reason 'Read tool call missing verifiable path or exceeded nesting limit'
        }
        foreach ($p in $extracted.paths) {
            $res = Resolve-SafeWorkspacePath -RawPath $p -BaseDir $cwd -WorkspaceRoot $workspaceRoot
            if (-not $res.isValid) {
                Emit-Decision -Decision 'deny' -Reason "Blocked read: $($res.reason)"
            }
            if (Test-IsSecretPath -RelPath $res.relPath) {
                Emit-Decision -Decision 'deny' -Reason 'Reading secret or credential path is blocked'
            }
        }
        Emit-Decision -Decision 'allow' -Reason 'Read operation within workspace and non-secret'
    }

    if ($writeTools -contains $toolName) {
        $extracted = Extract-PathsFromArgs -ArgsObj $argsObj
        if ($extracted.incomplete -or $extracted.paths.Count -eq 0) {
            Emit-Decision -Decision 'force_ask' -Reason 'Write tool call missing verifiable path or exceeded nesting limit'
        }

        $scope = Load-TaskScope -WorkspaceRoot $workspaceRoot

        foreach ($p in $extracted.paths) {
            $res = Resolve-SafeWorkspacePath -RawPath $p -BaseDir $cwd -WorkspaceRoot $workspaceRoot
            if (-not $res.isValid) {
                Emit-Decision -Decision 'deny' -Reason "Blocked write: $($res.reason)"
            }
            if (Test-IsSecretPath -RelPath $res.relPath) {
                Emit-Decision -Decision 'deny' -Reason 'Writing secret or credential path is blocked'
            }
            if (Test-IsGuardrailPath -RelPath $res.relPath) {
                Emit-Decision -Decision 'deny' -Reason 'Modifying guardrail files is blocked'
            }
            if (Test-IsGitInternalPath -RelPath $res.relPath) {
                Emit-Decision -Decision 'deny' -Reason 'Direct write to .git directory is blocked'
            }
            if (Test-IsProtectedPath -RelPath $res.relPath) {
                if (-not ($scope.valid -and $scope.allowProtectedEdit)) {
                    Emit-Decision -Decision 'deny' -Reason "Protected file modification blocked: $($res.relPath)"
                }
            }
            if (-not $scope.valid) {
                Emit-Decision -Decision 'deny' -Reason "Task scope blocked write: $($scope.reason)"
            }
            $matched = $false
            foreach ($allowed in $scope.allowedRelPaths) {
                if ($res.relPath.Equals($allowed, [System.StringComparison]::OrdinalIgnoreCase)) {
                    $matched = $true
                    break
                }
            }
            if (-not $matched) {
                Emit-Decision -Decision 'deny' -Reason "File outside approved task scope ($($scope.taskId)): $($res.relPath)"
            }
        }
        Emit-Decision -Decision 'allow' -Reason "Write permitted within approved task scope ($($scope.taskId))"
    }

    # Unrecognized tool -> force_ask
    Emit-Decision -Decision 'force_ask' -Reason "Unrecognized tool '$toolName' requires manual approval"
} catch {
    Emit-Decision -Decision 'force_ask' -Reason 'Guardrail hook internal error - manual approval required'
}
