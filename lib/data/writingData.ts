export interface WritingPrompt {
  id: string;
  task: "Task 1" | "Task 2";
  type?: string;
  prompt: string;
}

export const writingPrompts: WritingPrompt[] = [
  {
    id: "wrt_1",
    task: "Task 2",
    type: "Agree/Disagree",
    prompt: "Some people think that universities should provide graduates with the knowledge and skills needed in the workplace. Others think that the true function of a university should be to give access to knowledge for its own sake, regardless of whether the course is useful to an employer. What, in your opinion, should be the main function of a university?"
  },
  {
    id: "wrt_2",
    task: "Task 1",
    type: "Academic Graph",
    prompt: "The chart below shows the total number of minutes (in billions) of telephone calls in the UK, divided into three categories, from 1995-2002. Summarize the information by selecting and reporting the main features, and make comparisons where relevant. (Imagine you are analyzing a line graph showing Local, National/International, and Mobile calls)."
  },
  {
    id: "wrt_3",
    task: "Task 2",
    type: "Problem/Solution",
    prompt: "In many countries, the proportion of older people is steadily increasing. Does this trend have more positive or negative effects on society? Provide reasons and examples."
  },
  {
    id: "wrt_4",
    task: "Task 2",
    type: "Discussion",
    prompt: "Some people believe that unpaid community service should be a compulsory part of high school programs (for example working for a charity, improving the neighborhood or teaching sports to younger children). To what extent do you agree or disagree?"
  },
  {
    id: "wrt_5",
    task: "Task 1",
    type: "General Letter",
    prompt: "You recently organized a party for a family member at a local hotel. You were disappointed with the service you received. Write a letter to the hotel manager. In your letter:\n- give details of the party\n- explain what went wrong\n- suggest what the manager should do."
  },
  {
    id: "wrt_6",
    task: "Task 2",
    type: "Advantages/Disadvantages",
    prompt: "In some countries, young people are encouraged to work or travel for a year between finishing high school and starting university studies. Discuss the advantages and disadvantages for young people who decide to do this."
  }
];
