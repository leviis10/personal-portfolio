import getExperience from "@/services/experiences/getExperience";

import { EXPERIENCE_HIGHLIGHT_DATA_FETCH } from "../constants";
import ExperienceSummaryItem from "./ExperienceSummaryItem";

async function ExperiencesSummariesList() {
  const experiencesData = await getExperience({
    max: EXPERIENCE_HIGHLIGHT_DATA_FETCH,
  });

  return experiencesData.map((experience, i) => (
    <ExperienceSummaryItem key={i} experience={experience} />
  ));
}

export default ExperiencesSummariesList;
