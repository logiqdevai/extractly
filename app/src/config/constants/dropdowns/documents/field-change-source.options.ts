import { FieldChangeSources, type FieldChangeSource } from "@/features/documents/interfaces/documents.interfaces";

export const FieldChangeSourceOptions: { id: FieldChangeSource; label: string }[] = [
  { id: FieldChangeSources.AI_EXTRACTION, label: "Read by AI" },
  { id: FieldChangeSources.AI_REEXTRACTION, label: "Read again by AI" },
  { id: FieldChangeSources.USER_EDIT, label: "Changed by you" },
];
