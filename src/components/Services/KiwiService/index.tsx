import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const KiwiService = () => {
  return (
    <div>
      <Banner
        logoService="/KiwiLogo.png"
        brand={true}
        heroTitle={
          <div className="min-w-[21rem]">
            <h3 className="md:text-[2.125rem] text-[1.75rem]  font-extralight leading-[50px]">
              BRAND DEVELOPMENT
            </h3>
            <p className="font-lora md:text-3xl text-2xl">
              It’s one of your most valuable assets and worth every investment.
            </p>
          </div>
        }
        videoUrl="/videos/BrandDevelopment.mp4"
      />
      <div>
        <ArticleCard
          logoService="/KiwiLogo.png"
          showServices={true}
          title={<p>Bringing Aotearoa to life, one experience at a time</p>}
          content={
            <p>
              Kiwi Wonder Tours is all about showcasing the magic of Aotearoa
              through unforgettable, locally owned travel experiences. When we
              partnered with them, our goal was simple: to craft a brand and
              digital experience that captured the wonder, warmth, and soul of
              Aotearoa.
            </p>
          }
          images={[{ img: "/KWT_PortGroup_AsherMilgate.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>UX/UI That feels like a journey</p>}
          content={
            <div className="space-y-6">
              <p>
                From the start, we wanted the brand to feel authentic, grounded
                in our landscapes, but with a spark of energy and adventure. The
                visual identity reflects that:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Earthy greens echo the native bush, rolling hills and natural
                  serenity of our whenua.
                </li>
                <li>
                  Sophisticated blacks bring a sense of depth and polish,
                  perfect for a premium travel experience.
                </li>
                <li>
                  Bold pops of colour (vibrant pink, orange, and blue) inject
                  excitement, highlight key moments, and guide users through the
                  site.
                </li>
              </ul>

              <p>
                The result? A visual system that’s equal parts grounded and
                uplifting, designed to reflect the unforgettable journeys Kiwi
                Wonder Tours delivers.
              </p>
            </div>
          }
          images={[{ img: "/Group 233 (1).png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>UX/UI That feels like a journey</p>}
          content={
            <div className="space-y-6">
              <p>
                The digital experience needed to be as captivating and intuitive
                as the tours themselves. So, we called on our strategic partners
                Builtflat to help build a responsive website that welcomes users
                in, guides them effortlessly, and leaves them feeling inspired
                to book the adventure of a lifetime.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Clear navigation makes it easy to explore tours and info, no
                  matter the device.
                </li>
                <li>
                  Striking visuals and thoughtful interactions draw users in and
                  keep the story flowing.
                </li>
                <li>
                  Smart use of colour highlights calls-to-action and brings
                  energy to the user experience.
                </li>
              </ul>

              <p>
                Every touchpoint was designed to support the bigger story: that
                a trip with Kiwi Wonder Tours isn’t just a holiday, it’s a
                memory in the making.
              </p>
            </div>
          }
          images={[{ img: "/Group 252 (1).png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>More than just a look</p>}
          content={
            <div className="space-y-6">
              <p>
                This wasn’t just about building a good-looking brand. It was
                about creating a digital experience that reflects the heart of
                the business, welcoming, awe-inspiring, and proudly New
                Zealand-made.
              </p>
            </div>
          }
        />
        <Banner
          hasGradientBottom={false}
          videoUrl="/videos/KiwiWonderTours.mp4"
        />
      </div>
    </div>
  );
};

export default KiwiService;
