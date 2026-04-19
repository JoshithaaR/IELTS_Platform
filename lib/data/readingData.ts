export interface ObjectiveQuestion {
  id: string;
  type: "MCQ" | "TFNG" | "FILL";
  question: string;
  options?: string[]; // for MCQ
  correctAnswer: string;
}

export interface ReadingTest {
  id: string;
  title: string;
  passage: string;
  questions: ObjectiveQuestion[];
}

export const readingTests: ReadingTest[] = [
  {
    id: "read_1",
    title: "The Intelligence of Crows",
    passage: "Crows are considered to be among the world's most intelligent animals. Research conducted over the last few decades has shown that these birds are capable of using tools, solving complex puzzles, and even understanding water displacement—a concept that Human children typically do not grasp until they are around five to seven years old. One of the most famous examples of corvid intelligence is the New Caledonian crow. These birds have been observed fashioning tools out of leaves and twigs to extract insects from dead wood. In laboratories, they have even bent straight pieces of wire to create hooks, demonstrating an understanding of cause and effect.\n\nWhile some scientists argue that these behaviors are largely instinctual, others propose that crows possess a form of cognitive reasoning. The debate continues, but it is clear that their problem-solving skills rival those of great apes. Interestingly, crows also hold grudges. A study in Seattle found that crows remembered the faces of researchers who had trapped them years prior, scolding them and dive-bombing them whenever they entered the campus.",
    questions: [
      {
        id: "r1_q1",
        type: "TFNG",
        question: "Human children generally understand water displacement before the age of five.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      },
      {
        id: "r1_q2",
        type: "MCQ",
        question: "What did the New Caledonian crows do in laboratories?",
        options: [
          "They fashioned tools from leaves.",
          "They bent straight wire to make hooks.",
          "They communicated with great apes.",
          "They refused to participate in studies."
        ],
        correctAnswer: "They bent straight wire to make hooks."
      },
      {
        id: "r1_q3",
        type: "TFNG",
        question: "All scientists agree that crow behavior is based on cognitive reasoning.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      },
      {
        id: "r1_q4",
        type: "FILL",
        question: "Crows in Seattle remembered the _____ of the researchers who trapped them.",
        correctAnswer: "faces"
      }
    ]
  },
  {
    id: "read_2",
    title: "Urban Heat Islands",
    passage: "An urban heat island (UHI) is an urban or metropolitan area that is significantly warmer than its surrounding rural areas due to human activities. The temperature difference usually is larger at night than during the day, and is most apparent when winds are weak. UHI is most noticeable during the summer and winter. The main cause of the urban heat island effect is from the modification of land surfaces. Dark surfaces such as asphalt and roofing absorb significantly more solar radiation, which causes urban concentrations of roads and buildings to heat more than suburban and rural areas during the day.\n\nAnother major reason is a lack of evapotranspiration (for example, through lack of vegetation) in urban areas. With a decreased amount of vegetation, cities lose the shade and cooling effect of trees. Additionally, waste heat from energy usage is a secondary contributor. As a population centers grow, they tend to expand their area, making the average distance from the center to its rural surroundings larger, increasing the heat island.",
    questions: [
      {
        id: "r2_q1",
        type: "MCQ",
        question: "When is the urban heat island effect the most prominent?",
        options: [
          "During the day when winds are strong.",
          "During the night when winds are weak.",
          "Only during the winter season.",
          "When populations stop expanding."
        ],
        correctAnswer: "During the night when winds are weak."
      },
      {
        id: "r2_q2",
        type: "FILL",
        question: "Dark surfaces like asphalt absorb more _________ than lighter surfaces.",
        correctAnswer: "solar radiation"
      },
      {
        id: "r2_q3",
        type: "TFNG",
        question: "Waste heat from energy usage is the primary cause of UHI.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      }
    ]
  },
  {
    id: "read_3",
    title: "The Future of Quantum Computing",
    passage: "Quantum computing is a rapidly-emerging technology that harnesses the laws of quantum mechanics to solve problems too complex for classical computers. While traditional computers operate on binary bits (0s and 1s), quantum computers use quantum bits, or qubits. Qubits have the unique ability to exist in multiple states simultaneously, a phenomenon known as superposition. This allows quantum computers to process a vast number of possibilities concurrently.\n\nAnother core principle is entanglement. When qubits become entangled, the state of one qubit instantly influences the state of another, regardless of the physical distance between them. This interconnectedness drastically increases computing speeds. Currently, big tech companies and startups are racing to build stable, scalable quantum systems. The potential applications are limitless, ranging from discovering new life-saving drugs and optimizing massive supply chains, to breaking current cryptographic algorithms. However, a major hurdle remains: 'quantum decoherence.' Qubits are incredibly fragile and must be stored at near absolute zero temperatures. Even the slightest environmental interference, such as a localized temperature change or electromagnetic wave, can cause them to lose their quantum state, resulting in massive calculation errors.",
    questions: [
      {
        id: "r3_q1",
        type: "MCQ",
        question: "What phenomenon allows qubits to process multiple possibilities concurrently?",
        options: [
          "Decoherence",
          "Binary operation",
          "Superposition",
          "Cryptographic entanglement"
        ],
        correctAnswer: "Superposition"
      },
      {
        id: "r3_q2",
        type: "TFNG",
        question: "Quantum decoherence occurs when qubits are kept too cold.",
        options: ["True", "False", "Not Given"],
        correctAnswer: "False"
      },
      {
        id: "r3_q3",
        type: "FILL",
        question: "Entanglement means the state of one qubit instantly ________ the state of another.",
        correctAnswer: "influences"
      },
      {
        id: "r3_q4",
        type: "MCQ",
        question: "According to the passage, which of the following is an application of quantum computing?",
        options: [
          "Decreasing physical distance between computers",
          "Generating electromagnetic waves",
          "Discovering new life-saving drugs",
          "Stabilizing environmental temperatures"
        ],
        correctAnswer: "Discovering new life-saving drugs"
      }
    ]
  }
];
