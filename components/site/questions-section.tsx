import { DISPATCH, RETURNS } from "@/lib/bags";

export const questions = [
  {
    question: "Are the bags really made by hand?",
    answer:
      "Yes. Doña Angélica makes each one by hand in Colombia, a craft her family practiced before her, so every bag varies slightly in pattern and texture.",
  },
  {
    question: "Can I use one every day?",
    answer:
      "They’re best for light to moderate use, such as casual outings, beach trips and summer days, rather than heavy loads.",
  },
  {
    question: "How do I clean and care for my bag?",
    answer:
      "Spot clean it with a soft cloth. To protect the natural fiber, don’t soak it, and keep it away from harsh chemicals and long hours in the sun.",
  },
  {
    question: "Where can I buy one?",
    answer: `In our Etsy shop, which takes care of checkout and payment. ${DISPATCH} Etsy shows the shipping cost for your address.`,
  },
  {
    question: "Can I return my bag?",
    answer: `Yes. ${RETURNS} You’ll find the details on each Etsy listing.`,
  },
] as const;

export function QuestionsSection() {
  return (
    <section id="faq" className="nv-questions" aria-labelledby="questions-title">
      <h2 id="questions-title" className="nv-h2">Questions</h2>
      <div>
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
