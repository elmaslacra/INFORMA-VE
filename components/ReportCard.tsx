
import ServiceIcon from "./ServiceIcon";
import { useState } from "react";
import type { FormEvent } from "react";
import { participate } from "../lib/supabase";
import { serviceDetails, type Report } from "../types/report";

export default function ReportCard({
  report,
  onUpdate,
}: {
  report: Report;
  onUpdate: (report: Report) => void;
}) {
  const [pending, setPending] = useState<"confirm" | "corroborate" | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [corroborated, setCorroborated] = useState(false);
  const [error, setError] = useState("");

  async function record(action: "confirm" | "corroborate", restorationTime?: FormDataEntryValue | null) {
    setPending(action);
    setError("");
    try {
      const result = await participate({ action, id: report.id, ...(restorationTime ? { restorationTime } : {}) });
      onUpdate("sector" in result ? result : { ...report, status: result.status });
      if (action === "confirm") setConfirmed(true);
      else setCorroborated(true);
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "No se pudo guardar tu confirmación.");
    } finally {
      setPending(null);
    }
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void record("confirm", new FormData(event.currentTarget).get("restoration-time"));
  }

  return (
    <article className="report-card">
      <p className="report-service"><ServiceIcon service={report.service} /> {serviceDetails[report.service].label}</p>
      <h3>{report.title ?? report.sector}</h3>
      {report.title && <p>Sector: {report.sector}</p>}
      <p>{report.municipality}, {report.state}</p>
      <dl className="report-facts">
        <div><dt>Apertura</dt><dd>{report.hour}</dd></div>
        <div><dt>Estado</dt><dd>{report.status === "resuelto" ? "Resuelta" : "Abierta"}</dd></div>
      </dl>
      {report.description && <p>{report.description}</p>}
      {report.status !== "resuelto" && (
        <div className="report-participation">
          {report.service === "luz" && (
            <button type="button" onClick={() => void record("corroborate")} disabled={pending !== null || corroborated}>
              {pending === "corroborate" ? "Guardando…" : corroborated ? "Corte corroborado" : "Corroborar que no hay luz"}
            </button>
          )}
          <form className="report-form" onSubmit={confirm}>
            {report.service === "luz" && !confirmed && (
              <>
                <label htmlFor="restoration-time">¿Cuándo volvió la luz? (opcional)</label>
                <input type="datetime-local" id="restoration-time" name="restoration-time" aria-describedby="restoration-time-help" />
                <p id="restoration-time-help">Indica la fecha y hora aproximadas de Venezuela.</p>
              </>
            )}
            <button type="submit" className="map-primary" disabled={pending !== null || confirmed}>
              {pending === "confirm" ? "Guardando…" : confirmed ? "Confirmación registrada" : "Confirmar restablecimiento"}
            </button>
          </form>
        </div>
      )}
      {error && <p role="alert">{error}</p>}

    </article>
  );
}
