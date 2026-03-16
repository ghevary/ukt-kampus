"use client";

import { UKTChart } from "@/components/UKTChart";
import { MockUktRecord } from "@/lib/mock-data";

interface UKTChartWrapperProps {
  history: MockUktRecord[];
  predictions: MockUktRecord[];
  tierCount: number;
}

export function UKTChartWrapper({ history, predictions, tierCount }: UKTChartWrapperProps) {
  return <UKTChart history={history} predictions={predictions} tierCount={tierCount} />;
}
