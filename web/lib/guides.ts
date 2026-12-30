// Guide articles for tomato growers. Written to answer the questions people type into search and into
// AI assistants: each opens with a short direct answer, then explains, then lists FAQs.
// Facts come from lib/diseases.ts and lib/site.ts so the guides never contradict the rest of the site.
// Have someone with agronomy training (e.g. the project guide) review before publishing changes.
import { diseases } from "./diseases";
import { evaluation, model } from "./site";

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  /** Page <h1> */
  title: string;
  /** <title> without the brand suffix; keep under ~55 characters */
  metaTitle: string;
  description: string;
  /** Direct answer shown first: the text search engines and AI assistants quote. */
  quickAnswer: string;
  /** ISO date of the last real content change */
  updated: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  related: string[];
}

const [early, late] = diseases;
const pct = (n: number) => `${n}%`;

export const guides: Guide[] = [
  {
    slug: "tomato-leaf-diseases",
    title: "Tomato leaf diseases: how to tell early blight, late blight and look-alikes apart",
    metaTitle: "Tomato Leaf Diseases: Identify Blight and Look-Alikes",
    description:
      "Tell early blight, late blight, Septoria leaf spot, bacterial spot and leaf mold apart by spot shape, colour, where they start on the plant and the weather behind them.",
    quickAnswer:
      "Look at where the spots start and what they look like. Early blight makes brown spots with target-like rings, starting on the oldest, lowest leaves. Late blight makes pale, water-soaked patches that turn brown-black on any leaf and can spread across a crop in days in cool, wet weather. Septoria leaf spot gives many small round spots with pale centres, bacterial spot gives small dark greasy-looking spots, and leaf mold shows pale patches on top with fuzzy olive growth underneath.",
    updated: "2026-12-30",
    sections: [
      {
        id: "where-to-look",
        heading: "Start with where the symptoms appear",
        paragraphs: ["Three quick checks narrow most tomato leaf problems down before you look at a single spot closely."],
        bullets: [
          "Which leaves? Spots on the oldest, lowest leaves first point to early blight or Septoria. Spots on young leaves and shoot tips as well point towards late blight.",
          "How fast? Early blight builds over weeks. Late blight can turn green leaves brown-black within days when the weather is cool and wet.",
          "Which side of the leaf? Turn it over in the morning. White fuzzy growth on the underside beside a lesion is a classic sign of late blight; velvety olive growth under a pale patch suggests leaf mold.",
        ],
      },
      {
        id: "compare",
        heading: "Five common tomato leaf problems side by side",
        table: {
          head: ["Problem", "Cause", "What the leaf looks like", "Weather that favours it", "Read by BlightScan?"],
          rows: [
            [early.name, `${early.pathogen} (fungus)`, "Brown spots with concentric rings and a yellow halo, oldest leaves first", `Warm and wet, about ${early.conditions[0].value}`, "Yes"],
            [late.name, `${late.pathogen} (water mould)`, "Pale, water-soaked patches turning brown-black with no rings; white fuzz underneath in humid weather", `Cool and wet, about ${late.conditions[0].value}`, "Yes"],
            ["Septoria leaf spot", "Septoria lycopersici (fungus)", "Many small round spots with dark edges and pale grey centres, often with tiny black dots inside; lower leaves first", "Warm, wet and humid", "No"],
            ["Bacterial spot", "Xanthomonas bacteria", "Small dark, water-soaked spots that can have a yellow halo; the centres may drop out", "Warm, wet, splashing rain", "No"],
            ["Leaf mold", "Passalora fulva (fungus)", "Pale green-yellow patches on the top; olive-green to brown velvety growth underneath", "Very humid, poor airflow, common under cover", "No"],
          ],
        },
      },
      {
        id: "why-hard",
        heading: "Why leaf diseases are easy to confuse",
        paragraphs: [
          "Several diseases can be on the same plant at once, old lesions look alike once they dry out, and sunscald, nutrient problems and spray burn can all leave brown patches. A photo of one clear leaf, taken close up in daylight, is far easier to read than a photo of the whole plant.",
          "That is also why photo-based tools are best treated as a second opinion. BlightScan only reports healthy, early blight or late blight, so a leaf with another problem can be mislabelled. Check the confidence score and any note it shows.",
        ],
      },
      {
        id: "next-steps",
        heading: "What to do once you have a likely answer",
        steps: [
          "Photograph one affected leaf, top and underside, in daylight.",
          "Remove and bag badly affected leaves; do not compost them.",
          "Check the plants around it, starting with the lowest leaves.",
          "Confirm the diagnosis with your local Krishi Vigyan Kendra (KVK) or agriculture extension officer before spraying.",
          "Read the treatment steps for the disease you suspect.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can I tell early blight from late blight on tomato leaves?",
        a: `Early blight makes brown spots with concentric, target-like rings and a yellow halo, mostly on the oldest, lowest leaves, and it advances slowly. Late blight makes pale, water-soaked patches that turn brown-black without rings, can start on any leaf, and spreads very quickly in cool, wet weather. White fuzzy growth under the leaf in humid conditions points to late blight.`,
      },
      {
        q: "What are the brown spots on my tomato leaves?",
        a: "Brown spots on tomato leaves are most often early blight, Septoria leaf spot or bacterial spot. Ringed target-like spots on old leaves suggest early blight; many small round spots with pale centres suggest Septoria; small dark greasy spots suggest bacterial spot. Late blight patches are larger, water-soaked and spread fast.",
      },
      {
        q: "Can more than one disease affect the same tomato plant?",
        a: "Yes. A plant can carry early blight on its lower leaves while Septoria or bacterial spot affects others, and a leaf already weakened by one disease is easier for another to infect. Treat what you confirm, and re-check the plant after a few days.",
      },
      {
        q: "Does BlightScan recognise Septoria leaf spot or bacterial spot?",
        a: "No. BlightScan reports only Healthy, Early Blight and Late Blight for tomato. A leaf with another disease can be mislabelled, so it shows a low confidence score and a note when the leaf looks like something else.",
      },
    ],
    related: ["tomato-blight-detection", "tomato-blight-treatment"],
  },

  {
    slug: "tomato-blight-treatment",
    title: "How to treat tomato blight: early and late blight, step by step",
    metaTitle: "How to Treat Tomato Blight (Early and Late Blight)",
    description:
      "What to do about early or late blight on tomatoes: remove infected leaves, change how you water, protect healthy plants before wet weather, and when to spray.",
    quickAnswer:
      "Early blight can be slowed: remove the affected lower leaves, keep foliage dry, mulch the soil and protect healthy leaves with a registered fungicide. Late blight cannot be cured once a leaf is infected, so remove and bag infected plants quickly and protect the neighbouring plants before wet weather. For both, confirm the diagnosis and check which products are registered for your state with your local KVK or extension officer.",
    updated: "2026-12-30",
    sections: [
      {
        id: "which-blight",
        heading: "First, work out which blight it is",
        paragraphs: [
          "The two blights need different urgency. Early blight is a slow, manageable disease. Late blight can destroy a crop in days, so a likely late blight result means acting the same day.",
          "Our guide to tomato leaf diseases shows how to tell them apart, and you can photograph a leaf with BlightScan for a first opinion.",
        ],
      },
      { id: "early-cultural", heading: "Early blight: cultural and organic steps", bullets: early.treatment_organic },
      { id: "early-chemical", heading: "Early blight: fungicide options", bullets: early.treatment_chemical },
      { id: "late-cultural", heading: "Late blight: cultural and organic steps", bullets: late.treatment_organic },
      { id: "late-chemical", heading: "Late blight: fungicide options", bullets: late.treatment_chemical },
      {
        id: "when-to-spray",
        heading: "When to spray",
        paragraphs: [
          "Protectant sprays work by coating healthy leaves before spores land, so timing matters more than the product. Spray ahead of forecast wet or humid spells rather than after the damage shows.",
          "Late blight needs cool, wet weather (about 10–25 °C with long spells of high humidity), while early blight prefers warm, wet weather (about 24–29 °C). The blight weather guide explains how to read a forecast for each.",
        ],
      },
      {
        id: "cultural",
        heading: "Habits that reduce both diseases",
        bullets: [...new Set([...early.prevention, ...late.prevention])],
      },
      {
        id: "avoid",
        heading: "Mistakes to avoid",
        bullets: [
          "Composting infected leaves or plants. The pathogens can survive and return next season.",
          "Working among wet plants, which carries spores from leaf to leaf.",
          "Spraying a fungicide meant for another disease. Registered products and rates differ by crop and disease.",
          "Going above the label rate or ignoring the pre-harvest interval.",
          "Treating on a photo result alone. Confirm with your KVK or extension officer, especially when confidence is low.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can tomato blight be cured?",
        a: "Not once a leaf is infected. Sprays protect healthy tissue and can slow early blight, but existing lesions do not heal. Late blight in particular cannot be cured, so the aim is to remove infected plants quickly and protect the rest of the crop.",
      },
      {
        q: "Should I pull out the whole plant?",
        a: "For widespread late blight, usually yes: remove and bag the plant, because it spreads fast and cannot be cured. For early blight caught early, removing the worst lower leaves and improving airflow and watering is often enough, but keep checking.",
      },
      {
        q: "Do copper sprays or biofungicides cure blight?",
        a: "No. Copper-based sprays and Bacillus subtilis biofungicides are protectants: they help guard healthy leaves before infection. They will not clear spots that are already there. Follow the product label.",
      },
      {
        q: "Which fungicide should I use for tomato blight in India?",
        a: "Registered products and rates differ by state and change over time, so ask your local Krishi Vigyan Kendra (KVK) or agriculture extension officer. Rotating between fungicide groups helps slow resistance, and the label rate and pre-harvest interval always apply.",
      },
    ],
    related: ["tomato-leaf-diseases", "blight-weather-forecast"],
  },

  {
    slug: "tomato-blight-detection",
    title: "Tomato blight detection from a photo: how it works and how to get a reliable result",
    metaTitle: "Tomato Blight Detection from a Photo: How It Works",
    description: `How AI detects early and late blight from a tomato leaf photo, how accurate it was in our tests (${pct(evaluation.lab.accuracy)} lab, ${pct(evaluation.field.accuracy)} field) and how to photograph a leaf.`,
    quickAnswer: `Photo-based blight detection compares your leaf photo with thousands of labelled examples and returns the most likely class with a confidence score. BlightScan reads one tomato leaf at a time as Healthy, Early Blight or Late Blight. In our tests it was right on ${pct(evaluation.lab.accuracy)} of ${evaluation.lab.n} clear lab photos but only ${pct(evaluation.field.accuracy)} of ${evaluation.field.n} busy field photos, so photograph one leaf on a plain background and treat the result as decision support, not a final diagnosis.`,
    updated: "2026-12-30",
    sections: [
      {
        id: "how-it-works",
        heading: "How photo-based blight detection works",
        steps: [
          "Your photo is resized and the leaf is centred, the same way the model's training images were prepared.",
          `A pretrained image model (${model.architecture}, trained on the PlantVillage dataset of ${model.datasetImages.toLocaleString("en-IN")} labelled leaf photos) scores the photo against ${model.modelClasses} crop and disease classes.`,
          "BlightScan keeps the three that matter for tomato blight: healthy, early blight and late blight, and reports the most likely one with its confidence.",
          "A colour-based step estimates how much of the leaf is affected, which sets the severity.",
        ],
        paragraphs: ["The model was pretrained by its author; BlightScan does not train its own model. The details are on the How It Works page."],
      },
      {
        id: "accuracy",
        heading: "How accurate is it?",
        paragraphs: [
          `On ${evaluation.lab.n} PlantVillage lab photos (one leaf, plain background) BlightScan was correct ${pct(evaluation.lab.accuracy)} of the time. On ${evaluation.field.n} PlantDoc field photos (real plants, busy backgrounds) it was correct ${pct(evaluation.field.accuracy)} of the time, and the app asked for a retake or showed a "we're not sure" warning on ${pct(evaluation.field.warned)} of them.`,
          `When the app did not warn, field accuracy was ${pct(evaluation.field.accuracyNotWarned)}. That is why a confidence warning should be taken seriously, and why a clear photo matters so much.`,
        ],
      },
      {
        id: "photo-tips",
        heading: "How to photograph a leaf for a reliable result",
        steps: [
          "Pick one leaf or leaflet, ideally one showing the spots. Not the whole plant.",
          "Hold it against a plain background such as paper, cloth or your palm.",
          "Use daylight, avoid harsh shadows and flash glare.",
          "Fill most of the frame with the leaf, and keep the phone steady so it is sharp.",
          "For suspected early blight, choose an older leaf near the bottom of the plant; for suspected late blight, photograph a fresh lesion at the edge of the damage.",
        ],
      },
      {
        id: "limits",
        heading: "What it cannot do",
        bullets: [
          "Recognise crops other than tomato, or diseases other than early and late blight.",
          "Read a photo of a whole plant or several leaves at once. It is built for one leaf per photo.",
          "Replace an agronomist. Confirm with your local KVK or extension officer before spraying, especially when confidence is low.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a free tomato blight detection app?",
        a: "BlightScan is free to use and runs in your phone or computer browser, with nothing to install. You need a free account so your scans and fields are saved to you.",
      },
      {
        q: "How accurate is AI tomato disease detection?",
        a: `It depends on the photo. BlightScan was correct on ${pct(evaluation.lab.accuracy)} of ${evaluation.lab.n} clear lab photos and ${pct(evaluation.field.accuracy)} of ${evaluation.field.n} field photos. Clear, single-leaf photos on plain backgrounds give far more reliable results.`,
      },
      {
        q: "Can it detect blight from a photo of the whole plant?",
        a: "Not reliably. BlightScan is designed for one leaf per photo. Photograph a single affected leaf, close up, on a plain background.",
      },
      {
        q: "Does it work offline?",
        a: "No. The photo is analysed on a server and the spread forecast uses live weather data, so you need an internet connection. Photos are compressed before upload so it works on mobile data.",
      },
    ],
    related: ["tomato-leaf-diseases", "blight-weather-forecast"],
  },

  {
    slug: "blight-weather-forecast",
    title: "Blight weather: when tomato blight spreads and how to forecast the risk",
    metaTitle: "Blight Weather: When Tomato Blight Spreads",
    description:
      "The temperature and humidity that favour early and late blight, and how BlightScan turns a 7-day forecast into a daily spread-risk score for your field.",
    quickAnswer: `Late blight spreads in cool, wet weather (about ${late.conditions[0].value}) with humidity of 90% or more, and early blight spreads in warm, wet weather (about ${early.conditions[0].value}). BlightScan counts the forecast hours that suit the disease it detected, adds pressure from the infection already in your field, and gives a daily score from 0 to 100 for the next seven days.`,
    updated: "2026-12-30",
    sections: [
      {
        id: "conditions",
        heading: "The weather each blight needs",
        table: {
          head: ["", early.name, late.name],
          rows: [
            ["Temperature", early.conditions[0].value, late.conditions[0].value],
            ["Humidity", early.conditions[1].value, late.conditions[1].value],
            ["Leaf wetness", "Hours of wet leaves from rain, dew or overhead watering", "Rain and dew; spores need free water to infect"],
            ["How fast it moves", "Builds over weeks", "Can take a field in days"],
          ],
        },
        paragraphs: ["Spores need wet leaves and the right temperature at the same time. A hot, dry spell slows both diseases; a run of cool, damp days is what makes late blight outbreaks."],
      },
      {
        id: "how-score-works",
        heading: "How BlightScan's 7-day spread-risk score works",
        steps: [
          "It fetches an hourly forecast for your field's location from Open-Meteo.",
          "For each day it counts the hours that suit the detected disease: temperature in that disease's band and either humidity of 90% or more or rain.",
          "It adds pressure from the infection already present: the severity of the scan and any recent cases in the field.",
          "Late blight scores are multiplied by 1.2 because it spreads faster, and each day is smoothed with the one before.",
          "The highest daily score over the seven days sets the risk level: under 35 is low, 35 to 64 is medium, 65 and above is high.",
        ],
      },
      {
        id: "limits",
        heading: "What the score is, and is not",
        paragraphs: [
          "It is a rule-based estimate built from published weather conditions, not a guarantee, and weather forecasts become less certain after three or four days. Use it to decide when to inspect and when to protect healthy plants, not to predict an outbreak exactly.",
        ],
      },
      {
        id: "act",
        heading: "What to do with a high-risk forecast",
        bullets: [
          "Inspect plants daily, starting with the lowest leaves.",
          "Remove infected leaves and plants and bag them.",
          "Avoid overhead watering and working among wet plants.",
          "Ask your KVK or extension officer about protectant spray timing before the wet spell arrives.",
        ],
      },
    ],
    faqs: [
      {
        q: "What weather causes tomato late blight?",
        a: "Cool, wet weather: temperatures of about 10–25 °C with humidity of 90% or more, fog, mist or rain. Several such days in a row sharply raise the risk of an outbreak.",
      },
      {
        q: "What weather causes tomato early blight?",
        a: "Warm, wet weather: about 24–29 °C with long humid spells, heavy dew or frequent rain. Alternating wet and dry periods help spores form and spread.",
      },
      {
        q: "How does BlightScan forecast blight spread?",
        a: "It combines a 7-day hourly weather forecast for your field with the disease it detected and how severe the scan was, and gives a daily risk score from 0 to 100. The peak score over the week sets the risk level.",
      },
      {
        q: "How far ahead can blight risk be forecast?",
        a: "BlightScan looks seven days ahead, but weather forecasts are less certain after three or four days, so the later days of the forecast are a guide, not a promise.",
      },
    ],
    related: ["tomato-blight-treatment", "tomato-blight-detection"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug) ?? null;
