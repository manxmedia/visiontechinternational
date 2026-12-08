import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
export const metadata: Metadata = { title: "Contact" };
export default function Page() { return <LegacyPage file="contact.html" contact />; }
