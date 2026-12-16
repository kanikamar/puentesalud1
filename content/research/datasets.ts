import type { Dataset } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

/*
 * DATA GOVERNANCE
 * Values below were transcribed from the cited official publications. Each
 * dataset stays "transcribed-pending-verification" until a second person
 * checks every value against the source and updates `dataStatus`.
 * Do not add values that are not printed in the cited source.
 */

const nhanesLimit = LL(
  [
    "NHANES is cross-sectional: it describes a point in time and cannot show what causes differences between groups.",
    "Differences between groups reflect many overlapping factors (income, neighborhood, access to care, discrimination, genetics, and more).",
    "Estimates have sampling error; small differences may not be statistically significant.",
  ],
  [
    "La NHANES es transversal: describe un momento en el tiempo y no puede mostrar qué causa las diferencias entre grupos.",
    "Las diferencias entre grupos reflejan muchos factores que se combinan (ingresos, vecindario, acceso a la atención, discriminación, genética y más).",
    "Las estimaciones tienen error de muestreo; las diferencias pequeñas pueden no ser estadísticamente significativas.",
  ],
);

export const datasets: Dataset[] = [
  {
    id: "adult-obesity-2017-2018",
    chart: "bar",
    unit: "%",
    title: L("Adult obesity prevalence, United States, 2017–2018", "Prevalencia de obesidad en adultos, Estados Unidos, 2017–2018"),
    description: L(
      "Percentage of adults with obesity (body mass index of 30 or higher), by age group and by race and Hispanic origin.",
      "Porcentaje de adultos con obesidad (índice de masa corporal de 30 o más), por grupo de edad y por raza y origen hispano.",
    ),
    groups: [
      { id: "age", label: L("By age group", "Por grupo de edad") },
      { id: "race-ethnicity", label: L("By race and Hispanic origin", "Por raza y origen hispano") },
    ],
    points: [
      { group: "age", label: L("All adults 20+", "Todos los adultos de 20+"), value: 42.4 },
      { group: "age", label: L("20–39", "20–39"), value: 40.0 },
      { group: "age", label: L("40–59", "40–59"), value: 44.8 },
      { group: "age", label: L("60 and over", "60 y más"), value: 42.8 },
      { group: "race-ethnicity", label: L("Non-Hispanic white", "Blanco no hispano"), value: 42.2 },
      { group: "race-ethnicity", label: L("Non-Hispanic Black", "Negro no hispano"), value: 49.6 },
      { group: "race-ethnicity", label: L("Non-Hispanic Asian", "Asiático no hispano"), value: 17.4 },
      { group: "race-ethnicity", label: L("Hispanic", "Hispano"), value: 44.8 },
    ],
    population: L(
      "U.S. civilian, non-institutionalized adults aged 20 and over.",
      "Adultos civiles no institucionalizados de EE. UU. de 20 años o más.",
    ),
    variables: L(
      "Obesity = body mass index (BMI) ≥ 30, calculated from height and weight measured by trained staff (not self-reported). Grouping variables: age group; race and Hispanic origin.",
      "Obesidad = índice de masa corporal (IMC) ≥ 30, calculado con la estatura y el peso medidos por personal capacitado (no reportados por la persona). Variables de agrupación: grupo de edad; raza y origen hispano.",
    ),
    methodology: L(
      "National Health and Nutrition Examination Survey (NHANES), a nationally representative survey combining interviews and physical examinations. Estimates by race and Hispanic origin are age-adjusted.",
      "Encuesta Nacional de Examen de Salud y Nutrición (NHANES), una encuesta representativa a nivel nacional que combina entrevistas y exámenes físicos. Las estimaciones por raza y origen hispano están ajustadas por edad.",
    ),
    limitations: LL(
      [
        "BMI is a screening measure; it does not directly measure body fat or health for an individual.",
        ...nhanesLimit.en,
      ],
      [
        "El IMC es una medida de detección; no mide directamente la grasa corporal ni la salud de una persona.",
        ...nhanesLimit.es,
      ],
    ),
    source: R.nchsDB360,
    dataStatus: "transcribed-pending-verification",
  },
  {
    id: "adult-obesity-trend",
    chart: "line",
    unit: "%",
    title: L("Trend in adult obesity prevalence, 1999–2000 to 2017–2018", "Tendencia de la obesidad en adultos, de 1999–2000 a 2017–2018"),
    description: L(
      "Age-adjusted percentage of U.S. adults with obesity in each two-year NHANES cycle.",
      "Porcentaje ajustado por edad de adultos en EE. UU. con obesidad en cada ciclo bienal de la NHANES.",
    ),
    points: [
      { label: L("1999–2000", "1999–2000"), value: 30.5 },
      { label: L("2001–2002", "2001–2002"), value: 30.5 },
      { label: L("2003–2004", "2003–2004"), value: 32.2 },
      { label: L("2005–2006", "2005–2006"), value: 34.3 },
      { label: L("2007–2008", "2007–2008"), value: 33.7 },
      { label: L("2009–2010", "2009–2010"), value: 35.7 },
      { label: L("2011–2012", "2011–2012"), value: 34.9 },
      { label: L("2013–2014", "2013–2014"), value: 37.7 },
      { label: L("2015–2016", "2015–2016"), value: 39.6 },
      { label: L("2017–2018", "2017–2018"), value: 42.4 },
    ],
    population: L("U.S. civilian, non-institutionalized adults aged 20 and over.", "Adultos civiles no institucionalizados de EE. UU. de 20 años o más."),
    variables: L("Obesity = measured BMI ≥ 30. Time variable: NHANES survey cycle.", "Obesidad = IMC medido ≥ 30. Variable de tiempo: ciclo de la encuesta NHANES."),
    methodology: L(
      "Repeated cross-sectional NHANES samples; each cycle is a different nationally representative sample. Estimates are age-adjusted to allow comparison over time.",
      "Muestras transversales repetidas de la NHANES; cada ciclo es una muestra distinta representativa a nivel nacional. Las estimaciones están ajustadas por edad para poder compararlas en el tiempo.",
    ),
    limitations: LL(
      [
        "A trend shows change over time but does not by itself explain why the change happened.",
        "Each cycle surveys different people; the trend is not following the same individuals.",
        "Cycle-to-cycle changes can reflect sampling error; look at the overall direction.",
      ],
      [
        "Una tendencia muestra cambios en el tiempo, pero por sí sola no explica por qué ocurrieron.",
        "Cada ciclo encuesta a personas distintas; la tendencia no sigue a las mismas personas.",
        "Los cambios de un ciclo a otro pueden reflejar error de muestreo; observe la dirección general.",
      ],
    ),
    source: R.nchsDB360,
    dataStatus: "transcribed-pending-verification",
  },
  {
    id: "adult-hypertension-2017-2018",
    chart: "bar",
    unit: "%",
    title: L("Adult hypertension prevalence, United States, 2017–2018", "Prevalencia de hipertensión en adultos, Estados Unidos, 2017–2018"),
    description: L(
      "Percentage of adults with hypertension, by sex and by age group.",
      "Porcentaje de adultos con hipertensión, por sexo y por grupo de edad.",
    ),
    groups: [
      { id: "sex", label: L("By sex", "Por sexo") },
      { id: "age", label: L("By age group", "Por grupo de edad") },
    ],
    points: [
      { group: "sex", label: L("All adults 18+", "Todos los adultos de 18+"), value: 45.4 },
      { group: "sex", label: L("Men", "Hombres"), value: 51.0 },
      { group: "sex", label: L("Women", "Mujeres"), value: 39.7 },
      { group: "age", label: L("18–39", "18–39"), value: 22.4 },
      { group: "age", label: L("40–59", "40–59"), value: 54.5 },
      { group: "age", label: L("60 and over", "60 y más"), value: 74.5 },
    ],
    population: L("U.S. civilian, non-institutionalized adults aged 18 and over.", "Adultos civiles no institucionalizados de EE. UU. de 18 años o más."),
    variables: L(
      "Hypertension = systolic blood pressure ≥ 130 mm Hg, or diastolic ≥ 80 mm Hg, or currently taking medication to lower blood pressure. Grouping variables: sex; age group.",
      "Hipertensión = presión sistólica ≥ 130 mm Hg, o diastólica ≥ 80 mm Hg, o tomar actualmente medicamentos para bajar la presión. Variables de agrupación: sexo; grupo de edad.",
    ),
    methodology: L(
      "NHANES 2017–2018 interview and examination data, with blood pressure measured by trained examiners. Overall and sex-specific estimates are age-adjusted.",
      "Datos de entrevistas y exámenes de la NHANES 2017–2018, con presión arterial medida por examinadores capacitados. Las estimaciones generales y por sexo están ajustadas por edad.",
    ),
    limitations: LL(
      [
        "Uses the 2017 ACC/AHA definition (130/80); estimates would be lower under the older 140/90 definition.",
        ...nhanesLimit.en,
      ],
      [
        "Usa la definición de 2017 del ACC/AHA (130/80); las estimaciones serían menores con la definición anterior de 140/90.",
        ...nhanesLimit.es,
      ],
    ),
    source: R.nchsDB364,
    dataStatus: "transcribed-pending-verification",
  },
  {
    id: "household-food-insecurity",
    chart: "line",
    unit: "%",
    title: L("U.S. households with food insecurity, 2011–2023", "Hogares de EE. UU. con inseguridad alimentaria, 2011–2023"),
    description: L(
      "Percentage of U.S. households that were food insecure at some time during the year.",
      "Porcentaje de hogares de EE. UU. que tuvieron inseguridad alimentaria en algún momento del año.",
    ),
    points: [
      { label: L("2011", "2011"), value: 14.9 },
      { label: L("2012", "2012"), value: 14.5 },
      { label: L("2013", "2013"), value: 14.3 },
      { label: L("2014", "2014"), value: 14.0 },
      { label: L("2015", "2015"), value: 12.7 },
      { label: L("2016", "2016"), value: 12.3 },
      { label: L("2017", "2017"), value: 11.8 },
      { label: L("2018", "2018"), value: 11.1 },
      { label: L("2019", "2019"), value: 10.5 },
      { label: L("2020", "2020"), value: 10.5 },
      { label: L("2021", "2021"), value: 10.2 },
      { label: L("2022", "2022"), value: 12.8 },
      { label: L("2023", "2023"), value: 13.5 },
    ],
    population: L("U.S. households (civilian, non-institutionalized).", "Hogares de EE. UU. (población civil no institucionalizada)."),
    variables: L(
      "Food insecurity = at times during the year, the household was uncertain of having, or unable to acquire, enough food for all members because of insufficient money or other resources. Measured with the USDA 18-item food security survey module.",
      "Inseguridad alimentaria = en algún momento del año, el hogar no tuvo la seguridad de contar con suficientes alimentos, o no pudo conseguirlos, para todos sus miembros por falta de dinero u otros recursos. Se mide con el módulo de encuesta de seguridad alimentaria de 18 preguntas del USDA.",
    ),
    methodology: L(
      "Annual Current Population Survey Food Security Supplement, conducted by the U.S. Census Bureau for the USDA Economic Research Service.",
      "Suplemento anual de Seguridad Alimentaria de la Encuesta de Población Actual (CPS), realizado por la Oficina del Censo de EE. UU. para el Servicio de Investigación Económica del USDA.",
    ),
    limitations: LL(
      [
        "Measured at the household level; it does not show which household members were affected.",
        "Based on self-reported answers.",
        "Year-to-year changes reflect many factors, such as the economy and assistance programs; this chart does not identify causes.",
      ],
      [
        "Se mide a nivel del hogar; no muestra qué miembros del hogar se vieron afectados.",
        "Se basa en respuestas reportadas por las personas.",
        "Los cambios de un año a otro reflejan muchos factores, como la economía y los programas de asistencia; este gráfico no identifica causas.",
      ],
    ),
    source: R.ersFoodSecurity,
    dataStatus: "transcribed-pending-verification",
  },
];
