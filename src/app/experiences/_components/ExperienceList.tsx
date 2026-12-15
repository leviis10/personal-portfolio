import Experience from "../_types/Experience";
import ExperienceItem from "./ExperienceItem";

interface ExperienceListProps {
  data: Experience[];
}

function ExperienceList({ data }: ExperienceListProps) {
  return data.map((experience, i) => (
    <ExperienceItem key={i} experience={experience} />
  ));
}

export default ExperienceList;
