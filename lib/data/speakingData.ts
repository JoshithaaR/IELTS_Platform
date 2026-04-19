export interface SpeakingPrompt {
  id: string;
  part: string;
  topic: string;
  prompt: string;
}

export const speakingPrompts: SpeakingPrompt[] = [
  {
    id: "spk_1",
    part: "Part 2",
    topic: "A Memorable Journey",
    prompt: "Describe a memorable journey you have made.\nYou should say:\n- where you went\n- how you traveled\n- why you went there\n- and explain why it is memorable."
  },
  {
    id: "spk_2",
    part: "Part 2",
    topic: "A Historical Building",
    prompt: "Describe a historical building you have visited.\nYou should say:\n- where it is\n- what it looks like\n- what it is used for now\n- and explain what you learned there."
  },
  {
    id: "spk_3",
    part: "Part 3",
    topic: "Technology in Education",
    prompt: "In what ways has technology changed how children learn in school? Do you think traditional classrooms will eventually be replaced by virtual ones? Why or why not?"
  },
  {
    id: "spk_4",
    part: "Part 1",
    topic: "Hometown",
    prompt: "Let's talk about your hometown. Where is your hometown located? What is it known for? Has it changed much since you were a child?"
  },
  {
    id: "spk_5",
    part: "Part 2",
    topic: "An Important Skill",
    prompt: "Describe an important skill you learned when you were a child.\nYou should say:\n- what the skill was\n- who taught you\n- how you learned it\n- and explain why it was important."
  },
  {
    id: "spk_6",
    part: "Part 3",
    topic: "Work-Life Balance",
    prompt: "Do you think people today work longer hours than in the past? What are the main causes of stress in the modern workplace? How can employers help improve their staff's work-life balance?"
  }
];
