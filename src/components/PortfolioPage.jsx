

const AboutMe = () => {
  return (
    <section className="about-section bg-[#0B1221] text-white py-16 flex items-center justify-center">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8 justify-center">
        <div className="content max-w-2xl">
          <h2 className="text-[#4ECCA3] text-2xl font-bold mb-6">WHO I AM?</h2>
          <p className="text-lg leading-relaxed">
          Hi, I'm Shafiul Islam, a passionate MERN Stack Developer. I specialize in building dynamic and responsive web applications using MongoDB, Express, React, and Node.js. With a strong foundation in front-end and back-end development, I thrive on solving complex problems and creating seamless user experiences. Let's connect and build something amazing together!
          </p>
        </div>
        <div className="image-container">
          <img
            src='https://i.ibb.co.com/dP9B1QF/pp.jpg'
            alt="Profile"
            className="w-72 h-72 rounded-lg object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
