const SectionTitle = ({ heading, subHeading }) => {
  return (
    <div className="mx-auto text-center md:w-4/12 my-8">
      <p className="text-2xl dancing-script">{subHeading}</p>
      <p className="text-3xl font-semibold py-2">{heading}</p>
    </div>
  );
};

export default SectionTitle;
