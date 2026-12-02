import { Suspense } from "react";
import Header from "../components/home/Header";
import Main from "../components/home/Main";
import Footer from "../components/home/Footer";
import HomeSkeleton from "../components/skeletons/HomeSkeleton";

function Home() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <Header />
      <Main />
      <Footer />
    </Suspense>
  );
}

export default Home;
