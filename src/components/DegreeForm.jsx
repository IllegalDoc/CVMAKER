export default function DegreeForm({
  DegreeType,
  formData,
  updateField,
  isCurrentlyStudying,
  setStudying,
}) {
  return (
    <>
      {DegreeType === "Academic" ? (
        <li>
          <label htmlFor="degree">Degree level :</label>
          <select
            className="degree"
            name="degree"
            id="degree"
            value={formData.Level}
            onChange={(e) => {
              updateField("Level", e.target.value);
            }}
          >
            <option value="">-</option>
            <option value="Bachelor">Bachelor Degree</option>
            <option value="Master">Master's Degree</option>
            <option value="PhD">PhD</option>
          </select>
        </li>
      ) : DegreeType === "Professional" ? (
        <li>
          <label htmlFor="degree">Degree level :</label>
          <select
            className="degree"
            name="degree"
            id="degree"
            value={formData.Level}
            onChange={(e) => {
              updateField("Level", e.target.value);
            }}
          >
            <option value="">-</option>
            <option value="Pro-Bachelor">Professional Bachelors</option>
            <option value="Pro-Master">Professional Masters</option>
          </select>
        </li>
      ) : null}

      <li>
        <label htmlFor="title">Degree title :</label>{" "}
        <input
          type="text"
          required
          minLength={3}
          maxLength={30}
          className="title"
          value={formData.title}
          placeholder="The full title of your diploma"
          onChange={(e) => {
            updateField("title", e.target.value);
          }}
        />
      </li>

      <li>
        <label htmlFor="Institution">Institution :</label>{" "}
        <input
          type="text"
          minLength={3}
          maxLength={20}
          required
          className="institution"
          value={formData.Institution}
          placeholder="The institution that delivered the degree"
          onChange={(e) => {
            updateField("Institution", e.target.value);
          }}
        />
      </li>

      <li>
        <label htmlFor="startYear">Starting year :</label>{" "}
        <input
          type="number"
          className="startYear"
          min={1960}
          max={2025}
          value={formData.startYear}
          placeholder="Year you started your studies"
          onChange={(e) => {
            updateField("startYear", e.target.value);
          }}
        />
      </li>

      <li>
        <input
          className="studiescurrently"
          type="checkbox"
          onChange={(e) => {
            setStudying(e.target.checked);
          }}
        />{" "}
        I am currently still studying this degree
      </li>

      {!isCurrentlyStudying && (
        <li>
          <label htmlFor="endYear">Ending year :</label>{" "}
          <input
            type="number"
            className="endYear"
            required
            value={formData.endYear}
            min={1960}
            max={2025}
            placeholder="Year you finished your studies"
            onChange={(e) => {
              updateField("endYear", e.target.value);
            }}
          />
        </li>
      )}
    </>
  );
}
