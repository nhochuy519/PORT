import Banner from "@/components/BannerWithContent.tsx";
import ArticleCard from "@/components/ArticleCard";
const About = () => {
  return (
    <div>
      <Banner
        heroTitle={
          <div className="font-lora text-center   ">
            <p className="font-lora text-center   leading-15">
              Connect with us.
            </p>
            <p>
              Find out more about what we do <br className="sm:block hidden " />
              and how we work.
            </p>
          </div>
        }
      />
      <div>
        <ArticleCard
          title={<p>Our relationships</p>}
          content={
            <p>
              We have developed a strong understanding of the often complex
              environment and relationships that exist in the public sector,
              along with the variety of different yet related objectives and
              political considerations that have to be made on a day to day
              basis
            </p>
          }
          images={[{ img: "/about.jpg", cols: 4 }]}
        />

        <ArticleCard
          title={<p>Strategy & creative design process</p>}
          content={
            <div className="space-y-6">
              <p>
                At PORT, we create, plan, manage, and measure brand strategy and
                creative design to elevate your brand. Our approach covers every
                step of the journey.
              </p>

              <div>
                <p className="font-bold">Understanding your business</p>
                <p>
                  We begin by immersing ourselves in your business to define key
                  challenges and opportunities.
                </p>
              </div>

              <div>
                <p className="font-bold">Defining the business problem</p>
                <p>
                  Together, we pinpoint the core issues that need addressing to
                  drive your success.
                </p>
              </div>

              <div>
                <p className="font-bold">Crafting ideas & strategies</p>
                <p>
                  We develop innovative ideas and tailored strategies that
                  directly tackle your challenges.
                </p>
              </div>

              <div>
                <p className="font-bold">End-to-end planning</p>
                <p>
                  We design a detailed plan that covers the entire process—from
                  concept to execution.
                </p>
              </div>

              <div>
                <p className="font-bold">Channel Optimisation</p>
                <p>
                  We identify the best channels to connect your message with
                  your target audience.
                </p>
              </div>

              <div>
                <p className="font-bold">Creative execution</p>
                <p>
                  Our team produces compelling messaging and visual assets that
                  resonate and engage.
                </p>
              </div>

              <div>
                <p className="font-bold">
                  Implementation & campaign management
                </p>
                <p>
                  We execute the strategy, manage the promotional campaign, and
                  ensure seamless delivery.
                </p>
              </div>

              <div>
                <p className="font-bold">Evaluation & measurement</p>
                <p>
                  We continuously evaluate the process and campaign results to
                  measure success and drive improvement.
                </p>
              </div>
            </div>
          }
          images={[{ img: "/about2.jpg", cols: 4 }]}
        />
        <ArticleCard
          title={<p>Our relationships</p>}
          content={
            <p>
              We have developed a strong understanding of the often complex
              environment and relationships that exist in the public sector,
              along with the variety of different yet related objectives and
              political considerations that have to be made on a day to day
              basis
            </p>
          }
          images={[{ img: "/Group243.png", cols: 4 }]}
        />
      </div>
    </div>
  );
};
export default About;
