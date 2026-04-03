import SectionHeading from '../../components/ui/SectionHeading';

export default function WhatIsNASection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="What is NA?"
          subtitle="A simple explanation of who we are and what we do."
        />

        <div className="space-y-5 text-charcoal-700 leading-relaxed text-lg">
          <p>
            Narcotics Anonymous is a worldwide fellowship of men and women for whom
            drugs have become a major problem. We are recovering addicts who meet
            regularly to help each other stay clean. Our programme is a set of
            principles written so simply that we can follow them in our daily lives.
          </p>
          <p>
            NA is not affiliated with any religion, political organisation, treatment
            centre, or institution. There are no age, gender, or background
            requirements. Anyone who wants to stop using is welcome — regardless of
            which drug or combination of drugs you have used.
          </p>
        </div>

        <div className="mt-8 bg-amber-50 border-l-4 border-amber-400 rounded-r-2xl px-6 py-5">
          <p className="text-charcoal-800 font-medium text-lg">
            &ldquo;The only requirement for membership is a desire to stop using.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
