"use client";

import Image from "next/image";
import { useState } from "react";

export default function FaqPage() {
  const faqItems = [
    {
      id: 1,
      question: "Your Question Title?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      id: 2,
      question: "Do eiusmod tempor incididunt?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      id: 3,
      question: "Cupidatat iusmod tempor incid idun?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      id: 4,
      question: "Excepteur sint occaecat cupidatat iusmod tempor incid idun?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      id: 5,
      question: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      id: 6,
      question: "Lorem ipsum dolor sit amet, consectetur?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
    {
      id: 7,
      question: "Duis aute irure dolor in reprehenderit in voluptate?",
      answer:
        "I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
    },
  ];

  const [openIds, setOpenIds] = useState([2, 3, 4]);
  const toggleItem = (id) => {
    setOpenIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  return (
    <main>
      <div className="relative">
        <Image
          src="/images/cover-about.jpg"
          width={1200}
          height={400}
          alt="Medical team"
          priority
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:h-105"
        />
        <div className="absolute inset-0 flex items-center px-5 sm:px-10 md:px-16 lg:px-24">
          <h1 className="font-quicksand text-3xl font-bold text-blue-900 sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h1>
        </div>
      </div>

      <section className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div className="order-2 w-full space-y-6 lg:order-1">
            <Image
              src="/images/faq-doctor.jpg"
              width={360}
              height={536}
              alt="Doctor ready to answer your questions"
              className="h-auto w-full rounded-3xl"
            />

            <div className="rounded-3xl bg-[#1a2856] p-6 text-white shadow-lg sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00b8b0] text-[#1a2856]">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold leading-tight text-white sm:text-xl">
                    Ask Us
                  </h2>
                  <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                    Quick contact form
                  </p>
                </div>
              </div>

              <form
                onSubmit={(event) => event.preventDefault()}
                className="mt-7 flex flex-col gap-4"
              >
                <label className="sr-only" htmlFor="faq-name">
                  Your name
                </label>
                <input
                  id="faq-name"
                  type="text"
                  required
                  placeholder="Your Name (*)"
                  className="h-11 w-full rounded-full border border-slate-300 bg-white px-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0]"
                />

                <label className="sr-only" htmlFor="faq-email">
                  Your email
                </label>
                <input
                  id="faq-email"
                  type="email"
                  required
                  placeholder="Your Email (*)"
                  className="h-11 w-full rounded-full border border-slate-300 bg-white px-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0]"
                />

                <label className="sr-only" htmlFor="faq-message">
                  Your message
                </label>
                <textarea
                  id="faq-message"
                  rows={5}
                  placeholder="Your Message"
                  className="w-full resize-y rounded-3xl border border-slate-300 bg-white p-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0]"
                />

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-[#00b8b0] px-7 py-3.5 text-sm font-semibold text-[#1a2856] transition-all hover:bg-[#00a39c] active:scale-95 sm:w-auto"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          <section
            aria-labelledby="faq-heading"
            className="order-1 min-w-0 lg:order-2"
          >
            <div className="mb-8">
              <h2
                id="faq-heading"
                className="font-quicksand text-3xl font-semibold leading-tight text-[#1a2856] sm:text-4xl lg:text-5xl"
              >
                Do you have any{" "}
                <span className="text-sky-500">Questions?</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
                Please read the questions below. If you cannot find your
                answer, send us your question and we will answer you as soon as
                possible.
              </p>
            </div>

            <div className="mb-6 inline-flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1a2856] text-[#00b8b0]">
                <span className="text-2xl font-bold leading-none" aria-hidden="true">
                  ?
                </span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-xl font-bold leading-tight text-[#00b8b0] sm:text-2xl">
                  F.A.Qs
                </h3>
                <p className="mt-1 text-xs font-normal text-gray-500 sm:text-sm">
                  Frequently asked questions
                </p>
              </div>
            </div>

            <div className="w-full space-y-4">
              {faqItems.map((item) => {
                const isOpen = openIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                      isOpen
                        ? "bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
                        : "border border-teal-200/80 bg-white hover:border-teal-400"
                    }`}
                  >
                    <button
                      id={`faq-question-${item.id}`}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium transition-colors sm:px-6 sm:text-base ${
                        isOpen
                          ? "bg-[#1a2856] text-white"
                          : "bg-white text-gray-500 hover:text-[#1a2856]"
                      }`}
                    >
                      <span>{item.question}</span>
                      <svg
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-white" : "text-gray-400"
                        }`}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 7.5l5 5 5-5"
                        />
                      </svg>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-answer-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-question-${item.id}`}
                        className="px-4 py-5 text-xs leading-relaxed text-gray-600 sm:px-6 sm:text-sm"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
