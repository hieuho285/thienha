import AttorneyTab from "@/app/(home)/about/components/attorney-tab";
import HistoryTab from "@/app/(home)/about/components/history-tab";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wrapper } from "@/components/wrapper";
import { cn } from "@/lib/utils";
import { History, Users2 } from "lucide-react";

export const metadata = {
  title: "Giới thiệu | Công ty luật Thiên Hà",
  description: "Tìm hiểu về lịch sử và đội ngũ của công ty luật Thiên Hà",
};

export default function AboutPage() {
  return (
    <section className="flex min-h-screen flex-col bg-linear-to-b from-slate-950 to-slate-900 pt-20 pb-20 sm:px-6 md:px-4 lg:px-20">
      <Wrapper>
        <Tabs
          className="h-full w-full flex-1 gap-0 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl"
          defaultValue="history"
        >
          <TabsList className="h-15 w-full rounded-none rounded-t-3xl border-b border-slate-800 bg-slate-900 p-0 text-white">
            <TabsTrigger
              className={cn(
                "gap-3 rounded-none text-[10px] font-bold tracking-widest text-white uppercase transition-all md:text-base",
                "data-[state=active]: data-[state=active]:bg-slate-100 data-[state=active]:text-slate-900",
              )}
              value="history"
            >
              <History size={18} className="hidden md:block" />
              Lịch sử hình thành
            </TabsTrigger>
            <TabsTrigger
              className={cn(
                "gap-3 rounded-none text-[10px] font-bold tracking-widest text-white uppercase transition-all md:text-base",
                "data-[state=active]: data-[state=active]:bg-slate-100 data-[state=active]:text-slate-900",
              )}
              value="attorney"
            >
              <Users2 size={18} className="hidden md:block" />
              Đội ngũ luật sư
            </TabsTrigger>
          </TabsList>

          <HistoryTab />
          <AttorneyTab />
        </Tabs>
      </Wrapper>
    </section>
  );
}
