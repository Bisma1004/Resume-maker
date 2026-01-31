function ViewResume() {
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  let resumes = JSON.parse(localStorage.getItem("resumes")) || [];

  let myResumes = resumes.filter(r => r.userEmail === user.email);

  const deleteResume = (id) => {
    let updated = resumes.filter(r => r.id !== id);
    localStorage.setItem("resumes", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <>
      {myResumes.map(r => (
        <div key={r.id}>
          <h3>{r.name}</h3>
          <button onClick={() => deleteResume(r.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}

export default ViewResume;
