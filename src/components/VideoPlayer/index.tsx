const Video = ({ pathVideo }: { pathVideo?: string }) => {
  return (
    <div className="w-full relative w-full 2xl:h-screen h-[800px] video-height [@media(max-width:430px)]:h-[565px] ">
      <video
        className="w-full h-full object-cover  "
        autoPlay
        muted
        playsInline
        loop
      >
        <source src={pathVideo || "/videos/Homepage(1).mp4"} type="video/mp4" />
      </video>
    </div>
  );
};

export default Video;
