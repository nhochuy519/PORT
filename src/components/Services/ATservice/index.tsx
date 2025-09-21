import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const ATService = () => {
  return (
    <div>
      <Banner
        logoService="/AT.png"
        brand={true}
        heroTitle={
          <div className="min-w-[21rem]">
            <h3 className="md:text-[2.125rem] text-[1.75rem]  font-extralight leading-[50px]">
              Community engagemen
            </h3>
            <p className="font-lora md:text-3xl text-2xl">
              Strong connections don’t just build collaboration and healthy
              relationships, they play a big role in supporting the well-being
              of the environment we live in.
            </p>
          </div>
        }
        videoUrl="/videos/Community Engagement.mp4"
      />
      <div>
        <ArticleCard
          logoService="/AT.png"
          showServices={true}
          title={<p>Urban professionals, meet your new commute</p>}
          content={
            <div className="space-y-6">
              <p>
                To hit some pretty bold bus patronage targets, Auckland
                Transport launched the Travel Myths campaign, aimed squarely at
                shifting how urban professionals view and use the city’s busiest
                bus routes. These “Central Corridors” (Mt Eden, Sandringham,
                Dominion, Great North, and New North Roads) move thousands of
                people daily, with buses every five minutes at peak. It’s fast,
                efficient, and right there, yet many still default to the car.
              </p>
            </div>
          }
          images={[
            {
              img: "/IMG_5795CC1 1.png",
              rows: 4,
              cols: 4,
            },
          ]}
        />
        <ArticleCard
          title={<p>Old habits die hard</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  Let’s be honest, some commuters just aren’t keen on the bus.
                  Despite the convenience, there’s still a perception that
                  public transport isn’t for them. Whether it’s seen as a
                  student thing, or simply “not what professionals do,” those
                  outdated views have been a real barrier to change.
                </p>
              </div>
              <div>
                <p>
                  The Travel Myths campaign tackled these beliefs head-on,
                  helping people rethink their routines with a smart, funny, and
                  fresh approach.
                </p>
              </div>
            </div>
          }
          images={[
            {
              img: "/ATMyths8.png",
              rows: 1,
              cols: 1,
            },
            {
              img: "/2 Newton Rd, Newton (Small) 1.png",
              rows: 1,
              cols: 1,
            },
            {
              img: "/IMG_5854 1.png",
              rows: 1,
              cols: 1,
            },
            {
              img: "/ATMyths7.png",
              rows: 1,
              cols: 1,
            },
          ]}
        />
        <ArticleCard
          title={<p>Breaking the cycle (with a wink)</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  Backed by solid customer insights, we built a creative
                  platform that playfully exposed the myths people tell
                  themselves about bus travel. The key ingredients?
                </p>
              </div>
              <div>
                <p>
                  <strong>Debunking Myths with a Twist: </strong> Each ad took a
                  common excuse, then flipped it. It wasn’t preachy or pushy,
                  just a gentle prod to challenge the status quo. at the centre.
                </p>
              </div>
              <div>
                <p>
                  <strong>Pop-Art Punch:</strong> Inspired by Roy Lichtenstein,
                  the bold, comic-book visuals stood out from anything AT had
                  done before. Bright, cheeky, and undeniably scroll-stopping.
                </p>
              </div>
              <div>
                <p>
                  <strong>Conversational + Clever:</strong>We paired dapper
                  characters with sharp, self-aware banter. The tone?
                  Lighthearted, a little self-deprecating, and totally
                  relatable.
                </p>
              </div>
              <div>
                <p>
                  <strong>Benefits Without the Hard Sell:</strong> We didn’t
                  rattle off stats. Instead, we hinted at the perks, speed,
                  savings, less stress, through creative copy that let people
                  draw their own conclusions.
                </p>
              </div>
            </div>
          }
          images={[
            {
              img: "/Group 181 (1).png",
              cols: 4,
              rows: 2,
            },
          ]}
        />
        <ArticleCard
          title={<p>New voice, new results</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  This was a bold shift for AT. Traditionally, their campaigns
                  leaned practical and pretty safe. But with this one, we helped
                  them tap into humour and emotion, two things that connect
                  deeply and move people to act
                </p>
              </div>
              <div>
                <p>
                  Sure, there were nerves at the start. Getting internal buy-in
                  took a bit of nudging, helped along by a clear strategy and
                  strong customer insight. But once the creative landed, the
                  results spoke for themselves.
                </p>
              </div>
            </div>
          }
          images={[
            {
              img: "/ATMyths3 1.png",
              cols: 1,
              rows: 2,
            },
            {
              img: "/Postcards 1 (1).png",
              cols: 3,
              rows: 2,
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ATService;
