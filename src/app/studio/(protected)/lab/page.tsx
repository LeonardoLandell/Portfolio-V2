import { getCmsStore } from "@/cms/service";
import type { CmsLab } from "@/cms/types";
import { LabsEditor } from "@/app/dashboard/components/Editors";
const blank = (): CmsLab => ({id:"",title:"",slug:"",description:"",category:"experiment",status:"published",image:"",technologies:[],caseContent:"",gallery:[],date:new Date().toISOString().slice(0,10),links:[],order:0,createdAt:"",updatedAt:""});
export default async function LabPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) { const [store, query] = await Promise.all([getCmsStore(), searchParams]); const editing = query.edit ? (query.edit === "new" ? blank() : store.labs.find((item) => item.id === query.edit)) : undefined; return <LabsEditor items={store.labs} editing={editing} basePath="/studio" />; }
