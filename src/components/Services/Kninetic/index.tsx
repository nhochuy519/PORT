import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const KineticService = () => {
  return (
    <div>
      <Banner
        logoService="/knet.png"
        brand={true}
        heroTitle={
          <div className="min-w-[21rem]">
            <h3 className="md:text-[2.125rem] text-[1.75rem]  font-extralight leading-[50px]">
              DESIGN PRODUCTION
            </h3>
            <p className="font-lora ">
              We provide a full spectrum of content design and production
              services.
            </p>
          </div>
        }
        videoUrl="/videos/DesignProduction.mp4"
      />
      <div>
        <ArticleCard
          logoService="/knet.png"
          showServices={true}
          title={<p>Moving with the spirit of our communities</p>}
          content={
            <div className="space-y-6">
              <p>
                Go Bus started as a small Waikato transport company back in the
                1930s. Today, they’re New Zealand’s largest passenger transport
                operator. As they grew, they needed a brand strategy that could
                scale with them, without losing the local, people-first values
                that built the brand.
              </p>
              <p>
                We were brought in to reshape how Go Bus communicates, across
                platforms, audiences, and touchpoints.
              </p>
            </div>
          }
          images={[{ img: "/Gobus.jpg", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Speaking the same language</p>}
          content={
            <div className="space-y-6">
              <p>
                With over 1,700 vehicles on the road, contracts nationwide, and
                a team spread across the country, the brand needed a clever
                design content approach that could do three things:
              </p>
              <p>1. Stay connected to its community roots</p>
              <p>2. Reflect its size, ambition, and leadership</p>
              <p>
                3. Communicate clearly and consistently with a broad range of
                people, from job seekers and staff to government partners and
                customers.{" "}
              </p>
            </div>
          }
          images={[{ img: "/Go Bus Brand Manual 1.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Establishing the content in people</p>}
          content={
            <div className="space-y-6">
              <p>
                We designed everything around the brand promise: Let's Go
                Together.
              </p>
              <p>
                <strong>Let’s</strong> – an open invitation to take part, move
                forward, and act together.
              </p>
              <p>
                <strong>Go Together</strong> – reinforces a sense of whānau,
                connection, and shared purpose.
              </p>
              <p>
                This message shaped our approach to structure, language, and
                accessibility, ensuring it worked for internal teams,
                public-facing comms, and everyone in between.
              </p>
            </div>
          }
          images={[
            { img: "/436f42d5749c7f3fa9991ceb5f10968945867c4b.png", cols: 4 },
          ]}
        />
        <ArticleCard
          title={<p>Created a clear, confident tone</p>}
          content={
            <div>
              {" "}
              <p>
                We developed a visual and written voice that was professional,
                but never stiff / warm, without overdoing it / consistent,
                across all channels
              </p>
              <p>
                From recruitment campaigns to operational updates, our content
                principles helped teams write and speak with clarity and
                authenticity.
              </p>
            </div>
          }
          images={[
            { img: "/829cf26ab0654d476dc448e43cf9a653262984b1.png", cols: 4 },
          ]}
        />
        <ArticleCard
          title={<p>Made the visuals work harder</p>}
          content={
            <div>
              <p>
                We collaborated with the marketing and design team to align
                dynamic visuals with copy that told real stories, from local
                drivers and support crew to zero-emissions buses. Every photo,
                caption, and headline was crafted with purpose, helping
                reinforce key messages around care, community, and capability.
              </p>
            </div>
          }
          images={[
            { img: "/df77cfaad6430f8b8d09dc9f4b4bc2838fd4a354.png", cols: 4 },
          ]}
        />
        <ArticleCard
          title={<p>Why It worked</p>}
          content={
            <div className="space-y-6">
              <p>
                By applying content design principles, clear structure, plain
                language, inclusive messaging, and brand consistency, we helped
                Go Bus show up in a way that’s:
              </p>
              <ul>
                <li>- Easy to understand</li>
                <li>- Easy to trust</li>
                <li>- Easy to connect with</li>
              </ul>
              <p>
                Whether someone’s applying for a job, reading about electric
                buses, or planning a school trip, Go Bus now had the tools to
                say the right thing, in the right way, to the right people.
              </p>
            </div>
          }
          images={[
            { img: "/ade35f931bc188e485aef2ca63874eb6b603cc54.png", cols: 4 },
          ]}
        />
      </div>
    </div>
  );
};

export default KineticService;
