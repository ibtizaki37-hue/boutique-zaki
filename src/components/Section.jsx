const Section = ({ titre, children, id }) => {
  return (
    <section className="Section" id={id}>
      <h2>{titre}</h2>
      {children}
    </section>
  );
};

export default Section;
