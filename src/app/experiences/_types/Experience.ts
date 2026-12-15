import CompanyLogo from "./CompanyLogo";
import Skill from "./Skill";
import WorkDate from "./WorkDate";

export default interface Experience {
  companyName: string;
  role: string;
  companyLogo: CompanyLogo;
  workDate: WorkDate;
  location: string;
  jobDescription: string;
  skills: Skill[];
}
