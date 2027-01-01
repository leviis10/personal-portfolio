import CompanyLogo from "@/types/experiences/CompanyLogo";
import Skill from "@/types/experiences/Skill";
import WorkDate from "@/types/experiences/WorkDate";

export default interface Experience {
  companyName: string;
  role: string;
  companyLogo: CompanyLogo;
  workDate: WorkDate;
  location: string;
  jobDescription: string;
  skills: Skill[];
}
