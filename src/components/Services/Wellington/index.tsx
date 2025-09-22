import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const WellingtonService = () => {
  return (
    <div>
      <Banner
        logoService="/Wellington City Council 2.png"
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
          logoService="/Wellington City Council 2.png"
          showServices={true}
          title={
            <p>
              Golden Mile Transformation - Reimagining the heart of Wellington,
              together.
            </p>
          }
          content={
            <div className="space-y-6">
              <p>
                This was more than a construction project. Our mission? Help
                communities stay connected and resilient during major
                disruption, by making the Golden Mile transformation feel
                relevant, timely, and meaningful
              </p>
              <p>
                We focused on the why, what, and when, using messaging that was
                positive, inclusive, and grounded in partnership. By reflecting
                real human experiences, what it means for people right now, we
                reinforced the importance of doing this right for the
                generations to come.
              </p>
            </div>
          }
          images={[
            { img: "/5dc9d58729e845001659c3198231af985deef4b1.jpg", cols: 4 },
          ]}
        />
        <ArticleCard
          title={<p>A People-first vision</p>}
          content={
            <div className="space-y-6">
              <p>
                Adaptable stories, real people - We built a narrative that
                flexes across the wider Let’s Get Wellington Moving (LGWM) comms
                landscape. Always community-first, always grounded in real
                voices.
              </p>
            </div>
          }
          images={[{ img: "/IMG_1548 1.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Communication strategy</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  {" "}
                  <strong>Persona phase</strong> <br /> an open invitation to
                  take part, move forward, and act together.
                </p>
              </div>
              <div>
                <p>
                  {" "}
                  <strong>Delivery phase</strong> <br /> Goal: Keep the momentum
                  visible. Show that plans are now in motion, progress is
                  happening, and change is literally on the move.
                </p>
              </div>
            </div>
          }
          images={[{ img: "/Social 1.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Our approach</p>}
          content={
            <div className="space-y-6">
              <div>
                <p>
                  {" "}
                  <strong>Persona phase</strong> <br /> We used community
                  insights and feedback to tailor content that feels personal.
                  It’s about turning data into stories, humanising the process,
                  building trust, and showing impact.
                </p>
              </div>
              <div>
                <p>
                  Right Message, Right Time - Each project touchpoint had its
                  own flavour, so our messaging had to fit. We made sure it was
                  timely, targeted, and spoke to what each audience needed to
                  hear
                </p>
              </div>
              <div>
                <p>
                  {" "}
                  <strong>Creative in motion</strong> <br />
                  As we moved from consultation to action, the creative shifted
                  too, from individual Persona stories into themes like “On the
                  Move” or “Moving Forward”. These visual and narrative cues
                  helped reinforce progress and change.
                </p>
              </div>
              <div>
                <p>
                  <strong>Aspirational, yet grounded</strong> <br />
                  The results? Strong cut-through across our channels and
                  positive engagement. The takeaway: keep evolving the Persona
                  stories, and keep refreshing the creative to match the
                  project’s momentum
                </p>
              </div>
              <div>
                <p>
                  By blending present-day realities with future-focused
                  storytelling, we helped position Wellington City Council as a
                  credible, responsive partner in change, one that’s genuinely
                  moving forward with the people of Wellington.
                </p>
              </div>
            </div>
          }
          aspect="aspect-[16/9]"
          images={[
            {
              img: "/18517 LGWM - Digital Billboards 480x960px - Teal 1 (1).png",
              // cols: 1,
              // rows: 2,
            },
            {
              img: "/IMG_1553 1.png",
              // cols: 2,
              // rows: 2,
            },
            {
              img: "/IMG_1551 1.png",
              // cols: 2,
              // rows: 2,
            },
          ]}
        />
      </div>
    </div>
  );
};

export default WellingtonService;
