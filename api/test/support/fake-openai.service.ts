import type {
  OcrInput,
  OcrResult,
  StructuredRequest,
  StructuredResult,
} from '@/integrations/openai/interfaces/openai.interface';
import { AiRequestError } from '@/integrations/openai/openai.errors';

/** Values a fake document carries as `KEY=value` lines (CSV files in tests). */
const MARKERS: Record<string, string> = {
  'invoice/receipt number': 'INV',
  'total amount payable': 'TOTAL',
  'net amount before VAT': 'NET',
  'VAT amount': 'VAT',
  'document/issue date': 'DATE',
  'supplier (issuer) name': 'SUPPLIER',
};

/**
 * Stands in for OpenAI in tests. It reads `KEY=value` markers from the document text and
 * can be told to fail, refuse or be slow with the markers AI_FAIL_ONCE, AI_FAIL_ALWAYS, AI_REFUSE, AI_SLOW.
 */
export class FakeOpenAiService {
  calls = 0;
  inFlight = 0;
  maxInFlight = 0;
  slowMs = 150;
  private failedOnce = new Set<string>();

  reset(): void {
    this.calls = 0;
    this.inFlight = 0;
    this.maxInFlight = 0;
    this.failedOnce.clear();
  }

  async ocr(input: OcrInput): Promise<OcrResult> {
    const pages = input.kind === 'pdf' ? input.page_numbers : [1];
    return {
      pages: pages.map((page_number) => ({
        page_number,
        text: 'INV=SCAN-1\nTOTAL=10.00',
      })),
      usage: { model: 'fake', input_tokens: 0, output_tokens: 0 },
    };
  }

  async structured<T>(
    request: StructuredRequest,
  ): Promise<StructuredResult<T>> {
    this.calls += 1;
    this.inFlight += 1;
    this.maxInFlight = Math.max(this.maxInFlight, this.inFlight);
    try {
      const text = request.user;
      const reference = request.reference ?? '';
      if (text.includes('AI_SLOW'))
        await new Promise((done) => setTimeout(done, this.slowMs));
      else await new Promise((done) => setTimeout(done, 5));

      if (text.includes('AI_FAIL_ALWAYS'))
        throw new AiRequestError(
          'The AI service is busy. Trying again.',
          true,
          503,
        );
      if (text.includes('AI_REFUSE'))
        throw new AiRequestError(
          'The AI declined to read this document.',
          false,
        );
      if (text.includes('AI_FAIL_ONCE') && !this.failedOnce.has(reference)) {
        this.failedOnce.add(reference);
        throw new AiRequestError(
          'The AI service is busy. Trying again.',
          true,
          503,
        );
      }

      const schema = request.schema as {
        properties: {
          records: {
            items: {
              properties: {
                fields: { properties: Record<string, { description: string }> };
              };
            };
          };
        };
      };
      const columns =
        schema.properties.records.items.properties.fields.properties;
      // One record per `INV=` marker, so a test file can hold several invoices.
      const starts = [...text.matchAll(/INV=/g)].map((match) => match.index);
      const segments = starts.length
        ? starts.map((start, i) =>
            text.slice(start, starts[i + 1] ?? text.length),
          )
        : [text];
      const records = segments.map((segment) => {
        const fields: Record<string, unknown> = {};
        for (const [key, property] of Object.entries(columns)) {
          const meaning = Object.keys(MARKERS).find((label) =>
            property.description.includes(`meaning: ${label}`),
          );
          const marker = meaning ? MARKERS[meaning] : null;
          const match = marker
            ? new RegExp(`${marker}=([^,\\s]+)`).exec(segment)
            : null;
          fields[key] = {
            value: match ? match[1] : null,
            confidence: match ? 0.97 : 0,
            page: match ? 1 : null,
            source_label: marker,
            uncertain: false,
          };
        }
        return { fields };
      });
      return {
        data: { records } as T,
        usage: { model: 'fake', input_tokens: 1, output_tokens: 1 },
      };
    } finally {
      this.inFlight -= 1;
    }
  }
}
