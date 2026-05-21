import { Bot, Keyboard } from "grammy";
import * as dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const bot = new Bot(process.env.BOT_TOKEN!);

const CAT_FACTS_URL = "https://catfact.ninja/fact";
const CAT_IMAGE_URL = "https://api.thecatapi.com/v1/images/search";

const keyboard = new Keyboard()
  .text("🐾 Факт").text("📸 Фото")
  .row()
  .text("🐱 Фото + факт")
  .resized();

async function translateToUkrainian(text: string): Promise<string> {
  const response = await axios.get("https://api.mymemory.translated.net/get", {
    params: {
      q: text,
      langpair: "en|uk",
    },
  });
  return response.data.responseData.translatedText;
}

async function getCatFact(): Promise<string> {
  const response = await axios.get(CAT_FACTS_URL);
  const fact = response.data.fact;
  try {
    return await translateToUkrainian(fact);
  } catch {
    return fact;
  }
}

async function getCatImage(): Promise<string> {
  const response = await axios.get(CAT_IMAGE_URL);
  return response.data[0].url;
}

bot.command("start", (ctx) =>
  ctx.reply("Привіт! Я бот про котів 🐱", { reply_markup: keyboard })
);

bot.hears("🐾 Факт", async (ctx) => {
  const fact = await getCatFact();
  await ctx.reply(`🐾 ${fact}`);
});

bot.hears("📸 Фото", async (ctx) => {
  const imageUrl = await getCatImage();
  await ctx.replyWithPhoto(imageUrl);
});

bot.hears("🐱 Фото + факт", async (ctx) => {
  const [imageUrl, fact] = await Promise.all([getCatImage(), getCatFact()]);
  await ctx.replyWithPhoto(imageUrl, { caption: `🐾 ${fact}` });
});

bot.start();