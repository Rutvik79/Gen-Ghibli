import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function Hero() {
  return (
    <div className="w-full max-w-full overflow-hidden">
      <h1>Generate Images for your self and your family</h1>
      <Carousel>
        <CarouselContent>
          <CarouselItem className="basis-1/4">
            <img className="w-max-[400px]" src="/ryan1.jpg" alt="ryan1" />
          </CarouselItem>
          <CarouselItem className="basis-1/4">
            <img className="w-max-[400px]" src="/ryan2.jpg" alt="ryan2" />
          </CarouselItem>
          <CarouselItem className="basis-1/4">
            <img className="w-max-[400px]" src="/ryan3.jpg" alt="ryan3" />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
