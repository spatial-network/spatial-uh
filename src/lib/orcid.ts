// Fetches recent publications from ORCID's public API at build time. Runs
// once per site build (not client-side), so an ORCID outage during a build
// degrades gracefully rather than failing it.

export interface OrcidWork {
  title: string;
  journal?: string;
  year?: number;
  month?: number;
  url: string;
}

export interface OrcidWorksResult {
  works: OrcidWork[];
  total: number;
  ok: boolean;
}

interface OrcidExternalId {
  'external-id-type': string;
  'external-id-url'?: { value: string };
}

interface OrcidWorkSummary {
  title?: { title?: { value?: string } };
  'journal-title'?: { value?: string };
  'publication-date'?: {
    year?: { value?: string };
    month?: { value?: string };
  };
  url?: { value?: string };
  'external-ids'?: { 'external-id'?: OrcidExternalId[] };
}

interface OrcidWorksResponse {
  group?: { 'work-summary'?: OrcidWorkSummary[] }[];
}

export async function fetchRecentWorks(orcid: string, limit = 5): Promise<OrcidWorksResult> {
  try {
    const res = await fetch(`https://pub.orcid.org/v3.0/${orcid}/works`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return { works: [], total: 0, ok: false };

    const data = (await res.json()) as OrcidWorksResponse;
    const groups = data.group ?? [];

    const works: OrcidWork[] = groups
      .map((group) => group['work-summary']?.[0])
      .filter((ws): ws is OrcidWorkSummary => Boolean(ws?.title?.title?.value))
      .map((ws) => {
        const year = ws['publication-date']?.year?.value ? Number(ws['publication-date']!.year!.value) : undefined;
        const month = ws['publication-date']?.month?.value ? Number(ws['publication-date']!.month!.value) : undefined;
        const doiUrl = ws['external-ids']?.['external-id']?.find((id) => id['external-id-type'] === 'doi')?.[
          'external-id-url'
        ]?.value;

        return {
          title: ws.title!.title!.value!,
          journal: ws['journal-title']?.value,
          year,
          month,
          url: doiUrl ?? ws.url?.value ?? `https://orcid.org/${orcid}`,
        };
      });

    works.sort((a, b) => (b.year ?? 0) * 100 + (b.month ?? 0) - ((a.year ?? 0) * 100 + (a.month ?? 0)));

    return { works: works.slice(0, limit), total: works.length, ok: true };
  } catch {
    return { works: [], total: 0, ok: false };
  }
}
