"use client";

import { useState } from "react";
import { CircleAlert, Table2 } from "lucide-react";
import type { Dataset } from "@/types/content";
import { t } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { ExternalLink } from "@/components/shared/external-link";
import { cn } from "@/lib/utils/cn";
import { DatasetChart } from "./dataset-chart";
import { ChartErrorBoundary } from "./chart-error-boundary";

/** Interactive dashboard: choose a dataset, then a grouping filter where available. */
export function ResearchDashboard({ datasets }: { datasets: Dataset[] }) {
  const { locale, dict } = useI18n();
  const [datasetId, setDatasetId] = useState(datasets[0]?.id ?? "");
  const dataset = datasets.find((d) => d.id === datasetId) ?? datasets[0];
  const [groupByDataset, setGroupByDataset] = useState<Record<string, string>>({});
  if (!dataset) return null;
  const group = dataset.groups ? groupByDataset[dataset.id] ?? dataset.groups[0].id : undefined;
  const rows = dataset.points.filter((p) => !group || p.group === group);
  const title = t(dataset.title, locale);

  return (
    <div className="card overflow-hidden">
      {/* Filters: one row above the chart */}
      <div className="flex flex-col gap-4 border-b border-sage-light bg-sage-50 p-5 md:flex-row md:items-end">
        <div className="md:w-1/2">
          <label htmlFor="dataset-select" className="mb-2 block font-semibold">
            {dict.research.dataset}
          </label>
          <select id="dataset-select" className="input" value={dataset.id} onChange={(e) => setDatasetId(e.target.value)}>
            {datasets.map((d) => (
              <option key={d.id} value={d.id}>
                {t(d.title, locale)}
              </option>
            ))}
          </select>
        </div>
        {dataset.groups && (
          <fieldset>
            <legend className="mb-2 font-semibold">{dict.research.filterBy}</legend>
            <div className="flex flex-wrap gap-2">
              {dataset.groups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={group === g.id}
                  onClick={() => setGroupByDataset((s) => ({ ...s, [dataset.id]: g.id }))}
                  className={group === g.id ? "chip-on" : "chip-off"}
                >
                  {t(g.label, locale)}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div className="p-5 sm:p-6">
        <figure aria-labelledby="chart-title" aria-describedby="chart-desc">
          <h3 id="chart-title" className="text-2xl">
            {title}
          </h3>
          <p id="chart-desc" className="mt-1 text-muted-ink">
            {t(dataset.description, locale)}
          </p>
          <p
            className={cn(
              "mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
              dataset.dataStatus === "verified" ? "bg-teal-50 text-teal" : "bg-warn-50 text-warn",
            )}
          >
            <CircleAlert aria-hidden="true" className="h-4 w-4" />
            {dict.research.dataStatus[dataset.dataStatus]}
          </p>
          <div className="mt-4" aria-hidden="true">
            <ChartErrorBoundary fallback={<p className="rounded-lg bg-warn-50 p-4 text-warn">{dict.research.chartError}</p>}>
              <DatasetChart dataset={dataset} group={group} locale={locale} />
            </ChartErrorBoundary>
          </div>
          <figcaption className="mt-2 text-sm text-muted-ink">
            {dict.research.source}:{" "}
            <ExternalLink href={dataset.source.url} newTabLabel={dict.a11y.opensInNewTab}>
              {dataset.source.organization} — {dataset.source.title}
            </ExternalLink>
          </figcaption>
        </figure>

        <details className="mt-5 rounded-xl border border-sage-light">
          <summary className="flex cursor-pointer items-center gap-2 px-4 py-3 font-semibold text-teal">
            <Table2 aria-hidden="true" className="h-4 w-4" /> {dict.research.viewTable}
          </summary>
          <div className="overflow-x-auto px-4 pb-4">
            <table className="w-full text-left text-[0.95rem]">
              <caption className="sr-only">
                {dict.research.tableCaption} {title}
              </caption>
              <thead>
                <tr className="border-b-2 border-sage">
                  <th scope="col" className="py-2 pr-4">
                    {dict.research.group}
                  </th>
                  <th scope="col" className="py-2 text-right">
                    {dict.research.value}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.label.en} className="border-b border-sage-light last:border-0">
                    <th scope="row" className="py-2 pr-4 font-normal">
                      {t(p.label, locale)}
                    </th>
                    <td className="py-2 text-right font-semibold tabular-nums">
                      {p.value.toFixed(1)}
                      {dataset.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        <dl className="mt-6 grid gap-5 md:grid-cols-2">
          {[
            [dict.research.population, t(dataset.population, locale)],
            [dict.research.variables, t(dataset.variables, locale)],
            [dict.research.methodology, t(dataset.methodology, locale)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm font-bold tracking-wider text-muted-ink uppercase">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm font-bold tracking-wider text-muted-ink uppercase">{dict.research.chartLimitations}</dt>
            <dd className="mt-1">
              <ul className="list-disc space-y-1 pl-5">
                {dataset.limitations[locale].map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
