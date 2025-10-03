export default function ExperienceInfo({ experienceInfo, setExperienceInfo }) {
  return (
    <>
      <label htmlFor=""> Institute Name</label>
      <input
        type="text"
        value={experienceInfo.name}
        onChange={(e) =>
          setExperienceInfo({ ...experienceInfo, name: e.target.value })
        }
      />
      <label htmlFor="major">Position</label>
      <input
        type="text"
        value={experienceInfo.position}
        onChange={(e) =>
          setExperienceInfo({ ...experienceInfo, position: e.target.value })
        }
      />
      <label htmlFor="description">Description</label>
      <textarea
        name="description"
        id="description"
        value={experienceInfo.description}
        onChange={(e) =>
          setExperienceInfo({ ...experienceInfo, description: e.target.value })
        }
      ></textarea>
    </>
  );
}
