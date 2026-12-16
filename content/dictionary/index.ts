import type { MedicalTerm } from "@/types/content";
import { clinicalTerms } from "./terms-clinical";
import { systemTerms } from "./terms-system";

export const medicalTerms: MedicalTerm[] = [...clinicalTerms, ...systemTerms];
