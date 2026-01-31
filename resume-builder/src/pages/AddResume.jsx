function AddResume() {

  const saveResume = (e) => {
    e.preventDefault();

    let user = JSON.parse(localStorage.getItem("loggedInUser"));
    let resumes = JSON.parse(localStorage.getItem("resumes")) || [];

    let resume = {
      id: Date.now(),
      userEmail: user.email,
      name: e.target.name.value,
      skills: e.target.skills.value,
      education: e.target.education.value
    };

    resumes.push(resume);
    localStorage.setItem("resumes", JSON.stringify(resumes));
    alert("Resume Saved");
  };

  return (
    <form onSubmit={saveResume}>
      <input name="name" placeholder="Name" />
      <input name="education" placeholder="Education" />
      <input name="skills" placeholder="Skills" />
      <button>Save Resume</button>
    </form>
  );
}

export default AddResume;
