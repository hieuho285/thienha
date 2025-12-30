import { TabsContent } from "@/components/ui/tabs";

export default function HistoryTab() {
  const milestones = [
    {
      year: "2005",
      event: "Thành lập văn phòng luật sư Thiên Hà tại TP. HCM với 3 cộng sự.",
    },
    {
      year: "2010",
      event:
        "Mở rộng quy mô, trở thành công ty luật hàng đầu trong lĩnh vực tranh tụng dân sự.",
    },
    {
      year: "2018",
      event:
        "Nhận giải thưởng 'Văn phòng Luật tiêu biểu của năm' từ Liên đoàn Luật sư.",
    },
  ];
  return (
    <TabsContent value="history" className="flex flex-col p-4 pt-5">
      <div className="animate-in flex-1 fade-in slide-in-from-left flex h-full w-full flex-col justify-between duration-500">
        <div className="flex flex-1 flex-col">
          <h1 className="mb-5 font-serif text-3xl text-slate-200 italic">
            Hành trình 22 năm phụng sự công lý
          </h1>
          <div className="relative flex flex-1 flex-col justify-center gap-3 overflow-y-auto before:absolute before:inset-1 before:left-2.75 before:w-0.5 before:bg-slate-100">
            {milestones.map((m, i) => (
              <div key={i} className="relative pl-10">
                <div className="absolute top-1 left-0 h-6 w-6 rounded-full border-4 border-white bg-amber-600 shadow-sm" />
                <span className="text-lg font-bold text-amber-600">
                  {m.year}
                </span>
                <p className="mt-1 leading-relaxed text-slate-200">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-amber-600 bg-slate-50 p-6 text-black italic">
          &quot;Lịch sử của chúng tôi không chỉ được viết bằng thời gian, mà bằng
          niềm tin của hàng ngàn khách hàng đã được bảo vệ thành công.&quot;
        </div>
      </div>
    </TabsContent>
  );
}
