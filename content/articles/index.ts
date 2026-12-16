import type { Article } from "@/types/content";
import understandingBloodPressure from "./understanding-blood-pressure";
import prediabetes from "./prediabetes-and-type-2-diabetes";
import balancedPlate from "./building-a-balanced-plate";
import depression from "./understanding-depression";
import handwashing from "./handwashing-prevents-illness";
import folicAcid from "./folic-acid-before-pregnancy";
import screenings from "./preventive-screenings-explained";
import stroke from "./recognizing-a-stroke";
import antibiotics from "./using-antibiotics-wisely";

/** Register new articles here. Order does not matter; lists are sorted by date. */
export const articles: Article[] = [
  understandingBloodPressure,
  prediabetes,
  balancedPlate,
  depression,
  handwashing,
  folicAcid,
  screenings,
  stroke,
  antibiotics,
];
