import { PageTextSources, type PageTextSource } from "@/features/documents/interfaces/documents.interfaces";

export const PageTextSourceOptions: { id: PageTextSource; labelKey: string }[] = [
  { id: PageTextSources.TEXT_LAYER, labelKey: "pageTextSource.textLayer" },
  { id: PageTextSources.OCR, labelKey: "pageTextSource.ocr" },
  { id: PageTextSources.SPREADSHEET, labelKey: "pageTextSource.spreadsheet" },
];
