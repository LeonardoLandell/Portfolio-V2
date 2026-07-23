import { getCmsStore } from "@/cms/service";
import { SectionsEditor } from "@/app/dashboard/components/Editors";
export default async function SettingsPage() { const { sections } = await getCmsStore(); return <SectionsEditor sections={sections} />; }
