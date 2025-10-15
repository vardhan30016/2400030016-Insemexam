function Courses() {
  const courses = [
    { id: 1, name: 'React Fundamentals', duration: '4 weeks' },
    { id: 2, name: 'Advanced JavaScript', duration: '6 weeks' },
    { id: 3, name: 'Node.js Backend', duration: '5 weeks' },
    { id: 4, name: 'CSS & Styling', duration: '3 weeks' }
  ];

  return (
    <div className="page">
      <h1>Our Courses</h1>
      <p>Explore our wide range of programming courses:</p>
      <div className="courses-list">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <h3>{course.name}</h3>
            <p>Duration: {course.duration}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;