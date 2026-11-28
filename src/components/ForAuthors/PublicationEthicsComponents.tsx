import React from 'react';
import {
    FaBookOpen,
    FaUserTie,
    FaUserCheck,
    FaPenNib,
    FaBuildingColumns,
    FaTriangleExclamation
} from 'react-icons/fa6';

const PublicationEthicsComponents: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto my-10 px-4 font-sans text-slate-800 antialiased">
            {/* Main Header Section */}
            <div className="border-b border-slate-200 pb-4 mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                    <FaBookOpen className="text-slate-700 size-7" /> Publication Ethics and Malpractice Statement
                </h1>
                <p className="text-sm text-justify text-slate-500 mt-2 leading-relaxed">
                    Journal of Advanced Pharmaceutical and Health Sciences Education & Research (JAPHSER) follows the best core publishing practices & strict review process. Only unpublished and original work is permitted to be published.  The Editorial Advisory Board reserves the right to remove any published article on receipt of any complaint or found any research misconduct, plagiarism, unethical publication practices etc.  The relevant duties and expectations of authors, reviewers and journal editors are defined below.
                </p>
            </div>

            {/* Section 1: Duties of Editors */}
            <section className="mb-10">
                <h2 className="text-base font-bold text-slate-900 mb-4 tracking-tight flex items-center gap-2 border-b border-slate-100 pb-1.5 uppercase">
                    <FaUserTie className="text-slate-500 size-4" />Duties of Editors</h2>
                <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4 text-xs leading-relaxed">
                    <div>
                        <span className="font-bold text-slate-900 block mb-1">Decision on the Publication of Articles</span>
                        <p className="text-slate-600 text-justify">
                            The Chief Editor of the Journal is responsible for making the final decision regarding the publication of submitted articles. Based on the reviewer’s feedback and recommendations, the editors are authorized to inform the corresponding author that whether the paper will be accepted, rejected or needs to be revise and resubmit, after consultation with chief editor.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                        <div>
                            <span className="font-bold text-slate-900 block mb-1">Fair Play</span>
                            <p className="text-slate-500">Manuscripts should be evaluated solely on intellectual content without discrimination based on race, gender, sexual orientation, religious beliefs, ethnicity, citizenship, or political ideology.</p>
                        </div>
                        <div>
                            <span className="font-bold text-slate-900 block mb-1">Confidentiality</span>
                            <p className="text-slate-500 text-justify">The editors and editorial staff must not disclose any information about a submitted manuscript to anyone other than the corresponding author, reviewer’s, and other editorial advisers. The chief editor must ensure the integrity of double-blind peer-review. </p>
                        </div>
                        <div>
                            <span className="font-bold text-slate-900 block mb-1">Conflicts of Interest</span>
                            <p className="text-slate-500 text-justify">Unpublished material contained in a submitted manuscript must not be used by editors, reviewer’s and any individual involved in the editorial process for their own research purposes without obtaining prior written consent from the author.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Duties of Reviewers */}
            <section className="mb-10">
                <h2 className="text-base font-bold text-slate-900 mb-4 tracking-tight flex items-center gap-2 border-b border-slate-100 pb-1.5 uppercase">
                    <FaUserCheck className="text-slate-500 size-4" /> Duties of Reviewers
                </h2>
                <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4 text-xs leading-relaxed">
                    <p className='text-justify'>
                        <strong className="text-slate-900 font-semibold " >Contribution of Peer Review:</strong> This Journal follows the Double Blind Peer Review Process, which means reviewer and author identities are concealed from each other throughout the peer review process. Peer review supports the chief editor and editors in making informed publication decisions, while feedback provided during the review process helps authors to improve the quality of their manuscript.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1">
                            <span className="font-bold text-slate-900 block">Promptness & Objectivity</span>
                            <p className="text-slate-600 text-justify">If reviewer’s considers themselves unqualified to assess a manuscript, they must promptly inform the Chief Editor and decline participation. Reviews are expected to be professional, honest, courteous, prompt and constructive; judgment should be objective without personal criticism.</p>
                        </div>
                        <div className="space-y-1">
                            <span className="font-bold text-slate-900 block">Confidentiality Protocols</span>
                            <p className="text-slate-600 text-justify">Manuscript assigned to a reviewer must be treated as confidential document and must not be shown to or discussed with others except as authorized by the Chief Editor. Information or ideas obtained through peer review must not be used for personal advantage.

                            </p>
                        </div>
                        <div className="space-y-1 md:col-span-2 border-t border-slate-100 pt-3">
                            <span className="font-bold text-slate-900 block">Acknowledgment of Sources & Conflicts</span>
                            <p className="text-slate-600 text-justify">Reviewer’s should note uncited work that was published previously and author’s are expected to provide proper citations of work. Reviewer’s must inform to the chief editor of any substantial similarity between the assigned manuscript and any other previously published paper. Additionally, reviewer’s must decline evaluating manuscripts where they have conflicts of interest resulting from collaborative or other relationships with any author, company  or institution.

                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3: Duties of Authors */}
            <section className="mb-10">
                <h2 className="text-base font-bold text-slate-900 mb-4 tracking-tight flex items-center gap-2 border-b border-slate-100 pb-1.5 uppercase">
                    <FaPenNib className="text-slate-500 size-4" /> Duties of Authors
                </h2>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 bg-white text-xs leading-relaxed text-slate-600">
                    <div className="p-4">
                        <span className="font-bold text-slate-900 block mb-1">Reporting Standards & Data Access</span>
                        <p className='text-justify'>Author’s must present innovative and original research work clearly and accurately, and provide sufficient methodological detail to allow the work to be understood and reproduced by other researchers. Review papers should be prepared carefully ensuring accuracy, comprehensiveness and critical evaluation of the relevant scientific literature.</p>
                    </div>
                    <div className="p-4 bg-slate-50/50">
                        <span className="font-bold text-slate-900 block mb-1">Plagiarism  & Penalties</span>
                        <p className='text-justify'>All manuscripts will be screened using Drillbrit Plagiarism and AI Detection Software. The submitted manuscript with a high similarity index (&gt;20 %) will be rejected. Manuscripts exceeding 15% similarity should be returned for revision depending on the nature of similarity report. If proven plagiarism after publication, then manuscript will be retracted and serious cases may lead to:</p>
                        <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-500">
                            <li>Debarring the authors from future publications in this journal.</li>
                            <li>Notifying the author's funding agencies and working institutes.</li>
                        </ul>
                    </div>
                    <div className="p-4">
                        <span className="font-bold text-slate-900 block mb-1">Redundant or Duplicate Submission</span>
                        <p className='text-justify'>Submission of same manuscript (or similar data) to multiple journals at the same time is strictly unacceptable. Author’s should not publish manuscripts describing the same concept across multiple platforms. Our handling editor’s carefully monitor submitted article to avoid duplicate submission or publication.</p>
                    </div>
                    <div className="p-4">
                        <span className="font-bold text-slate-900 block mb-1">Authorship, Disclosures & Errors</span>
                        <p className='text-justify'>Authorship is strictly limited to contributors who made a significant contribution to the conception, design, execution or interpretation of the study. The corresponding author ensures no inappropriate co-authors are listed and all co-authors must check the final draft before submission. Funding sources or financial disclosures must be explicitly declared. If an author discovers a fundamental error in their published work, they must promptly notify the journal editor to retract or correct the paper.

                        </p>
                    </div>
                </div>
            </section>

            {/* Section 4: Duties of the Publisher */}
            <section className="mb-10">
                <h2 className="text-base font-bold text-slate-900 mb-4 tracking-tight flex items-center gap-2 border-b border-slate-100 pb-1.5 uppercase">
                    <FaBuildingColumns className="text-slate-500 size-4" /> Duties of Editorial Office
                </h2>
                <div className="bg-white border border-slate-200 rounded-lg p-5 text-xs leading-relaxed text-slate-600 space-y-2">
                    <p className='text-justify'>
                        The Editorial office acts as the operational backbone of journal that keeps the publication running smoothly by managing the submission of articles, peer review and manuscript tracking. The Editorial office strictly protects the intellectual property and copyright of the contents submitted by authors.
                    </p>
                    <p className='text-justify'>
                        In cases of alleged or proven scientific misconduct, fraudulent publication or plagiarism, the editorial office will take all appropriate measures to clarify the situation and amend the article in question.
                    </p>
                </div>
            </section>

            {/* Section 5: Publishing Ethics Issues */}
            <section className="mb-4">
                <h2 className="text-base font-bold text-slate-900 mb-4 tracking-tight flex items-center gap-2 border-b border-slate-100 pb-1.5 uppercase">
                    <FaTriangleExclamation className="text-slate-500 size-4" /> Publishing Ethics Issues
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                    <div className="p-4 border border-slate-200 rounded-md bg-white space-y-1">
                        <span className="font-bold text-slate-900 block">Ethics Monitoring</span>
                        <p className="text-slate-600 text-justify">The chief editor must establish a mechanism for monitoring and safeguarding publishing ethics. All complaints received from reviewers, author’s or external parties will be taken into proper consideration and resolved promptly.</p>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-md bg-white space-y-1">
                        <span className="font-bold text-slate-900 block">Retractions & Corrections</span>
                        <p className="text-slate-600 text-justify">Published articles will be retracted if clear evidence shows findings are unreliable due to misconduct or error. Retracted articles remain on the journal website with a freely available retraction notice to maintain scientific record integrity.</p>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-md bg-white space-y-1">
                        <span className="font-bold text-slate-900 block">Article Withdrawal Policy</span>
                        <p className="text-slate-600 text-justify">Manuscript can be withdrawn without any Article Processing Charges during the initial stage of 2 days from the date of submission via a request mail at <a href="mailto:ejournal@svcp.org.in" className='text-blue-700 underline'>ejournal@svcp.org.in</a> . If author decide to withdraw a manuscript after it has been formally accepted but not yet published, Article Processing Charges will remain fully chargeable.

                        </p>
                    </div>
                    <div className="p-4 border border-slate-200 rounded-md bg-white space-y-1">
                        <span className="font-bold text-slate-900 block">Academic Integrity</span>
                        <p className="text-slate-600 text-justify">The editor’s should maintain the integrity of the literature and preclude business needs from compromising ethical and intellectual standards. Editor’s should publish corrections, retractions, apology and notices of duplicate publication whenever necessary.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PublicationEthicsComponents;