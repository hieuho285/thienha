import CaseForm from "@/app/(home)/contact/components/case-form";
import { Wrapper } from "@/components/wrapper";
import { CONTACT_INFO } from "@/constants";

export const metadata = {
  title: "Liên hệ | Công ty luật Thiên Hà",
  description: "Liên hệ với chúng tôi để được tư vấn pháp lý chuyên nghiệp",
};

export default function ContactPage() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col overflow-hidden bg-linear-to-b from-slate-950 to-slate-900 pt-20 pb-20 sm:px-6 md:px-4 lg:px-20"
    >
      <Wrapper>
        <div className="absolute top-0 right-0 -mt-32 -mr-32 h-75 w-75 rounded-full bg-amber-600/10 blur-[80px] sm:-mt-48 sm:-mr-48 sm:h-100 sm:w-100 sm:blur-[100px] md:-mt-64 md:-mr-64 md:h-125 md:w-125 md:blur-[120px]" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-12 sm:gap-16 lg:flex-row lg:gap-20">
          <div className="lg:w-1/2">
            <h2 className="mb-6 font-serif text-3xl text-white italic sm:mb-8 sm:text-4xl md:text-5xl lg:text-6xl">
              Liên hệ với chúng tôi
            </h2>

            <div className="space-y-6 sm:space-y-8 md:space-y-10">
              {CONTACT_INFO.map((info, index) => (
                <div key={index} className="flex items-start gap-4 sm:gap-6">
                  <div className="shrink-0 rounded-xl bg-slate-900 p-3 text-amber-500 sm:rounded-2xl sm:p-4"></div>
                  <div>
                    <h4 className="mb-1 text-xs font-bold tracking-widest text-slate-400 uppercase sm:mb-2">
                      {info.label}
                    </h4>
                    <p className="text-lg leading-relaxed whitespace-pre-line text-white sm:text-xl md:text-2xl">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <CaseForm />
        </div>

        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-center font-serif text-3xl text-slate-900 italic sm:text-4xl md:text-5xl">
              Tìm đường đến Văn phòng
            </h2>
            <div className="mx-auto mb-12 h-1.5 w-24 rounded-full bg-amber-600"></div>
            <div className="h-96 overflow-hidden rounded-2xl bg-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6655.437215083721!2d-94.1369192!3d33.4826762!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3141a138623e0a51%3A0xe554c34102784d44!2zNTYgSGFpIELDoCBUcsawbmcsIFbEqW5oIE5pbmgsIEh14bq_LCBUaMOgbmggcGjhu5EgSHXhur8gNTQwMDAsIFZpZXRuYW0!5e0!3m2!1sen!2sus!4v1766541461650!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              ></iframe>
            </div>
          </div>
        </section>
      </Wrapper>
    </section>
  );
}
