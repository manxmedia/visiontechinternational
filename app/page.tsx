import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
export const metadata: Metadata = { title: "Home", description: "Vision Tech International delivers ICT, IoT, telecommunications and software engineering solutions across Africa." };
export default function Page() { return <LegacyPage file="index.html" home />; }
