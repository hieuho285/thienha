import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";

export default function AttorneyTab() {
  const attorneys = [
    {
      name: "LS. Lê Thị Trà My",
      role: "Tổng giám đốc",
      exp: "30 năm kinh nghiệm",
      specialty: "Luật sư",
      img: "/images/attorneys/tra_my.jpeg",
    },
    {
      name: "LS. Nguyễn Hoài Nam",
      role: "Phó giám đốc",
      exp: "20 năm kinh nghiệm",
      specialty: "Luật sư",
      img: "/images/attorneys/hoai_nam.jpeg",
    },
    {
      name: "LS. Lê Hoàng Long",
      role: "Cộng sự",
      exp: "12 năm kinh nghiệm",
      specialty: "Luật sư",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "LS. Phạm Thu Hà",
      role: "Cố vấn pháp lý",
      exp: "15 năm kinh nghiệm",
      specialty: "Luật dân sự & Đất đai",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    },
  ];

  return (
    <TabsContent value="attorney" className="h-full p-2 pt-5 md:p-4">
      <div className="animate-in fade-in slide-in-from-left flex h-full w-full flex-col justify-between gap-2 duration-500">
        <div className="flex h-full flex-1 flex-col md:gap-4">
          <h1 className="text-lg text-slate-200 md:text-3xl">
            Ban lãnh đạo và đội ngũ luật sư
          </h1>

          <div className="mt-4 grid max-h-100 grid-cols-1 place-items-center items-center gap-8 overflow-y-auto lg:grid-cols-2">
            {attorneys.map((a) => (
              <Card
                key={a.img}
                className="w-full max-w-sm rounded-2xl border border-slate-700 bg-slate-800 p-4 shadow-lg transition-all"
              >
                <CardContent className="flex items-center gap-4 p-0 md:px-6 md:py-5">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={a.img} alt={a.name} />
                    <AvatarFallback>{a.name}</AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                      <h4 className="text-base font-bold text-white md:text-xl">
                        {a.name}
                      </h4>
                      <p className="text-xs font-bold tracking-wider text-amber-700 uppercase md:text-sm">
                        {a.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <p className="text-center text-base text-slate-200">
          Và hơn 50 luật sư cộng sự cùng các chuyên viên pháp lý tài năng
          khác...
        </p>
      </div>
    </TabsContent>
  );
}
