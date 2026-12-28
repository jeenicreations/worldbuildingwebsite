import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { getServiceById } from "@/data/services";

const service = getServiceById("websites")!;

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
};

export default function WebsitesPage() {
  return <ServiceDetailTemplate service={service} />;
}
