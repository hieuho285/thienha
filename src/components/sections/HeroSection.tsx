import { Wrapper } from "@/components/wrapper";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="h-screen"
      style={{
        backgroundImage:
          "linear-gradient(to bottom,rgba(10,17,40,0.9), rgba(10,17,40,0.7), rgb(10,17,40)), url('/images/hero-bg.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Wrapper className="flex h-full flex-col py-20 text-center lg:py-22">
        <div className="xs:gap-6 flex flex-col gap-5 sm:gap-7">
          <div className="flex items-center justify-center sm:gap-3">
            <div className="h-0.5 w-12 bg-amber-500" />
            <p className="w-50 font-bold tracking-[0.2em] text-balance text-amber-500 uppercase sm:text-lg md:w-60 md:text-xl md:tracking-[0.3em] lg:w-70 lg:text-2xl">
              Công ty Luật Thiên Hà
            </p>
            <div className="h-0.5 w-12 bg-amber-500" />
          </div>

          <p className="mx-auto max-w-150 px-2 font-serif text-xl leading-tight text-balance text-white italic sm:text-2xl md:text-3xl lg:text-4xl">
            Uy tín là nền tảng cho mọi hoạt động của chúng tôi.
          </p>
        </div>

        <div className="xs:pt-12 flex flex-1 items-start justify-center pt-10 lg:py-10">
          <p className="xs:w-9/10 mx-auto rounded-lg border-l-4 border-amber-500 bg-[#0a1128]/70 p-4 text-left text-lg leading-loose font-medium text-pretty text-white backdrop-blur-lg sm:text-center sm:text-xl sm:tracking-tighter md:max-w-125 md:text-2xl">
            Với đội ngũ luật sư dày dạn kinh nghiệm và am hiểu sâu sắc thực
            tiễn. Chúng tôi cam kết mang lại giải pháp pháp lý tối ưu và bảo vệ
            quyền lợi hợp pháp cho khách hàng.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 md:gap-5">
          <Link
            href="/contact"
            className="group xs:w-9/10 flex w-full items-center justify-center gap-2 rounded-sm bg-amber-600 py-3 text-sm font-bold tracking-widest text-white uppercase transition-all hover:bg-amber-500 sm:text-base md:w-3/5 lg:w-3/7"
          >
            <p>Liên Hệ Luật Sư</p>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Wrapper>
    </section>
  );
}
