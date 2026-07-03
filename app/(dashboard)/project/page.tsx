import { connection } from "next/server";
import GetAllProjects from "@/components/projects/GetAllProjects";

export default async function Page() {
  await connection();

  return <GetAllProjects />;
}
