import { FAQS } from "@/lib/faq";

export function Faq() {
  return (
    <section id="faq">
      <div className="sec-head rv">
        <h2>Have questions? <span className="mark">Here are the answers</span> people ask first.</h2>
      </div>
      <div className="faq">
        {FAQS.map((f) => (
          <div key={f.q} className="rv">
            <h4><i>?</i>{f.q}</h4>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
