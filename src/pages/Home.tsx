import "./Home.css";
import profile from "../assets/abc.jpeg";

const Home = () => {
  return (
    <div className="home">
      <h1 className="home-title">Hello, I'm Shiva Bhandari</h1>
      <p className="home-subtitle">Frontend Developer | React | TypeScript</p>

      <img
        className="profile-img"
        src={profile}
        alt="profile"
      />
    </div>
  );
};

export default Home;