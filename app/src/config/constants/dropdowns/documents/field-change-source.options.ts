import { FieldChangeSources, type FieldChangeSource } from "@/features/documents/interfaces/documents.interfaces";

export const FieldChangeSourceOptions: { id: FieldChangeSource; labelKey: string }[] = [
  { id: FieldChangeSources.AI_EXTRACTION, labelKey: "fieldChangeSource.aiExtraction" },
  { id: FieldChangeSources.AI_REEXTRACTION, labelKey: "fieldChangeSource.aiReextraction" },
  { id: FieldChangeSources.USER_EDIT, labelKey: "fieldChangeSource.userEdit" },
];
