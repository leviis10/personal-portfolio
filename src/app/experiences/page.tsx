import ExperienceList from "./_components/ExperienceList";
import getExperience from "./_services/getExperience";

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
