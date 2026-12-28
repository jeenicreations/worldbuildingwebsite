import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { getServiceById } from "@/data/services";

const service = getServiceById("software")!;

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
};

export default function SoftwarePage() {
  return <ServiceDetailTemplate service={service} />;
}
