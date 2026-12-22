import { personalInfo } from '../../../data/PersonalInfo';
import { experience } from '../../../data/Experience';
import SectionHeading from '../../../components/ui/SectionHeading';

const Background: React.FC = () => (
	<section className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr]">
		<div>
			<SectionHeading eyebrow="MY BACKGROUND" title="Curiosity, craft and continuous learning." />
			<p className="mt-6 leading-8 text-slate-400">{personalInfo.about}</p>
			<p className="mt-5 leading-8 text-slate-400">My journey into software engineering began in 2022, when I started exploring programming and building my technical foundation. By 2023, I had begun writing code professionally at a junior level, gaining hands-on experience through real-world projects. In 2025, I reached a turning point in my development, becoming more confident, technically capable, and independent as an engineer. 2026 has been my most active year so far, with approximately 80% of my projects involving client engagements across different industries.</p>
		</div>
		<div>
			<p className="eyebrow mb-6">EXPERIENCE & ENGAGEMENTS</p>
			<div className="space-y-7">{experience.map((item) => <div key={`${item.role}-${item.organization}`} className="border-l border-blue-400/30 pl-5"><p className="text-xs text-blue-300">{item.period}</p><h3 className="mt-2 font-display text-lg font-semibold text-white">{item.role}</h3><p className="mt-1 text-sm text-slate-400">{item.organization}</p><p className="mt-3 text-sm leading-6 text-slate-500">{item.description}</p></div>)}</div>
		</div>
	</section>
);

export default Background;