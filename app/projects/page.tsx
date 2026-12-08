import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
export const metadata: Metadata = { title: "Projects" };
export default function Page() { return <LegacyPage file="project.html" />; }
