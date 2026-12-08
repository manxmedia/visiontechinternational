import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
export const metadata: Metadata = { title: "About us" };
export default function Page() { return <LegacyPage file="about.html" />; }
