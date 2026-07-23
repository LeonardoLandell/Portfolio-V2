import { getCmsStore } from "@/cms/service";
import { HeroEditor } from "@/app/dashboard/components/Editors";
export default async function HeroPage() { const { hero } = await getCmsStore(); return <HeroEditor hero={hero} />; }
