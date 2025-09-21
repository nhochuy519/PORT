import Header from "../Header";

import Footer from "../Footer";
import Video from "../VideoPlayer";
import Banner from "../BannerWithContent.tsx";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Banner videoUrl="" heroTitle="" />
      {children}
    </div>
  );
};
export default Layout;
