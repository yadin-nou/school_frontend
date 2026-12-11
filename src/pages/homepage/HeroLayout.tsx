import hereIMG from "../../assets/hero.png";
const HeroLayout = () => {
  return (
    <>
      <div className="hero bg-base-100">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            alt="Tailwind CSS hero component"
            src={hereIMG}
            className="max-w-sm rounded-lg shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold text-primary">About me</h1>
            <p className="py-6">
              Full Stack Developer with 1+ years of hands-on experience building
              responsive, high-performance web apps using Javascript, JSON,
              RESTful APIs, Bootstrap, HTML, CSS, React JS, NodeJS, ExpressJS,
              PHP,Flask, MongoDB and MySQL. Previously worked as a Transport
              Coordinator role at DHL Supply Chain, gaining exposure to
              large-scale enterprise systems, workflow management, and
              operational processes in a high-volume logistics environment. I
              believe my background and enthusiasm for technology will be an
              asset to your team, and I am excited about the possibility of
              contributing to your innovative projects.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroLayout;
