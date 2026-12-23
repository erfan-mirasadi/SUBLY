import TagLine from "./TagLine";

const Heading = ({ as: Title = "h2", className, title, text, tag }) => {
  return (
    <div
      className={`${className} max-w-[50rem] mx-auto m-12 lg:mb-20 text-center font-vazirmatn`}
    >
      {tag && (
        <TagLine className="mb-4 md:justify-center font-vazirmatn">
          {tag}
        </TagLine>
      )}
      {title && (
        <Title className="text-[1.5rem] leading-[2rem] md:text-[2rem] md:leading-[2.5rem] lg:text-[2.5rem] lg:leading-[3.5rem] xl:text-[3rem] xl:leading-tight">
          {title}
        </Title>
      )}
      {text && (
        <p className="font-light text-[0.875rem] leading-6 md:text-base mt-4 text-[#ADA8C3]">
          {text}
        </p>
      )}
    </div>
  );
};

export default Heading;
