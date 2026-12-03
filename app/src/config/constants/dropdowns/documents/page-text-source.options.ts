import { PageTextSources, type PageTextSource } from "@/features/documents/interfaces/documents.interfaces";

export const PageTextSourceOptions: { id: PageTextSource; label: string }[] = [
  { id: PageTextSources.TEXT_LAYER, label: "Text from the PDF" },
  { id: PageTextSources.OCR, label: "Text read from the scan" },
  { id: PageTextSources.SPREADSHEET, label: "Spreadsheet cells" },
];
