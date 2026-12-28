import Image from "next/image";
import { profile } from "@/data/profile";
import AskBox from "@/components/AskBox";

export default function Hero() {
  return (
    <section className="bg-udem-blue text-white">
      <div className="grid md:grid-cols-[minmax(0,1fr)_40%]">
        <div className="px-4 py-10 md:py-16 md:pr-10 xl:pl-[calc((100vw-72rem)/2+1rem)]">
          <div className="flex items-center gap-4">
            <Image
              src="/profile.jpeg"
              alt=""
              width={128}
              height={128}
              className="h-16 w-16 rounded-xl object-cover object-[center_15%] md:hidden"
            />
            <p className="text-white/90">
              Gabriel Ferreira, {profile.location}
              <br />
              {profile.availability}
            </p>
          </div>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight lg:text-[52px]">
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{profile.pitch}</p>
          <div className="mt-8 max-w-xl">
            <AskBox />
          </div>
        </div>
        <div className="relative hidden md:block">
          <Image
            src="/profile.jpeg"
            alt="Portrait de Gabriel Ferreira"
            fill
            priority
            sizes="40vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
