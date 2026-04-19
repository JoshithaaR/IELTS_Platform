import { ObjectiveQuestion } from "./readingData";

export interface ListeningTest {
  id: string;
  title: string;
  transcript: string;
  questions: ObjectiveQuestion[];
}

export const listeningTests: ListeningTest[] = [
  {
    id: "list_1",
    title: "University Library Orientation",
    transcript: "Librarian: Welcome, everyone, to the central library. My name is Sarah, and I'll be guiding you today. Let's start with the ground floor. Immediately to your left as you enter, you will find the Reference Section. This area contains dictionaries, encyclopedias, and academic journals. Please note that reference materials cannot be borrowed; they must be read in the library.\n\nMoving past the reference section, on the right-hand side, is the IT center. Here you can use the university computers to access online databases, and you can print your assignments. The cost of printing is 5 pence per page for black and white, and 15 pence for color. \n\nUpstairs on the first floor, we have situated the Quiet Study Zone. We strictly enforce a no-talking rule here. If you need to do group work, please proceed to the second floor, where we have soundproof discussion rooms available for booking. You can book these rooms at the circulation desk downstairs.",
    questions: [
      {
        id: "l1_q1",
        type: "MCQ",
        question: "Where are the academic journals located?",
        options: [
          "On the first floor.",
          "In the IT Center.",
          "In the Reference Section.",
          "On the second floor."
        ],
        correctAnswer: "In the Reference Section."
      },
      {
        id: "l1_q2",
        type: "TFNG",
        question: "Students can borrow reference materials if they return them the next day.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      },
      {
        id: "l1_q3",
        type: "FILL",
        question: "Printing a color page costs ____ pence.",
        correctAnswer: "15"
      },
      {
        id: "l1_q4",
        type: "MCQ",
        question: "What must students do if they want to work together on a project?",
        options: [
          "Whisper in the Quiet Study Zone.",
          "Use the IT center computers.",
          "Leave the library.",
          "Book a discussion room on the second floor."
        ],
        correctAnswer: "Book a discussion room on the second floor."
      }
    ]
  },
  {
    id: "list_2",
    title: "Booking a Train Ticket",
    transcript: "Agent: Good morning, National Rail. How can I help you today?\nCustomer: Hi, I'd like to book a train ticket from London to Edinburgh for next Tuesday, the 14th of September.\nAgent: Certainly. What time were you hoping to travel?\nCustomer: Roughly around 9:00 AM if possible.\nAgent: Looking at the schedule, we have a direct train departing at 9:15 AM, arriving in Edinburgh at 1:40 PM. Does that suit you?\nCustomer: Yes, that sounds perfect. How much is a standard class ticket?\nAgent: A standard single ticket is £65. However, if you book a return ticket right now, the total comes to £110, saving you £20.\nCustomer: I'll just take the single for now, I haven't finalized my return date yet. \nAgent: No problem. May I have your name to complete the booking?\nCustomer: It's Jonathan Reeves. R-E-E-V-E-S.",
    questions: [
      {
        id: "l2_q1",
        type: "FILL",
        question: "The customer wants to travel on the ____ of September.",
        correctAnswer: "14th"
      },
      {
        id: "l2_q2",
        type: "MCQ",
        question: "What time does the train to Edinburgh arrive?",
        options: [
          "9:00 AM",
          "9:15 AM",
          "1:40 PM",
          "£65"
        ],
        correctAnswer: "1:40 PM"
      },
      {
        id: "l2_q3",
        type: "TFNG",
        question: "The customer decides to purchase a return ticket.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      }
    ]
  },
  {
    id: "list_3",
    title: "University Architecture Lecture",
    transcript: "Professor: Good morning, class. Settle down, please. Today we dive into module 4: Sustainable Architecture. \nLet's start by defining what it is not. Traditional construction has long ignored its environmental footprint, relying heavily on non-renewable materials like concrete, which alone accounts for roughly 8% of global carbon emissions. Sustainable architecture, on the other hand, seeks to minimize this negative impact.\n\nOne of the most rapidly adopted techniques in northern Europe right now is the use of 'cross-laminated timber', or CLT. This is essentially engineered wood that matches the structural integrity of steel but acts as a carbon sink rather than an emitter. Now, you might be asking: is it fire-safe? Extensive testing shows that thick timber chars on the outside during a fire, which actively protects the inner core from burning. This predictability often makes it safer than exposed steel, which can unpredictably buckle under high heat.\n\nNow, for your mid-term assignment due next Friday, you will need to draft a rudimentary blueprint evaluating the integration of passive solar heating in an urban residential design.",
    questions: [
      {
        id: "l3_q1",
        type: "MCQ",
        question: "According to the professor, what percentage of global carbon emissions is caused by concrete?",
        options: [
          "4%",
          "8%",
          "12%",
          "80%"
        ],
        correctAnswer: "8%"
      },
      {
        id: "l3_q2",
        type: "FILL",
        question: "Cross-laminated timber matches the structural integrity of ________.",
        correctAnswer: "steel"
      },
      {
        id: "l3_q3",
        type: "TFNG",
        question: "Testing shows that cross-laminated timber is highly flammable and unsafe.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      },
      {
        id: "l3_q4",
        type: "MCQ",
        question: "What is the topic of the mid-term assignment due next Friday?",
        options: [
          "Carbon emissions in Europe.",
          "Fire safety in wood structures.",
          "Passive solar heating in urban design.",
          "Replacing concrete with CLT."
        ],
        correctAnswer: "Passive solar heating in urban design."
      }
    ]
  }
];
