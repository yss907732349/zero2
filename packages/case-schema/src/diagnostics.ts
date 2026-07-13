import type { Diagnostic } from "@ai-detective/domain";

export type DiagnosticCode =
  | "DECLARED_FILE_MISSING"
  | "DUPLICATE_ID"
  | "HIDDEN_LEGAL_DEPENDENCY"
  | "HIDDEN_TRIGGER_LEAK"
  | "MALFORMED_CONDITION"
  | "MALFORMED_JSON"
  | "MISSING_REFERENCE"
  | "NO_REACHABLE_EVIDENCE_SET"
  | "PUBLIC_TRUTH_LEAK"
  | "RUNTIME_STATE_IN_CASE_CONTENT"
  | "SCHEMA_INVALID"
  | "STALE_CONTENT_HASH"
  | "UNAUTHORIZED_KNOWLEDGE"
  | "UNDECLARED_FILE"
  | "UNREACHABLE_LEGAL_FACT"
  | "UNSUPPORTED_SCHEMA_VERSION"
  | "WRONG_NAMESPACE";

export function blocker(
  code: DiagnosticCode,
  path: string,
  message: string,
  objectId?: string
): Diagnostic {
  const base = {
    code,
    severity: "blocker" as const,
    path,
    message
  };
  return objectId ? { ...base, objectId } : base;
}

export function sortDiagnostics(diagnostics: readonly Diagnostic[]): Diagnostic[] {
  return [...diagnostics].sort((a, b) => {
    const code = a.code.localeCompare(b.code);
    if (code !== 0) {
      return code;
    }
    const path = a.path.localeCompare(b.path);
    if (path !== 0) {
      return path;
    }
    return (a.objectId ?? "").localeCompare(b.objectId ?? "");
  });
}
