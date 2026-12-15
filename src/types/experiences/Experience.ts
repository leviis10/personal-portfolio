import CompanyLogo from "@/app/experiences/_types/CompanyLogo";
import Skill from "@/app/experiences/_types/Skill";
import WorkDate from "@/app/experiences/_types/WorkDate";

export default interface Experience {
  companyName: string;
  role: string;
  companyLogo: CompanyLogo;
  workDate: WorkDate;
  location: string;
  jobDescription: string;
  skills: Skill[];
}
