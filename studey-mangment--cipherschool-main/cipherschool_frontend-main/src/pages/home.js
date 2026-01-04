import SlideShow from "../components/slideshow";
import IntroCard from "../cards/Home_Introcard";
import history from "../images/history.png";
import Platform from "../cards/platform_option";
import "./home.css";
import Review from "../cards/reviews_card";
import Courses from "../components/courses";
import BrandList from "../components/brands_list";


const Home = () => {
  return (
    <div className="gfg-container">
      <div className="row">
        <div className="col-12">
          {/* Hero Section */}
          <div className="row mb-5">
            <div className="col-md-7">
              <IntroCard />
            </div>
            <div className="col-md-5">
              <SlideShow />
            </div>
          </div>

          {/* History/About Section */}
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h2 className="gfg-header">Our Journey</h2>
              <br />
              <img id="history" src={history} alt="Our History" style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
            </div>
          </div>

          {/* Platform Options */}
          <div className="row mb-5">
            <div className="col-12">
              <Platform />
            </div>
          </div>

          {/* Courses */}
          <div className="row mb-5">
            <div className="col-12">
              <Courses />
            </div>
          </div>

          {/* Reviews & Brands */}
          <Review />
          <BrandList />
        </div>
      </div>
    </div>
  );
};
export default Home;
