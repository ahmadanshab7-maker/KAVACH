import { FormEvent, useState } from "react";
import apiClient from "../api/client";
import PageHeader from "../components/ui/PageHeader";

type EvidenceFormData = {
  username: string;
  event_type: string;
  resource: string;
  records_accessed: string;
  ip_address: string;
  session_duration: string;
};

type EvidencePayload = {
  username: string;
  event_type: string;
  resource: string;
  records_accessed: number;
  ip_address: string;
  session_duration: number;
};

type EvidenceResponse = {
  username: string;
  evidence_id: string;
  algorithm: string;
  event_hash: string;
  timestamp: string;
};

type ValidationErrors = Partial<Record<keyof EvidenceFormData, string>>;

const initialFormData: EvidenceFormData = {
  username: "",
  event_type: "",
  resource: "",
  records_accessed: "",
  ip_address: "",
  session_duration: "",
};

const eventTypes = ["LOGIN", "QUERY", "DATA_EXPORT", "UPDATE", "LOGOUT"];
const resources = [
  "Customer_PII_Master",
  "Accounts",
  "Loans",
  "Audit_Logs",
  "Employee_DB",
  "Transactions",
];

export default function EvidencePage() {
  const [formData, setFormData] = useState<EvidenceFormData>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [copyMessage, setCopyMessage] = useState<string | null>(null);
  const [evidence, setEvidence] = useState<EvidenceResponse | null>(null);

  function updateField(field: keyof EvidenceFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setErrorMessage(null);
    setSuccessMessage(null);
    setCopyMessage(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateEvidenceForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setIsGenerating(true);
      setErrorMessage(null);
      setSuccessMessage(null);
      setCopyMessage(null);
      setEvidence(null);
      const response = await apiClient.post<EvidenceResponse>(
        "/evidence",
        toEvidencePayload(formData),
      );
      setEvidence(response.data);
      setSuccessMessage("Evidence generated successfully.");
    } catch {
      setErrorMessage("Unable to generate evidence. Check that the backend is running.");
    } finally {
      setIsGenerating(false);
    }
  }

  async function copyHash() {
    if (!evidence) {
      return;
    }

    try {
      await navigator.clipboard.writeText(evidence.event_hash);
      setCopyMessage("Hash copied to clipboard.");
    } catch {
      setCopyMessage("Unable to copy hash.");
    }
  }

  return (
    <>
      <PageHeader
        title="Evidence"
        description="Generate cryptographic evidence records for submitted telemetry payloads."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_460px]">
        <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
          <div className="mb-6 flex flex-col gap-3 border-b border-kavach-border pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-kavach-cyan">
                Evidence Intake
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Generate Evidence
              </h3>
            </div>
            <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-kavach-green">
              POST /evidence
            </div>
          </div>

          {successMessage ? (
            <div className="mb-5 rounded-md border border-kavach-green/40 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-100">
              {successMessage}
            </div>
          ) : null}

          {errorMessage ? (
            <div className="mb-5 rounded-md border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-100">
              {errorMessage}
            </div>
          ) : null}

          {Object.keys(errors).length > 0 ? (
            <div className="mb-5 rounded-md border border-kavach-amber/40 bg-yellow-950/20 px-4 py-3 text-sm text-yellow-100">
              Complete the required fields before generating evidence.
            </div>
          ) : null}

          <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 lg:grid-cols-2">
              <TextField
                label="Username"
                value={formData.username}
                error={errors.username}
                placeholder="Rajesh"
                onChange={(value) => updateField("username", value)}
              />
              <SelectField
                label="Event Type"
                value={formData.event_type}
                error={errors.event_type}
                options={eventTypes}
                onChange={(value) => updateField("event_type", value)}
              />
              <SelectField
                label="Resource"
                value={formData.resource}
                error={errors.resource}
                options={resources}
                onChange={(value) => updateField("resource", value)}
              />
              <TextField
                label="IP Address"
                value={formData.ip_address}
                error={errors.ip_address}
                placeholder="10.10.12.21"
                onChange={(value) => updateField("ip_address", value)}
              />
              <TextField
                label="Records Accessed"
                value={formData.records_accessed}
                error={errors.records_accessed}
                inputMode="numeric"
                placeholder="120"
                onChange={(value) => updateField("records_accessed", value)}
              />
              <TextField
                label="Session Duration"
                value={formData.session_duration}
                error={errors.session_duration}
                inputMode="numeric"
                placeholder="1800"
                suffix="seconds"
                onChange={(value) => updateField("session_duration", value)}
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-kavach-border pt-5 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                className="rounded-md border border-kavach-border bg-kavach-panel2 px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => {
                  setFormData(initialFormData);
                  setErrors({});
                  setErrorMessage(null);
                  setSuccessMessage(null);
                  setCopyMessage(null);
                  setEvidence(null);
                }}
                disabled={isGenerating}
              >
                Clear
              </button>
              <button
                type="submit"
                className="rounded-md border border-kavach-green/40 bg-kavach-green px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isGenerating}
              >
                {isGenerating ? "Generating..." : "Generate Evidence"}
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
          <div className="border-b border-kavach-border pb-5">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-kavach-cyan">
              Evidence Record
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">SHA-256 Output</h3>
          </div>

          {isGenerating ? (
            <div className="space-y-4 pt-6">
              <div className="h-20 animate-pulse rounded-md bg-kavach-panel2" />
              <div className="h-32 animate-pulse rounded-md bg-kavach-panel2" />
              <div className="h-16 animate-pulse rounded-md bg-kavach-panel2" />
            </div>
          ) : evidence ? (
            <div className="space-y-5 pt-6">
              <ResultRow label="Evidence ID" value={evidence.evidence_id} />
              <ResultRow label="SHA-256 Algorithm" value={evidence.algorithm} />
              <ResultRow label="Timestamp" value={evidence.timestamp} />

              <div className="rounded-md border border-kavach-border bg-kavach-panel2 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Event Hash
                  </div>
                  <button
                    type="button"
                    className="rounded-md border border-kavach-border px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-kavach-cyan hover:text-white"
                    onClick={copyHash}
                  >
                    Copy Hash
                  </button>
                </div>
                <div className="break-all font-mono text-sm leading-6 text-kavach-green">
                  {evidence.event_hash}
                </div>
                {copyMessage ? (
                  <div className="mt-3 text-xs text-slate-400">{copyMessage}</div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="py-8 text-sm leading-6 text-slate-400">
              Submit event details to generate an immutable evidence hash.
            </div>
          )}
        </section>
      </div>
    </>
  );
}

type TextFieldProps = {
  label: string;
  value: string;
  error?: string;
  placeholder?: string;
  suffix?: string;
  inputMode?: "numeric" | "text";
  onChange: (value: string) => void;
};

function TextField({
  label,
  value,
  error,
  placeholder,
  suffix,
  inputMode = "text",
  onChange,
}: TextFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <div className="mt-2 flex overflow-hidden rounded-md border border-kavach-border bg-kavach-panel2 focus-within:border-kavach-cyan">
        <input
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-600"
          value={value}
          inputMode={inputMode}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix ? (
          <span className="border-l border-kavach-border px-3 py-2 text-xs uppercase tracking-[0.14em] text-slate-500">
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? <span className="mt-2 block text-xs text-red-300">{error}</span> : null}
    </label>
  );
}

type SelectFieldProps = {
  label: string;
  value: string;
  error?: string;
  options: string[];
  onChange: (value: string) => void;
};

function SelectField({ label, value, error, options, onChange }: SelectFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <select
        className="mt-2 w-full rounded-md border border-kavach-border bg-kavach-panel2 px-3 py-2 text-sm text-white outline-none transition focus:border-kavach-cyan"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="mt-2 block text-xs text-red-300">{error}</span> : null}
    </label>
  );
}

type ResultRowProps = {
  label: string;
  value: string;
};

function ResultRow({ label, value }: ResultRowProps) {
  return (
    <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-4 py-3">
      <div className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</div>
      <div className="mt-2 break-all text-sm font-medium text-white">{value}</div>
    </div>
  );
}

function validateEvidenceForm(formData: EvidenceFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!formData.username.trim()) {
    errors.username = "Username is required.";
  }

  if (!formData.event_type) {
    errors.event_type = "Event type is required.";
  }

  if (!formData.resource) {
    errors.resource = "Resource is required.";
  }

  if (!formData.ip_address.trim()) {
    errors.ip_address = "IP address is required.";
  }

  validateNonNegativeInteger(
    formData.records_accessed,
    "records_accessed",
    "Records accessed",
    errors,
  );
  validateNonNegativeInteger(
    formData.session_duration,
    "session_duration",
    "Session duration",
    errors,
  );

  return errors;
}

function validateNonNegativeInteger(
  value: string,
  field: "records_accessed" | "session_duration",
  label: string,
  errors: ValidationErrors,
) {
  const parsedValue = Number(value);

  if (!value.trim()) {
    errors[field] = `${label} is required.`;
    return;
  }

  if (!Number.isInteger(parsedValue) || parsedValue < 0) {
    errors[field] = `${label} must be a non-negative integer.`;
  }
}

function toEvidencePayload(formData: EvidenceFormData): EvidencePayload {
  return {
    username: formData.username.trim(),
    event_type: formData.event_type,
    resource: formData.resource,
    records_accessed: Number(formData.records_accessed),
    ip_address: formData.ip_address.trim(),
    session_duration: Number(formData.session_duration),
  };
}
