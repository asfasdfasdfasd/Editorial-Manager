
import React from 'react';
import {
    FaUsers,
    FaEnvelope,
    FaBuildingColumns,
    FaLocationDot,
} from 'react-icons/fa6';

interface Member {
    name: string;
    designation: string;
    department?: string;
    institution: string;
    address: string;
    email: string;
    profileLink?: string;
    photo: string;
}

interface EditorialSection {
    title: string;
    members: Member[];
}

// Add your image paths in the photo property.
// Example: photo: '/images/amit-goyal.jpg'

const editorialSections: EditorialSection[] = [
    {
        title: 'Chief Editor',
        members: [
            {
                name: 'Dr. Amit Goyal',
                designation: 'Principal',
                institution: 'Swami Vivekanand College of Pharmacy (SVCP)',
                address:
                    'Chandigarh-Patiala National Highway, Village-Ramnagar Near Banur, Rajpura, Patiala.',
                email: 'principal@svcp.org.in',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr.%20Amit%20Goyal.jpeg',
                profileLink: " https://www.svcp.org.in/adminstrator/principal"

            },
        ],
    },

    {
        title: 'Editors',
        members: [
            // {
            //     name: 'Dr. Anshu Gupta',
            //     designation: 'Principal',
            //     institution: 'Swami Vivekanand Institute of Pharmacy (SVIP)',
            //     address:
            //         'Chandigarh-Patiala National Highway, Village-Ramnagar Near Banur, Rajpura, Patiala.',
            //     email: 'principal_svip@sviet.ac.in',
            //     photo: 'https://nz.in.s3.joy.services/svcp-files/Dr.%20Anshu%20Gupta.png',
            // },
            {
                name: 'Dr. Meenakshi Rana',
                designation: 'Associate Professor',
                department: 'Department of Pharmaceutical Chemistry',

                institution: 'Swami Vivekanand College of Pharmacy (SVCP)',
                address:
                    'Chandigarh-Patiala National Highway, Village-Ramnagar Near Banur, Rajpura, Patiala.',
                email: 'meenakshi.rana@svcp.org.in',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr.%20Meenakshi.png',
                profileLink: "https://www.svcp.org.in/academics/iqac"
            },
        ],
    },

    {
        title: 'Editorial Advisory Board',
        members: [
            {
                name: 'Dr. Santosh Kumar Verma',
                designation: 'Professor',
                department: 'Department of Pharmacology',

                institution:
                    'Quantum School of Health Sciences, Quantum University',
                address:
                    'Roorkee, Roorkee, Uttarakhand-247662, India.',
                email: 'principal.healthscience@quantumuniversity.edu.in',
                profileLink:
                    'https://quantumuniversity.edu.in/faculties/department-of-pharmacy/dr-santosh-kumar-verma',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr%20Santosh%20Kumar%20Verma.png',
            },
            {
                name: 'Dr. Niladry Sekhar Ghosh',
                designation: 'Professor',
                department: 'Department of Pharmaceutical Science',
                institution: 'Assam down town University',
                address: 'Guwahati, Assam-781026, India.',
                email: 'niladrys.ghosh@adtu.in',
                profileLink:
                    'https://adtu.in/teaching-faculties/TVRBeE5RPT0=/.html',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr%20Niladry%20Sekhar%20Ghosh.png',
            },
            {
                name: 'Dr. Kalpana P. Rahate',
                designation: 'Professor',
                department: 'Pharmaceutical Science',
                institution: 'Galgotias University',
                address:
                    'Opposite Buddha International Circuit, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh-203201, India.',
                email: 'Kalpana.rahate@galgotiasuniversity.edu.in',
                profileLink:
                    'https://www.galgotiasuniversity.edu.in/p/dr-kalpana-rahate',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr%20Kalpana%20P.%20Rahate.png',
            },
            {
                name: 'Dr. Niranjan Kaushik',
                designation: 'Professor',
                department: 'Pharmaceutical Chemistry',
                institution: 'Galgotias University',
                address:
                    'Opposite Buddha International Circuit, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh-203201, India.',
                email: 'niranjan.kaushik@galgotiasuniversity.edu.in',
                profileLink:
                    'https://www.galgotiasuniversity.edu.in/p/dr-niranjan-kaushik',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr.%20Niranjan%20Kaushi.png',
            },
            {
                name: 'Dr. Vikrant Abbot',
                designation: 'Associate Professor',
                department: 'Department of Pharmaceutical Chemistry',
                institution: 'Graphic Era Hill University',
                address:
                    'Clement Town, Dehradun, Uttarakhand-248002, India.',
                email: 'vikrantabbot@gehu.ac.in',
                profileLink:
                    'https://gehu.ac.in/dehradun/pharmacy/faculty/dr-vikrant-abbot-faculty-pharmacy/',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr%20Vikrant%20Abbot.png',
            },
            {
                name: 'Dr. Alok Bhatt',
                designation: 'Assistant Professor',
                department: 'Department of Pharmacognosy',
                institution: 'Graphic Era Hill University',
                address:
                    'Clement Town, Dehradun, Uttarakhand-248002, India.',
                email: 'alokbhatt@gehu.ac.in',
                profileLink:
                    'https://gehu.ac.in/dehradun/pharmacy/faculty/alok-bhatt/',
                photo: 'https://nz.in.s3.joy.services/svcp-files/Dr%20Alok%20Bhatt.png',
            },
        ],
    },
];

const getInitials = (name: string) => {
    return name
        .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.|Prof\.)\s*/i, '')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();
};

// Individual Member Card
const MemberCard: React.FC<{ member: Member }> = ({ member }) => {
    return (
        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">

            {/* Member Information */}
            <div className="p-5 flex items-start gap-4">

                {/* Member Photo */}
                <div className="shrink-0">
                    {member.photo ? (
                        <img
                            src={member.photo}
                            alt={member.name}
                            className="w-24 h-24 object-cover rounded-lg border border-slate-200"
                        />
                    ) : (
                        <div className="w-24 h-24 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-2xl font-bold text-slate-400">
                            {getInitials(member.name)}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1 space-y-1.5">

                    <h3 className="text-sm md:text-base font-bold text-slate-900">
                        {member.name}
                    </h3>

                    <p className="text-xs md:text-sm font-semibold text-blue-700">
                        {member.designation}
                    </p>

                    {member.department && (
                        <p className="text-xs text-slate-500">
                            {member.department}
                        </p>
                    )}

                    <div className="flex items-start gap-2 pt-2">
                        <FaBuildingColumns className="size-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-700 font-medium leading-relaxed">
                            {member.institution}
                        </p>
                    </div>
                </div>
            </div>

            {/* Address and Contact */}
            <div className="px-5 pb-4 space-y-3">

                <div className="flex items-start gap-2">
                    <FaLocationDot className="size-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-500 leading-relaxed">
                        {member.address}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-slate-100">

                    {/* Email */}
                    <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline break-all"
                    >
                        <FaEnvelope className="size-3 shrink-0" />
                        {member.email}
                    </a>

                    {/* Profile Link */}
                    {member.profileLink && (
                        <a
                            href={member.profileLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline"
                        >
                            View Profile
                            <span aria-hidden="true">↗</span>
                        </a>
                    )}

                </div>
            </div>
        </article>
    );
};

// Main Editorial Board Component
const EditorialBoardMembersComponent: React.FC = () => {
    return (
        <div className="max-w-5xl mx-auto my-10 px-4 font-sans text-slate-800 antialiased">

            {/* Page Header */}
            <div className="border-b border-slate-200 pb-5 mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                    <FaUsers className="text-slate-700 size-7" />
                    Editorial Board Members
                </h1>

                <p className="text-xs md:text-sm text-slate-500 mt-2">
                    Journal of Advanced Pharmaceutical and Health Sciences Education & Research (JAPHSER)
                </p>
            </div>

            {/* Editorial Sections */}
            <div className="space-y-8">

                {editorialSections.map((section, sectionIdx) => (
                    <section key={sectionIdx}>

                        {/* Section Heading */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-6 w-1 rounded-full bg-blue-700" />

                            <h2 className="text-base md:text-lg font-bold text-slate-800">
                                {section.title}
                            </h2>
                        </div>

                        {/* Member Cards */}
                        <div
                            className={`grid grid-cols-1 ${section.members.length > 1
                                ? 'md:grid-cols-2'
                                : 'md:grid-cols-1 max-w-2xl'
                                } gap-4`}
                        >
                            {section.members.map((member, memberIdx) => (
                                <MemberCard
                                    key={memberIdx}
                                    member={member}
                                />
                            ))}
                        </div>

                    </section>
                ))}

            </div>

            {/* Editorial Office */}
            <section className="mt-10 bg-slate-50 border border-slate-200 border-l-4 border-l-blue-700 rounded-lg p-5 md:p-7">

                <h2 className="text-lg font-bold text-slate-900 mb-4">
                    Editorial Office
                </h2>

                <div className="space-y-3">

                    <p className="text-sm font-semibold text-slate-800">
                        Swami Vivekanand College of Pharmacy (SVCP)
                    </p>

                    <div className="flex items-start gap-2">
                        <FaLocationDot className="size-4 text-slate-400 shrink-0 mt-0.5" />

                        <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                            Chandigarh-Patiala National Highway, Village-Ramnagar Near
                            Banur, Tehsil-Rajpura, District-Patiala, Punjab-140601
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">

                        <a
                            href="mailto:ejournal@svcp.org.in"
                            className="inline-flex items-center gap-2 text-xs md:text-sm text-blue-700 hover:text-blue-900 hover:underline"
                        >
                            <FaEnvelope className="size-3.5" />
                            ejournal@svcp.org.in
                        </a>

                        <a
                            href="https://www.svcp.org.in/journal"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs md:text-sm text-blue-700 hover:text-blue-900 hover:underline"
                        >
                            www.svcp.org.in
                        </a>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default EditorialBoardMembersComponent;
