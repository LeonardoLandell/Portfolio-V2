import { getCmsStore } from "@/cms/service";
import type { CmsProject } from "@/cms/types";
import { ProjectsEditor } from "@/app/dashboard/components/Editors";
const blank = (): CmsProject => ({id:"",title:"",slug:"",shortDescription:"",fullDescription:"",stack:[],category:"project",status:"published",year:String(new Date().getFullYear()),heroImage:"",thumbnail:"",previewVideo:"",githubUrl:"",demoUrl:"",caseUrl:"",caseId:"",order:0,featured:false,technologies:[],tags:[],objective:"",challenges:"",solution:"",process:"",results:"",learnings:"",gallery:[],createdAt:"",updatedAt:""});
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) { const [store, query] = await Promise.all([getCmsStore(), searchParams]); const editing = query.edit ? (query.edit === "new" ? blank() : store.projects.find((item) => item.id === query.edit)) : undefined; return <ProjectsEditor items={store.projects} editing={editing} />; }
