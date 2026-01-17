import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { creditBenefits, features, testimonials } from "@/lib/data";
import { ArrowRight, Check, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-background mx-auto">
      <HeroSection />
      <FeaturesSection />
      <HowWorksANDPricingSection />
      <TestimonialsSection />
      <CTA />
    </div>
  );
}

function HowWorksANDPricingSection() {
  return (
    <section className="py-20 bg-muted/30 ">
      <div>
        <div className="text-center mb-16">
          <Badge className="bg-emerald-900/30 border-emerald-700/30 px-4 py-1 text-emerald-400 text-sm font-medium mb-4">
            Affordable Healthcare
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Consultation Packages
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the perfect consultation package that fits your healthcare
            needs
          </p>
        </div>

        <div className="px-12">
          {/*Pricing table */}
          <PricingTable />
          <HowWorksItems />
        </div>
      </div>
    </section>
  );
}

function PricingTable() {
  return;
}
function HowWorksItems() {
  return (
    <Card className="w-full max-w-sm md:max-w-md lg:max-w-lg bg-emerald-900/20 hover:bg-emerald-900/80 transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-white text-xl font-semibold flex items-center gap-2">
          <Stethoscope className="h-5 w-5 mr-2 text-emerald-400" />
          How Our Credit System Works
        </CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        <ul className="space-y-3">
          {creditBenefits.map((item, i) => (
            <HowWorksItem key={i} item={item} />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function HowWorksItem({ item }) {
  return (
    <li className="flex">
      <div className="mr-3 mt-1 bg-emerald-900/20 p-1 rounded-full w-fit h-fit">
        <Check className="h-6 w-6 text-emerald-400" />
      </div>
      <p
        className="text-muted-foreground"
        dangerouslySetInnerHTML={{ __html: item }}
      />
    </li>
  );
}

function CTA() {
  return (
    <section className="py-20 bg-muted/30 ">
      <div className="container mx-auto px-4">
        <Card className="bg-linear-to-r from-emerald-900/30 to-emerald-950/20 border border-emerald-800/20">
          <CardContent className="pt-8 md:p-12 lg:p-16 relative overflow-hidden">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to take control of your healthcare?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of users who have simplifies their healthcare
                journey with uor platfor.Get started today and eperience
                healthcare the way it should be
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-emerald-600 text-white hover:bg-emerald-700"
                  asChild
                >
                  <Link href="/sign-up">Sign up</Link>
                </Button>
                <Button
                  size="lg"
                  className="bg-emerald-600 text-white hover:bg-emerald-700"
                  asChild
                  variant="outline"
                >
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30 ">
      <div>
        <div className="text-center mb-16">
          <Badge className="bg-emerald-900/30 border-emerald-700/30 px-4 py-1 text-emerald-400 text-sm font-medium mb-4">
            Success Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our Users Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hear from patients and docters who use our platform
          </p>
        </div>

        <div className="grid px-12 grid-cols-1 items-center md:grid-cols-2 lg:grid-cols-3 gap-12">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.quote}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <Card className="w-full py-6 max-w-sm bg-emerald-900/20 hover:bg-emerald-900/80 transition-all duration-300">
      <CardContent className="text-muted-foreground">
        <div className="flex items-center gap-4 mb-3">
          <div className="mr-r mt-1 w-12 h-12  bg-emerald-900/20 p-1 rounded-full flex items-center justify-center ">
            <span className="text-emerald-400 font-bold">
              {testimonial.initials}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-white">{testimonial.name}</h4>
            <p className="text-muted-foreground text-sm">{testimonial.role}</p>
          </div>
        </div>
        <p className="text-muted-foreground">&quot;{testimonial.quote}&quot;</p>
      </CardContent>
    </Card>
  );
}
function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30 ">
      <div>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our platform makes healthcare accessible with just few clicks
          </p>
        </div>

        <div className="grid px-12 grid-cols-1 items-center md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }) {
  return (
    <Card className="w-full max-w-sm bg-emerald-900/20 hover:bg-emerald-900/80 transition-all duration-300">
      <CardHeader>
        <div className="bg-emerald-900/20 p-3 rounded-lg w-fit mb-4 ">
          {feature.icon}
        </div>
        <CardTitle className="text-white text-xl font-semibold">
          {feature.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        {feature.description}
      </CardContent>
    </Card>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="container mx-auto px-12 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge
              variant="outline"
              className="bg-emerald-900/30 border-emerald-700/50 px-4 py-2 text-emerald-400 text-sm font-medium"
            >
              Healthcare made simple{" "}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight">
              Connect with doctors <br />
              <span className="gradient-title">anytime, anywhere</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-md">
              Book appointments,consult via video, and manage your healthcare
              journey all in one secure platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Link href="/onboarding">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-emerald-600 text-white hover:bg-muted/90"
              >
                <Link href="/doctors">Find Doctors</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-100 lg:h-125 rounded-xl overflow-hidden">
            <Image
              src="/banner2.png"
              alt="Docter consultation"
              fill
              preload={true}
              className="object-contain md:pt-14"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
