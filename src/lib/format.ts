const cdfFormatter = new Intl.NumberFormat("fr-CD", {
  style: "decimal",
  maximumFractionDigits: 0,
});

export const formatCdf = (amount: number) => `${cdfFormatter.format(amount)} FC`;

export const KINSHASA_COMMUNES = [
  "Gombe",
  "Lingwala",
  "Kinshasa",
  "Barumbu",
  "Kintambo",
  "Bandalungwa",
  "Kasa-Vubu",
  "Ngiri-Ngiri",
  "Kalamu",
  "Bumbu",
  "Selembao",
  "Makala",
  "Ngaba",
  "Lemba",
  "Limete",
  "Matete",
  "Kisenso",
  "Mont Ngafula",
  "Ngaliema",
  "Masina",
  "Ndjili",
  "Kimbanseke",
  "Nsele",
  "Maluku",
] as const;

export type Commune = (typeof KINSHASA_COMMUNES)[number];

export const PAYMENT_METHODS = [
  {
    value: "cash" as const,
    label: "Cash à la livraison",
    description: "Payez en CDF ou USD au livreur",
  },
  {
    value: "mpesa" as const,
    label: "M-Pesa (Vodacom)",
    description: "Envoyez au +243 999 000 000",
  },
  {
    value: "orange_money" as const,
    label: "Orange Money",
    description: "Envoyez au +243 850 000 000",
  },
  {
    value: "airtel_money" as const,
    label: "Airtel Money",
    description: "Envoyez au +243 990 000 000",
  },
];

export const DELIVERY_FEE_CDF = 3000;
export const FREE_DELIVERY_THRESHOLD_CDF = 35000;