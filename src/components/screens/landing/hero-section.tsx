"use client";
import { Button } from "@/components/themed-ui/button";
import { Input } from "@/components/themed-ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Handbag, Motorbike, Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const tabs = [
    { name: "Delivery", value: "delivery", icon: <Motorbike /> },
    { name: "Pickup", value: "pickup", icon: <Handbag /> },
  ];
  return (
    <section id="hero-sections" className="flex bg-primary overflow-hidden">
      <div className="flex flex-col max-w-7xl mx-5 md:mx-36 lg:mx-40 justify-center items-start min-h-[600px]">
        <div className="flex flex-col gap-2 w-full">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Are you starving?
            </h1>
            <p className="text-white">
              Within a few clicks, find meals that are accessible near you.
            </p>
          </div>
          <Card className="w-full max-w-3xl shadow-none">
            <CardHeader className="px-8">
              <Tabs defaultValue={tabs[0].value} className="max-w-xs w-full">
                <TabsList className="p-0 h-auto bg-background gap-1">
                  {tabs.map((tab) => (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className="data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary text-slate-800"
                    >
                      <code className="flex items-center gap-1 text-base font-semibold [&>svg]:h-4 [&>svg]:w-4">
                        {tab.icon} {tab.name}
                      </code>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </CardHeader>
            <Separator className="text-slate-300 shadow-sm" />
            <CardContent className="mt-2 flex flex-col md:flex-row gap-2 px-8">
              <Input
                startContent={
                  <Search className="h-5 w-5 text-muted-foreground" />
                }
                size="lg"
                variant="flat"
                type="text"
                placeholder="What do you like to eat today?"
                className="text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    router.push(`?query=${searchQuery}#list-meals`);
                  }
                }}
              />
              <Button
                startContent={<Search />}
                size="lg"
                variant={"flat"}
                color="secondary"
                className="bg-linear-to-r from-[#FF7A7A] to-[#F65900] px-10 text-base font-semibold"
                onClick={() => {
                  router.push(`?query=${searchQuery}#list-meals`);
                }}
              >
                Find Meal
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="hidden md:flex justify-start items-end">
        <Image
          className="h-[400px] w-auto max-w-full transform translate-y-10"
          alt="Image"
          src="/hero-image.png"
          width={774}
          height={528}
        />
      </div>
    </section>
  );
}
