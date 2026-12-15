import getExperience from "../../services/experiences/getExperience";
import ExperienceList from "./_components/ExperienceList";

async function Experiences() {
  const experiencesData = await getExperience();

  return (
    <>
      <h1 className="heading-primary mb-4 text-center">Experiences</h1>
      <div className="container flex flex-col gap-4">
        <ExperienceList data={experiencesData} />
      </div>
    </>
  );
}

export default Experiences;
