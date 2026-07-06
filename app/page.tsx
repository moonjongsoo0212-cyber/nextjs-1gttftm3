"use client";

import Image from "next/image";
import { useState } from "react";

const characters = [
  {
    name: "아빠",
    role: "정신적 지주",
    image: "/characters/dad.png",
    description:
      "가족의 든든한 버팀목. 엄격하지만 아이들을 너무 사랑하고, 엉뚱한 행동으로 집안에 활기를 준다.",
    tags: ["든든함", "엄격함", "엉뚱함", "앞머리 한 가닥"],
    bible: ["애들의 정신적인 지주", "가족의 버팀목", "가끔 엉뚱한 행동"],
  },
  {
    name: "엄마",
    role: "현실적 운영자",
    image: "/characters/mom.png",
    description:
      "표현은 까칠하지만 사랑이 깊다. 완벽주의자 같지만 빈틈이 있고, 더위에 매우 강하다.",
    tags: ["까칠한 사랑", "완벽주의", "에어컨 엄격"],
    bible: ["더위를 거의 안 탐", "에어컨에 엄격함", "실수 인정이 어려움"],
  },
  {
    name: "준성",
    role: "첫째 / 초4",
    image: "/characters/joonseong.png",
    description:
      "한국역사, 33큐브, 피아노, PPT를 좋아한다. 책임감 있지만 가끔 이상한 논리로 우긴다.",
    tags: ["책임감", "역사", "33큐브", "논리 우김"],
    bible: ["듬직한 맏이", "동생을 사랑하지만 질투심도 있음", "논리로 우김"],
  },
  {
    name: "준하",
    role: "둘째 / 초3",
    image: "/characters/junha.png",
    description:
      "자기 물건에 애착이 강한 장난꾸러기. 혼나면 안 운 척하고, 가끔 철학적인 말을 한다.",
    tags: ["장난꾸러기", "안 운 척", "철학자 모드"],
    bible: ["혼나면 눈물이 끄렁끄렁", "안 운 척함", "혼나는 중 딴짓"],
  },
  {
    name: "유주",
    role: "막내 / 초1",
    image: "/characters/yuju.png",
    description:
      "귀여움의 끝판왕. 똑부러지고 배려심이 많다. 아빠 걱정을 많이 하고 오빠들에게는 당당하다.",
    tags: ["귀여움", "배려심", "아빠 사랑"],
    bible: ["울 때 얼굴이 찡그려짐", "가족을 걱정해서 움", "아빠에게 로션 발라줌"],
  },
];

const storyboard = [
  "1컷: 평범한 가족 일상이 시작된다.",
  "2컷: 작은 갈등이나 오해가 생긴다.",
  "3컷: 한 캐릭터가 자기다운 반응을 보인다.",
  "4컷: 상황이 조금 더 엉뚱해진다.",
  "5컷: 가족들이 각자 다른 방식으로 반응한다.",
  "6컷: 잠깐의 정적 또는 어색한 순간이 생긴다.",
  "7컷: 누군가 예상 밖의 한마디를 한다.",
  "8컷: 잔잔하지만 피식 웃기는 반전으로 끝난다.",
];

export default function Home() {
  const [selected, setSelected] = useState(characters[0]);
  const [memory, setMemory] = useState("");
  const [showStoryboard, setShowStoryboard] = useState(false);

  return (
    <main className="min-h-screen bg-[#fff7e8] text-neutral-900">
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10 text-center">
          <div className="mb-5 inline-block rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-bold shadow-[3px_3px_0px_#000]">
            AI Family Webtoon Studio
          </div>

          <h1 className="mb-5 text-5xl font-black md:text-7xl">
            Moon&apos;s Family Studio
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-neutral-700">
            가족의 추억을 기록하고, Moon Family Style 웹툰으로 연출하는
            우리 가족 전용 스튜디오입니다.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <section className="rounded-3xl border-2 border-black bg-white p-6 shadow-[6px_6px_0px_#000]">
            <h2 className="mb-5 text-2xl font-black">🎭 Character Lab</h2>

            <div className="space-y-3">
              {characters.map((character) => (
                <button
                  key={character.name}
                  onClick={() => setSelected(character)}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 border-black p-3 text-left ${
                    selected.name === character.name
                      ? "bg-[#facc15]"
                      : "bg-[#fffdf7]"
                  }`}
                >
                  <div className="h-16 w-16 overflow-hidden rounded-xl border-2 border-black bg-white">
                    <Image
                      src={character.image}
                      alt={character.name}
                      width={120}
                      height={120}
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-black">{character.name}</p>
                    <p className="text-sm font-bold text-neutral-600">
                      {character.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border-2 border-black bg-white p-6 shadow-[6px_6px_0px_#000]">
            <div className="grid gap-6 md:grid-cols-[220px_1fr]">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border-2 border-black bg-[#fffdf7] p-4">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="text-sm font-black text-neutral-500">
                  Master Character
                </p>
                <h2 className="mb-1 text-4xl font-black">{selected.name}</h2>
                <p className="mb-4 text-sm font-bold text-neutral-500">
                  {selected.role}
                </p>
                <p className="mb-4 leading-7 text-neutral-700">
                  {selected.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border-2 border-black bg-[#fff7e8] px-3 py-1 text-xs font-bold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border-2 border-black bg-[#fffdf7] p-5">
              <h3 className="mb-3 text-lg font-black">📖 Character Bible</h3>
              <ul className="space-y-2 text-sm leading-6 text-neutral-700">
                {selected.bible.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section className="mt-8 rounded-3xl border-2 border-black bg-white p-6 shadow-[6px_6px_0px_#000]">
          <h2 className="mb-3 text-2xl font-black">✍️ 오늘의 추억</h2>
          <p className="mb-4 text-sm leading-6 text-neutral-600">
            자세히 적을수록 더 가족다운 웹툰이 됩니다. 지금은 AI 연결 전이라
            임시 8컷 콘티가 생성됩니다.
          </p>

          <textarea
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
            placeholder="예: 오늘 저녁에 준하가 혼나는데 안 운 척하다가 눈물이 끄렁끄렁했고, 아빠가 말하는 중에 장난감을 보다가 또 혼났다..."
            className="min-h-40 w-full rounded-2xl border-2 border-black bg-[#fffdf7] p-4 text-sm outline-none"
          />

          <button
            onClick={() => setShowStoryboard(true)}
            className="mt-4 rounded-full border-2 border-black bg-black px-6 py-3 font-black text-white shadow-[4px_4px_0px_#facc15]"
          >
            8컷 콘티 미리보기 생성
          </button>
        </section>

        {showStoryboard && (
          <section className="mt-8 rounded-3xl border-2 border-black bg-[#facc15] p-6 shadow-[6px_6px_0px_#000]">
            <h2 className="mb-5 text-2xl font-black">🎬 임시 8컷 콘티</h2>

            <div className="grid gap-4 md:grid-cols-2">
              {storyboard.map((panel) => (
                <div
                  key={panel}
                  className="rounded-2xl border-2 border-black bg-white p-4 text-sm font-bold leading-7"
                >
                  {panel}
                </div>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}