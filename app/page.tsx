"use client";

import { useEffect, useRef, useState } from "react";
import BorderGlow from "../components/BorderGlow";
import DarkVeil from "../components/DarkVeil";

const works = [
  {
    title: "未来感科技品牌 AI 主视觉探索",
    description:
      "使用 AIGC 工具展示品牌定位、视觉风格、主视觉、包装/社媒延展。",
    image: "/work-1.png",
  },
  {
    title: "虚拟数字代言人形象设计",
    description: "探索 AI 角色设定、人物风格统一和视觉包装。",
    image: "/work-2.png",
  },
  {
    title: "产品营销场景 AI 视觉生成",
    description:
      "结合 AI 图像生成能力，展示产品卖点、场景图、主图、详情页、营销海报。",
    image: "/work-3.png",
  },
];

const projectImageGroups = [
  {
    title: "未来感科技品牌 AI 主视觉探索",
    description:
      "围绕品牌调性进行视觉探索，呈现统一的色彩、构图与商业主视觉风格。",
    images: Array.from({ length: 6 }, (_, index) => ({
      src: `/work-${index + 4}.png`,
      title: `未来感科技品牌 AI 主视觉探索 ${index + 1}`,
    })),
  },
  {
    title: "虚拟数字代言人形象设计",
    description:
      "通过 AI 生成虚拟人物形象，延展品牌代言人、海报与社交媒体视觉。",
    images: Array.from({ length: 4 }, (_, index) => ({
      src: `/work-${index + 10}.png`,
      title: `虚拟数字代言人形象设计 ${index + 1}`,
    })),
  },
  {
    title: "产品营销场景 AI 视觉生成",
    description:
      "结合产品特点与消费场景，生成更具吸引力的电商主图和营销视觉。",
    images: Array.from({ length: 5 }, (_, index) => ({
      src: `/work-${index + 14}.png`,
      title: `产品营销场景 AI 视觉生成 ${index + 1}`,
    })),
  },
];

export default function Home() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    let context: { revert: () => void } | undefined;

    const setupMotion = async () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion || !rootRef.current) {
        return;
      }

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        const opening = gsap.timeline({
          defaults: {
            ease: "expo.out",
          },
        });

        opening
          .set(".opening-mask", {
            scaleY: 1,
            transformOrigin: "top",
          })
          .set(".site-header", {
            y: -80,
            autoAlpha: 0,
          })
          .set(".hero-kicker, .hero-copy, .hero-actions, .hero-stat", {
            y: 42,
            autoAlpha: 0,
          })
          .set(".hero-title-line > span", {
            yPercent: 125,
            scaleY: 0.52,
            filter: "blur(12px)",
            transformOrigin: "bottom",
          })
          .set(".hero-visual-card", {
            y: 120,
            rotate: -8,
            scale: 0.82,
            autoAlpha: 0,
            filter: "blur(14px)",
          })
          .to(".opening-mask", {
            scaleY: 0,
            duration: 1.35,
            ease: "power4.inOut",
          })
          .to(
            ".site-header",
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
            },
            "-=0.75"
          )
          .to(
            ".hero-kicker",
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.05,
            },
            "-=0.55"
          )
          .to(
            ".hero-title-line > span",
            {
              yPercent: 0,
              scaleY: 1,
              filter: "blur(0px)",
              duration: 1.55,
              stagger: 0.16,
            },
            "-=0.65"
          )
          .to(
            ".hero-copy, .hero-actions",
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.15,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.8"
          )
          .to(
            ".hero-stat",
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.75"
          )
          .to(
            ".hero-visual-card",
            {
              y: 0,
              rotate: 0,
              scale: 1,
              autoAlpha: 1,
              filter: "blur(0px)",
              duration: 1.35,
              stagger: 0.14,
              ease: "expo.out",
            },
            "-=1.2"
          );

        gsap.utils.toArray<HTMLElement>(".motion-section").forEach((section) => {
          const getScopedElements = (selector: string) =>
            Array.from(section.querySelectorAll<HTMLElement>(selector)).filter(
              (element) => element.closest(".motion-section") === section
            );

          const title = getScopedElements(".motion-title")[0];
          const cards = getScopedElements(".motion-card");
          const media = getScopedElements(".reveal-media");

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              once: true,
            },
            defaults: {
              ease: "expo.out",
            },
          });

          if (title) {
            timeline.from(title, {
              y: 130,
              scale: 0.84,
              autoAlpha: 0,
              clipPath: "inset(0 0 100% 0)",
              duration: 1.25,
              clearProps: "clipPath,transform,opacity,visibility",
            });
          }

          if (cards.length) {
            timeline.from(
              cards,
              {
                y: 95,
                scale: 0.94,
                autoAlpha: 0,
                filter: "blur(10px)",
                duration: 1.1,
                stagger: 0.12,
                clearProps: "filter,transform,opacity,visibility",
              },
              "-=0.55"
            );
          }

          if (media.length) {
            timeline.from(
              media,
              {
                clipPath: "inset(0 0 100% 0)",
                duration: 1.15,
                stagger: 0.08,
                clearProps: "clipPath",
              },
              "-=1"
            );
          }
        });

        gsap.utils
          .toArray<HTMLElement>(".parallax-media img")
          .forEach((image) => {
            const trigger = image.closest(".parallax-media");

            if (!trigger) {
              return;
            }

            gsap.fromTo(
              image,
              {
                yPercent: -7,
                scale: 1.08,
              },
              {
                yPercent: 7,
                scale: 1.03,
                ease: "none",
                scrollTrigger: {
                  trigger,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.9,
                },
              }
            );
          });
      }, rootRef);
    };

    void setupMotion();

    return () => {
      context?.revert();
    };
  }, []);

  useEffect(() => {
    const closePreview = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewImage(null);
      }
    };

    window.addEventListener("keydown", closePreview);

    return () => {
      window.removeEventListener("keydown", closePreview);
    };
  }, []);

  return (
    <main
      ref={rootRef}
      className="relative min-h-screen overflow-hidden bg-black/30 text-white"
    >
      <div className="opening-mask" />

      <div className="fixed inset-0 -z-10">
        <DarkVeil />
      </div>

      <header className="site-header fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-widest text-white">
            AIGC
          </a>

          <div className="flex gap-6 text-sm text-gray-300">
            <a href="#" className="hover:text-cyan-300">
              首页
            </a>
            <a href="#works" className="hover:text-cyan-300">
              作品
            </a>
            <a href="#services" className="hover:text-cyan-300">
              能力
            </a>
            <a href="#about" className="hover:text-cyan-300">
              关于我
            </a>
          </div>
        </nav>
      </header>

      <section className="relative z-10 isolate flex min-h-screen items-center overflow-hidden px-6 pt-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 py-20 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="hero-kicker mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-cyan-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
              AIGC Visual Portfolio
            </div>

            <h1 className="max-w-5xl text-5xl font-black leading-[0.95] tracking-[-0.06em] text-white md:text-7xl lg:text-8xl">
              <span className="hero-title-line">
                <span>AI 视觉创作，</span>
              </span>
              <span className="hero-title-line">
                <span className="bg-gradient-to-r from-cyan-200 via-white to-violet-300 bg-clip-text text-transparent">
                  让品牌画面更有未来感。
                </span>
              </span>
            </h1>

            <p className="hero-copy mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              我专注于 AIGC 商业视觉创作，结合品牌调性、产品卖点与生成式 AI
              工具，完成品牌主视觉、虚拟数字代言人、电商营销图和社交媒体视觉内容。
            </p>

            <div className="hero-actions mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#works"
                className="rounded-full bg-cyan-300 px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_32px_rgba(103,232,249,0.32)] transition hover:-translate-y-0.5 hover:bg-cyan-200"
              >
                查看精选作品
              </a>
              <a
                href="#services"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-200"
              >
                了解服务能力
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
              <div className="hero-stat">
                <p className="text-2xl font-bold text-white">18+</p>
                <p className="mt-1 text-xs leading-5 text-white/45">
                  AI 视觉作品展示
                </p>
              </div>
              <div className="hero-stat">
                <p className="text-2xl font-bold text-white">3</p>
                <p className="mt-1 text-xs leading-5 text-white/45">
                  核心创作方向
                </p>
              </div>
              <div className="hero-stat">
                <p className="text-2xl font-bold text-white">AIGC</p>
                <p className="mt-1 text-xs leading-5 text-white/45">
                  品牌视觉 / 电商 / 角色
                </p>
              </div>
            </div>
          </div>

          <div className="relative hidden min-h-[560px] lg:block">
            <div className="hero-visual-card hero-card-float-one absolute left-8 top-4 h-72 w-56 overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur">
              <img
                src="/work-1.png"
                alt="未来感科技品牌 AI 主视觉探索"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="hero-visual-card hero-card-float-two absolute right-2 top-24 h-80 w-60 overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-2 shadow-[0_0_60px_rgba(34,211,238,0.18)] backdrop-blur">
              <img
                src="/work-2.png"
                alt="虚拟数字代言人形象设计"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="hero-visual-card hero-card-float-three absolute bottom-10 left-20 h-72 w-64 overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur">
              <img
                src="/work-3.png"
                alt="产品营销场景 AI 视觉生成"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="hero-visual-card absolute bottom-0 right-8 rounded-3xl border border-white/10 bg-black/50 p-5 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">
                Featured Works
              </p>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-white/65">
                品牌主视觉、虚拟人物、电商产品图的 AI 视觉探索。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="motion-section relative z-10 mx-auto max-w-5xl px-6">
        <BorderGlow
          className="motion-card mt-12"
          backgroundColor="rgba(255,255,255,0.06)"
          borderRadius={24}
          glowColor="185 100 75"
          colors={["#67e8f9", "#a78bfa", "#f472b6"]}
          fillOpacity={0.35}
        >
          <div className="rounded-3xl p-6 backdrop-blur md:p-8">
            <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
              PROJECT DETAILS
            </p>

            <h3 className="motion-title mt-3 text-2xl font-bold text-white">
              Lumora AI 香氛品牌视觉系列
            </h3>

            <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base md:leading-8">
              本组作品以虚拟香氛品牌 Lumora
              为核心，围绕“月光、银色、轻盈、梦幻”的视觉关键词，使用 AIGC
              工具完成产品主视觉、品牌代言人形象和电商营销图的整体创作。
              作品重点展示 AI
              在品牌视觉构建、产品氛围塑造和商业海报延展中的应用能力。
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                "01 未来感科技品牌 AI 主视觉探索",
                "02 虚拟数字代言人形象设计",
                "03 产品营销场景 AI 视觉生成",
              ].map((title, index) => (
                <div
                  key={title}
                  className="motion-card rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur"
                >
                  <h4 className="text-lg font-semibold text-white">{title}</h4>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {index === 0 &&
                      "该项目围绕品牌主视觉系统展开，通过 AI 图像生成探索品牌在不同传播场景下的视觉表达。整体画面注重色彩统一、构图节奏与商业识别度，帮助品牌建立更鲜明、更具传播力的视觉形象。"}
                    {index === 1 &&
                      "该项目以虚拟人物形象为核心，结合品牌气质、角色设定与应用场景，打造具有记忆点的数字代言人视觉。通过人物造型、服装风格、表情姿态和场景氛围的统一设计，增强品牌内容的故事感与识别度。"}
                    {index === 2 &&
                      "该项目面向电商展示与营销转化场景，围绕产品卖点进行视觉创意生成。通过场景化构图、材质表现和氛围塑造，让产品在页面中更突出，同时提升主图、详情页和推广物料的视觉吸引力。"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </BorderGlow>
      </section>

      <section
        id="works"
        className="motion-section relative z-10 mx-auto max-w-5xl px-6 py-20"
      >
        <h2 className="motion-title text-3xl font-bold">作品模块</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {works.map((work) => (
            <BorderGlow
              key={work.title}
              className="motion-card"
              backgroundColor="rgba(255,255,255,0.06)"
              borderRadius={24}
              glowColor="185 100 75"
              colors={["#67e8f9", "#a78bfa", "#f472b6"]}
              fillOpacity={0.3}
            >
              <button
                type="button"
                onClick={() =>
                  setPreviewImage({
                    src: work.image,
                    title: work.title,
                  })
                }
                className="group w-full overflow-hidden rounded-3xl text-left backdrop-blur transition hover:-translate-y-1"
              >
                <div className="reveal-media parallax-media relative overflow-hidden rounded-t-3xl">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/45 group-hover:opacity-100">
                    <span className="rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm text-white backdrop-blur">
                      点击查看大图
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold">{work.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {work.description}
                  </p>
                </div>
              </button>
            </BorderGlow>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white">更多项目图片</h3>

          <div className="mt-8 space-y-12">
            {projectImageGroups.map((group) => (
              <div key={group.title} className="motion-section">
                <h4 className="motion-title text-xl font-semibold text-white">
                  {group.title}
                </h4>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-white/60">
                  {group.description}
                </p>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.images.map((image) => (
                    <BorderGlow
                      key={image.src}
                      className="motion-card"
                      backgroundColor="rgba(255,255,255,0.06)"
                      borderRadius={24}
                      glowColor="185 100 75"
                      colors={["#67e8f9", "#a78bfa", "#f472b6"]}
                      fillOpacity={0.25}
                    >
                      <button
                        type="button"
                        onClick={() => setPreviewImage(image)}
                        className="group w-full overflow-hidden rounded-3xl backdrop-blur transition hover:-translate-y-1"
                      >
                        <div className="reveal-media parallax-media relative overflow-hidden rounded-3xl">
                          <img
                            src={image.src}
                            alt={image.title}
                            className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                          />

                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/45 group-hover:opacity-100">
                            <span className="rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm text-white backdrop-blur">
                              点击查看大图
                            </span>
                          </div>
                        </div>
                      </button>
                    </BorderGlow>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="services"
        className="motion-section relative z-10 mx-auto max-w-5xl px-6 py-20"
      >
        <h2 className="motion-title text-3xl font-bold">我可以做什么</h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            {
              title: "AI 视觉设计",
              desc: "品牌海报、电商主图、社媒配图、产品氛围图",
            },
            {
              title: "AI 角色与风格设定",
              desc: "虚拟代言人、统一视觉风格、人物形象设定",
            },
            {
              title: "AI 电商内容生成",
              desc: "产品卖点图、详情页视觉、营销海报、场景图",
            },
          ].map((item) => (
            <BorderGlow
              key={item.title}
              className="motion-card"
              backgroundColor="rgba(255,255,255,0.06)"
              borderRadius={16}
              glowColor="185 100 75"
              colors={["#67e8f9", "#a78bfa", "#f472b6"]}
              fillOpacity={0.25}
            >
              <div className="rounded-2xl p-5 backdrop-blur">
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {item.desc}
                </p>
              </div>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="motion-section relative z-10 mx-auto max-w-5xl px-6 py-20"
      >
        <h2 className="motion-title text-3xl font-bold">关于我</h2>
        <p className="motion-card mt-6 max-w-2xl leading-8 text-gray-300">
          我是一名正在成长中的 AIGC 视觉创作者，关注 AI
          图像生成、品牌视觉、电商内容和数字营销设计。
          希望通过作品集展示我的视觉审美、创意执行力和对 AI
          工具的应用能力。
        </p>
      </section>

      <section className="motion-section relative z-10 mx-auto max-w-5xl px-6 py-20">
        <BorderGlow
          className="motion-card"
          backgroundColor="rgba(34,211,238,0.1)"
          borderRadius={24}
          glowColor="185 100 75"
          colors={["#22d3ee", "#a78bfa", "#f472b6"]}
          fillOpacity={0.35}
          animated
        >
          <div className="rounded-3xl p-8 backdrop-blur md:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Contact
            </p>
            <h2 className="motion-title mt-4 text-3xl font-bold">
              一起合作创作更多 AI 作品
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-gray-300">
              如果你对 AI
              视觉设计、品牌概念图、电商产品图或虚拟形象创作感兴趣，欢迎联系我一起交流或合作。
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-200">
              <span className="rounded-full border border-white/10 bg-black/30 px-5 py-3">
                微信：_66Tuesday6
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-5 py-3">
                邮箱：536157706@qq.com
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-5 py-3">
                电话：18825935424
              </span>
            </div>
          </div>
        </BorderGlow>
      </section>

      {previewImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-sm text-white backdrop-blur transition hover:bg-white hover:text-black"
            >
              关闭
            </button>

            <img
              src={previewImage.src}
              alt={previewImage.title}
              className="mx-auto max-h-[82vh] w-auto max-w-full rounded-3xl object-contain shadow-2xl"
            />

            <p className="mt-4 text-center text-sm text-white/70">
              {previewImage.title}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}