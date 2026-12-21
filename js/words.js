// category ကို Noun / Verb / Adjective / Location / Conjunction စသဖြင့် သတ်မှတ်နိုင်ပါတယ်။
const koreanWords = [
  { id: 1, korean: "사요", burmese: "ဝယ်သည်", category: "Verb", example: "저는 책을 사요." },
  { id: 2, korean: "의자", burmese: "ကုလားထိုင်", category: "Noun", example: "의자가 있어요." },
  { id: 3, korean: "여권", burmese: "နိုင်ငံကူးလက်မှတ်", category: "Noun", example: "여권도 있어요." },
  { id: 4, korean: "이불", burmese: "စောင်", category: "Noun", example: "이불이 있어요." },
  { id: 5, korean: "열쇠", burmese: "သော့", category: "Noun", example: "열쇠하고 여권이 있어요." },
  { id: 6, korean: "위에", burmese: "အပေါ်မှာ", category: "Location", example: "책상 위에 있어요." },
  { id: 7, korean: "왔어요", burmese: "လာခဲ့တယ် / ရောက်လာခဲ့တယ်", category: "Verb", example: "친구가 왔어요." },
  { id: 8, korean: "그리고", burmese: "ပြီးတော့ / နှင့်", category: "Conjunction", example: "책 그리고 공책이 있어요." }
];

window.koreanWords = koreanWords;