import { FormEvent, useState } from "react";
import apiClient from "../api/client";
import PageHeader from "../components/ui/PageHeader";

type TrustScoreFormData = {
  username: string;
  event_type: string;
  resource: string;
  records_accessed: string;
  ip_address: string;
  session_duration: string;
};

type TrustScorePayload = {
  username: string;
  event_type: string;
  resource: string;
  records_accessed: number;
  ip_address: string;
  session_duration: number;
};

type TrustScoreResponse = {
  username: string;
  previous_score: number;
  risk_penalty: number;
  trust_score: number;
  recommendation: string;
  risk_level?: string;
  risk_indicators?: string[];
  contributing_factors?: string[];
};

type ValidationErrors = Partial<Record<keyof TrustScoreFormData, string>>;

const initialFormData: TrustScoreFormData = {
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

export default function TrustEnginePage() {
  const [formData, setFormData] = useState<TrustScoreFormData>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<TrustScoreResponse | null>(null);

  function updateField(field: keyof TrustScoreFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setErrorMessage(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateTrustScoreForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      setResult(null);
      const response = await apiClient.post<TrustScoreResponse>(
        "/trust-score",
        toTrustScorePayload(formData),
      );
      setResult(response.data);
    } catch {
      setErrorMessage("Unable to calculate trust score. Check that the backend is running.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Trust Engine"
        description="Calculate live trust scores from privileged user activity using the KAVACH backend."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
          <div className="mb-6 flex flex-col gap-3 border-b border-kavach-border pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-kavach-cyan">
                Trust Assessment
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Calculate Trust Score
              </h3>
            </div>
            <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-kavach-green">
              POST /trust-score
            </div>
          </div>

          {errorMessage ? (
            <div className="mb-5 rounded-md border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-100">
              {errorMessage}
            </div>
          ) : null}

          {Object.keys(errors).length > 0 ? (
            <div className="mb-5 rounded-md border border-kavach-amber/40 bg-yellow-950/20 px-4 py-3 text-sm text-yellow-100">
              Complete the required fields before calculating trust.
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
                  setResult(null);
                }}
                disabled={isLoading}
              >
                Clear
              </button>
              <button
                type="submit"
                className="rounded-md border border-kavach-green/40 bg-kavach-green px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isLoading}
              >
                {isLoading ? "Calculating..." : "Calculate Trust Score"}
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
          <div className="border-b border-kavach-border pb-5">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-kavach-cyan">
              Decision Output
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">Trust Result</h3>
          </div>

          {isLoading ? (
            <div className="space-y-4 pt-6">
              <div className="h-24 animate-pulse rounded-md bg-kavach-panel2" />
              <div className="h-16 animate-pulse rounded-md bg-kavach-panel2" />
              <div className="h-16 animate-pulse rounded-md bg-kavach-panel2" />
            </div>
          ) : result ? (
            <div className="space-y-5 pt-6">
              <div>
                <div className="text-sm text-slate-400">Username</div>
                <div className="mt-1 text-lg font-semibold text-white">{result.username}</div>
              </div>
              <div className="rounded-md border border-kavach-border bg-kavach-panel2 p-5">
                <div className="text-sm text-slate-400">Trust Score</div>
                <div className="mt-2 text-4xl font-semibold text-kavach-green">
                  {formatScore(result.trust_score)}
                </div>
              </div>
              {result.risk_level ? (
                <ResultRow label="Risk Level" value={result.risk_level} />
              ) : null}
              <ResultRow label="Recommendation" value={result.recommendation} />
              <ResultRow label="Previous Score" value={formatScore(result.previous_score)} />
              <ResultRow label="Risk Penalty" value={formatScore(result.risk_penalty)} />
              <IndicatorList
                title="Risk Indicators"
                items={result.risk_indicators ?? result.contributing_factors ?? []}
              />
            </div>
          ) : (
            <div className="py-8 text-sm leading-6 text-slate-400">
              Enter a username and event context to calculate a live trust score.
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
      <div className="mt-2 text-sm font-medium text-white">{value}</div>
    </div>
  );
}

type IndicatorListProps = {
  title: string;
  items: string[];
};

function IndicatorList({ title, items }: IndicatorListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-4 py-3">
      <div className="text-xs uppercase tracking-[0.16em] text-slate-500">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function validateTrustScoreForm(formData: TrustScoreFormData): ValidationErrors {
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

function toTrustScorePayload(formData: TrustScoreFormData): TrustScorePayload {
  return {
    username: formData.username.trim(),
    event_type: formData.event_type,
    resource: formData.resource,
    records_accessed: Number(formData.records_accessed),
    ip_address: formData.ip_address.trim(),
    session_duration: Number(formData.session_duration),
  };
}

function formatScore(value: number) {
  return value.toFixed(2);
}
