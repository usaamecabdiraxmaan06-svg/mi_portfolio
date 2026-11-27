const FooterMap = () => {
  return (
    <div className="w-full h-[250px] rounded-2xl overflow-hidden shadow-lg dark:bg-white">
      <iframe
        title="New Hargeisa Location"
        src="https://www.google.com/maps?q=New+Hargeisa,+Hargeisa,+Somaliland&output=embed"
        className="w-full h-full border-0"
        loading="lazy"
      ></iframe>
    </div>
  );
};

export default FooterMap;