import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
export const metadata: Metadata = { title: "Services" };
export default function Page() { return <LegacyPage file="services.html" />; }
