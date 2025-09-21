import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const NZTService = () => {
  return (
    <div>
      <Banner
        logoService="/NZTA.png"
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
          logoService="/NZTA.png"
          showServices={true}
          title={
            <p>
              Connecting Te Waitematā - Shaping the way Auckland moves,
              together.
            </p>
          }
          content={
            <div className="space-y-6">
              <p>
                Connecting Te Waitematā is more than a transport project, it’s a
                major step towards a healthier, more connected Auckland. This
                multi-modal link across the Waitematā Harbour is designed to
                support walking, cycling, public transport, freight, and private
                vehicles. It’s a key move for climate action, future-proofing
                infrastructure, and supporting a city that’s growing fast.
              </p>
              <p>
                It’s not just about the end result, it’s about how we get there.
                The voices of communities, partners, and stakeholders play a
                critical role in shaping what this looks like
              </p>
            </div>
          }
          images={[{ img: "/_MG_5607 1.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Bringing people into the process</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  Our job as a creative engagement agency? Making sure this
                  project isn’t just understood, it’s felt. Here’s how we’re
                  building connection, trust, and momentum:
                </p>
              </div>
              <div>
                <p>
                  Delivering the IBC (Indicative Business Case): We’re making it
                  easier for people to have their say and see how their input
                  shapes the plan.
                </p>
              </div>
              <div>
                <strong>Cultural Partnership:</strong> Working alongside Mana
                Whenua in an authentic, ongoing relationship to reflect Te Ao
                Māori in the mahi.
              </div>
              <div>
                <strong>Community Support:</strong> Encouraging locals to back
                the vision by highlighting what this project will mean in
                everyday life, safer journeys, better options, stronger
                communities.
              </div>
              <div>
                <strong>Future Focused:</strong> This isn’t a quick fix, it’s a
                legacy project. We’re talking long-term benefits for urban life,
                business, and climate resilience.
              </div>
            </div>
          }
          images={[
            { img: "/_MG_6194 1.png", cols: 2 },
            { img: "/_MG_5986 1 (1).png", cols: 2 },
          ]}
        />
        <ArticleCard
          title={<p>Keeping it real and relatable</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  We’ve taken a human-centred approach, clear, simple messaging
                  that speaks to the heart as well as the head.
                </p>
              </div>
              <div>
                <p>
                  <strong>Empathy-first communications: </strong> No jargon, no
                  over-complication. Just honest storytelling that puts people
                  at the centre.
                </p>
              </div>
              <div>
                <p>
                  <strong>Call to action:</strong> We’re not just asking people
                  to watch, this is about getting involved, having a say, and
                  shaping the outcome.
                </p>
              </div>
              <div>
                <p>
                  <strong>Persona-based messaging:</strong>Whether you’re a
                  cyclist, commuter, freight driver, emergency worker,
                  inner-city local, or climate-conscious citizen, we’re telling
                  the story in a way that feels relevant to you.
                </p>
              </div>
            </div>
          }
          images={[
            { img: "/WHC_8 1.png", cols: 2 },
            { img: "/IMG_6125 1.png", cols: 2 },
          ]}
        />
        <ArticleCard
          title={<p>Why it matters</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  This is a big moment for Auckland. Done right, Connecting Te
                  Waitematā will be a defining part of how our city grows,
                  making transport more inclusive, sustainable, and
                  future-ready. And by putting people at the centre of the
                  journey, we’re making sure it’s a city-shaping project
                  everyone can get behind.
                </p>
              </div>
            </div>
          }
          images={[
            { img: "/IMG_6186 1 (1).png", cols: 2 },
            { img: "/IMG_6214 1.png", cols: 2 },
          ]}
        />
      </div>
    </div>
  );
};

export default NZTService;
