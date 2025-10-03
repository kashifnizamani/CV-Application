export default function EducationalInfo({
  educationalInfo,
  setEducationalInfo,
}) {
  return (
    <>
      <label htmlFor="schoolName"> School Name</label>
      <input
        type="text"
        value={educationalInfo.name}
        onChange={(e) =>
          setEducationalInfo({ ...educationalInfo, name: e.target.value })
        }
      />
      <label htmlFor="major">Major</label>
      <input
        type="text"
        value={educationalInfo.major}
        onChange={(e) =>
          setEducationalInfo({ ...educationalInfo, major: e.target.value })
        }
      />
      <label htmlFor="description">Description</label>
      <textarea
        name="description"
        id="description"
        value={educationalInfo.description}
        onChange={(e) =>
          setEducationalInfo({
            ...educationalInfo,
            description: e.target.value,
          })
        }
      ></textarea>
    </>
  );
}
