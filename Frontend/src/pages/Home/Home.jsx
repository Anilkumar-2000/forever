import Hero from "../../components/Hero/Hero";

import LatestCollection from "../../components/LatestCollection/LatestCollection";
import BestSeller from "../../components/BestSeller/BestSeller";
import Policy from "../../components/Policy/Policy";
import SubscribeLetter from "../../components/SubscribeLetter/SubscribeLetter";

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection />
      <BestSeller />
      <Policy />
      <SubscribeLetter />
    </div>
  );
};

export default Home;
