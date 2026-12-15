import getExperience from "@/services/experiences/getExperience";

import ExperienceSummaryItem from "./ExperienceSummaryItem";

async function ExperiencesSummariesList() {
  // TODO: create constants for the getExperience magic number
  const experiencesData = await getExperience({ max: 3 });

  return experiencesData.map((experience, i) => (
    <ExperienceSummaryItem key={i} experience={experience} />
  ));
}

export default ExperiencesSummariesList;
