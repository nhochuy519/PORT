import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const TeKawanatangaService = () => {
  return (
    <div>
      <Banner
        logoService="/NZ gov 2.png"
        brand={true}
        heroTitle={
          <div className="min-w-[21rem]">
            <h3 className="md:text-[2.125rem] text-[1.75rem]  font-extralight leading-[50px]">
              PUBLICATIONS
            </h3>
            <p className="font-lora">
              We’ve been telling stories since forever – it’s part of being
              human. Today, we bring those stories to life through carefully
              crafted publications that connect, inform, and inspire.
            </p>
          </div>
        }
        videoUrl="/videos/BrandDevelopment.mp4"
      />
      <div>
        <ArticleCard
          logoService="/NZ gov 2.png"
          showServices={true}
          title={<p></p>}
          content={
            <p>
              From photography and typography to layout and illustration, the
              design is precise and detailed. Interviewing stakeholders to
              uncovering nuances and narratives that drive to the heart of a
              great story.
            </p>
          }
          images={[{ img: "/UN HB2024-group 2.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Navigating a complex system, made simple.</p>}
          content={
            <div className="space-y-6">
              <p>
                The United Nations & African Union Handbooks are go-to guides
                for anyone working with or within the United Nations, and the
                African Union, it helps people make sense of two pretty massive
                global systems. Since 1961, New Zealand has shown its commitment
                to international cooperation by producing these essential
                publications.
              </p>

              <p>
                For the past seven years, PORTGroup have been proud to design,
                translate, edit, index and publish both the UN Handbook and its
                companion, the African Union Handbook. It’s a big gig, but one
                we’ve honed into a fine art.
              </p>
            </div>
          }
          images={[
            { img: "/UN Book 3.png", cols: 3, rows: 1 },
            { img: "/UN HB2024-in hand 1.png", cols: 1, rows: 1 },
            { img: "/UN HB2024-stacked 1.png", cols: 4, rows: 2 },
          ]}
        />
        <ArticleCard
          title={<p>Designing for clarity</p>}
          content={
            <div className="space-y-6">
              <p>
                With thousands of moving parts, the key to this project is
                structure. Our goal? Make it easy to use, whether someone’s
                flipping through a print copy in New York or skimming the app
                version in Africa.
              </p>

              <p>
                Smart Indexing & Navigation: We built a streamlined system,
                clear headings, logical sections, and intuitive
                cross-referencing, so users can find what they need fast.
              </p>
              <p>
                Responsive Layouts: Whether you’re using the book on desktop or
                mobile, we’ve made sure the design holds up across formats.
                Clean, consistent, and user-friendly.
              </p>
            </div>
          }
          images={[{ img: "/UN Book 1.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>The craft behind the content</p>}
          content={
            <div className="space-y-6">
              <p>
                From first draft to final print, every word and detail is
                checked, double-checked, and crafted with care:
              </p>
              <p>
                Translation: English and French for the African Union
                readership.
              </p>
              <p>
                Developmental Editing: Ensuring the overall structure flows and
                the content holds together logically.
              </p>
              <p>
                Copy editing: Tightening up the language, fixing style
                inconsistencies, and making sure it’s all crystal clear.
              </p>
              <p>Indexing: For accurate and easy access to information.</p>
              <p>
                Proofreading: The final polish. No rogue commas or stray
                spelling slips here.
              </p>
              <p>
                We also manage professional translation through our trusted
                partners, slotted seamlessly into the publishing schedule, and
                run systematic indexing to help readers connect ideas and topics
                efficiently.
              </p>
            </div>
          }
          images={[{ img: "/20250403_103336_resized 1.png", cols: 4 }]}
        />
        <ArticleCard
          title={<p>From briefing to global delivery</p>}
          content={
            <div className="space-y-6">
              <p>
                It’s not just what’s on the page, it’s how it gets out into the
                world. Through our Streamtime project management system, we keep
                a close eye on timelines, responsibilities, and workflow. We
                also manage print production and international logistics,
                negotiating on quality and cost to deliver a premium result
                that’s also practical
              </p>
              <p>
                “Kia ora team, we have finished reviewing the proof and it looks
                great! Huge thanks to PORTGroup for your amazing work on this
                important and globally appreciated handbook. We are so grateful
                for your expertise and the value that you add to this incredibly
                detailed process.” -- We’ll take that.
              </p>
              <p>
                This project is one of those quiet powerhouses, global in reach,
                detailed in delivery, and rewarding in the best kind of way. And
                for us, it’s a privilege to be part of the conversation.
              </p>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default TeKawanatangaService;
