import { PrismaClient, Dialect } from '@prisma/client';

const prisma = new PrismaClient();
const phrases = [
  { category: '通勤移動', mandarin: '我們在捷運站轉乘吧。', variants: [['𠊎兜在捷運站轉車啦。','ngaiˇ deuˊ caiˊ ciedˋ yunˇ zamˊ zonˊ caˊ la.'],['𠊎等在捷運站轉車啊。','ngaiˇ denˋ caiˊ ciedˋ rhunˇ zhamˊ zhonˋ chaˋ a.']] as string[][], sceneTitle: '從板南線換乘文湖線', sceneNote: '「轉車」是轉乘的生活說法，句尾加「啦」讓語氣更自然。' },
  { category: '日常生活', mandarin: '我叫外送，晚點一起吃。', variants: [['𠊎點外賣，暗晡正共下食。','ngaiˇ diamˊ ngoiˊ moi，amˋ buˊ zangˋ kiung haˊ siid.'],['𠊎喊外賣，暗晡正共下食。','ngaiˇ hemˊ ngoiˊ moi，amˋ buˋ zhangˋ kiung haˋ shid.']] as string[][], sceneTitle: '下班前先點好晚餐', sceneNote: '「共下」意思是一起；在海陸腔常聽到「喊外賣」。' },
  { category: '職場溝通', mandarin: '這個專案進度很順利。', variants: [['這隻專案進度當順利。','iaˋ giaˋ zhonˊ anˋ cinˋ duˊ dongˊ shun li.'],['這隻專案進度當順利。','liaˋ zhiaˋ zhonˋ nganˋ cinˋ tuˋ dongˋ shun li.']] as string[][], sceneTitle: '週會上更新專案進度', sceneNote: '「當」在客語裡常用來表達「很、非常」。' },
  { category: '週末提案', mandarin: '週末在家好好放鬆。', variants: [['禮拜暗在屋下好好放尞。','liˊ bai ngiˊ coiˊ vugˋ haˊ hoˋ hoˋ biongˋ liau.'],['禮拜暗在屋下好好放尞。','liˊ bai ngiˋ coiˊ vugˋ haˋ hoˋ hoˋ biongˇ liauˋ.']] as string[][], sceneTitle: '留一個下午給自己', sceneNote: '「放尞」有休息、放鬆的意思，尞讀作 liau。' },
];

async function main() {
  await prisma.phrase.deleteMany();
  for (const p of phrases) {
    for (const [i, dialect] of [Dialect.SIXIAN, Dialect.HAILU].entries()) {
      await prisma.phrase.create({ data: { category: p.category, mandarin: p.mandarin, hakka: p.variants[i][0], phonetic: p.variants[i][1], dialect, audioPath: `/audio/${dialect.toLowerCase()}/`, sceneTitle: p.sceneTitle, sceneNote: p.sceneNote } });
    }
  }
  await prisma.quizQuestion.deleteMany();
  const quizzes: [string, string[], string, string][] = [
    ['「當順利」最接近哪個意思？',['非常順利','有點困難','還沒開始'],'非常順利','「當」在這裡表示程度很高。'],
    ['「共下食」是什麼意思？',['一起吃','外帶回家','先吃一點'],'一起吃','「共下」就是一起。'],
    ['想說「週末放鬆」，可以用哪個詞？',['放尞','轉車','進度'],'放尞','「放尞」是休息放鬆的意思。'],
  ];
  for (const dialect of [Dialect.SIXIAN, Dialect.HAILU]) for (const [prompt, options, answer, note] of quizzes) await prisma.quizQuestion.create({ data: { prompt, options, answer, note, dialect } });
  await prisma.reward.deleteMany();
  await prisma.reward.createMany({ data: [
    { title: '通勤咖啡折價券', description: '指定門市中杯咖啡折抵 $30', cost: 80, icon: '☕' },
    { title: '客家花布小物折扣碼', description: '精選文創商品 9 折', cost: 150, icon: '🧵' },
    { title: '市集好食兌換券', description: '雙北客家市集限定小點心', cost: 220, icon: '🥮' },
  ] });
  await prisma.communityEvent.deleteMany();
  await prisma.communityEvent.createMany({ data: [
    { title: '台北下班客語角', location: '台北・大稻埕', dateLabel: '本週四 19:30', category: '同好揪團', description: '用一杯茶的時間，輕鬆聊聊今天的生活。' },
    { title: '客家生活節・春日小市', location: '新北・新莊廟街', dateLabel: '本週六 14:00', category: '市集活動', description: '音樂、手作與在地好味道，歡迎下班後來走走。' },
    { title: '城市山歌小夜曲', location: '台北・華山文創園區', dateLabel: '週日 18:30', category: '音樂演出', description: '新世代樂團把客家山歌唱進城市夜裡。' },
  ] });
  console.log('Seeded phrases, quizzes, rewards, and Taipei events.');
}

main().finally(() => prisma.$disconnect());
