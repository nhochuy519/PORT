import Image from "next/image";
import Link from "next/link";
const Card = ({ img = "", title }: { img?: string; title?: string }) => {
  return (
    // <div className="w-full cursor-pointer">
    //   <div className="relative h-auto w-auto">
    //     <Image
    //       src={img || "/card.png"}
    //       alt={title || "card"}
    //       width={312}
    //       height={312}
    //       className="object-cover h-[312px] max-w-[312px]"
    //     />
    //   </div>
    //   <p className="mt-3.5 md:text-xl text-lg">
    //     {title || "Brand Development"}
    //   </p>
    // </div>
    <div className="w-full max-w-[312px] cursor-pointer">
      <div className="w-[312px] h-[312px] relative">
        <Image
          src={img || "/card.png"}
          alt={title || "card"}
          layout="fill"
          objectFit="cover"
          className="rounded" // Tuỳ chọn, nếu muốn bo góc
        />
      </div>
      <p className="mt-3.5 md:text-xl text-lg">{title || ""}</p>
    </div>
  );
};

export default Card;
