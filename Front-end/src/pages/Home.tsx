import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <Link to="/login" className="bg-white">
        Login
      </Link>

      <Link to="/register" className="bg-white">
        Registro
      </Link>
    </div>
  );
};

export default Home;
