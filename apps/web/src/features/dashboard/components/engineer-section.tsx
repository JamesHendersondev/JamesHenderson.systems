import { SectionHeader } from '@/components/ui/section-header';

interface SystemArchitectLogType {
  subtitle: string;
  title: string;
  text: string;
}

const systemArchitectLog: SystemArchitectLogType[] = [
  {
    subtitle: '[ LOG_ENTRY: 05_01_AUTODIDACT_MOAT ]',
    title: 'THE SYSTEM ARCHITECT',
    text: 'James:<B> A self-taught Full Stack Systems Engineer</B> specializing in<B> high-velocity applications, distributed backend systems</B>, and <B>pixel-perfect user interfaces</B>.\n\nMy path into technology was not defined by academic structures. When faced with setbacks early on, I took <B>extreme ownership</B> of my education, <B>trading the traditional classroom for the codebase</B>. My expertise was earned through persistence, brutal trial and error, and <B>thousands of hours of disciplined, independent study.</B>',
  },
  {
    subtitle: '[ LOG_ENTRY: 05_02_ORIGIN_THE_SPARK ]',
    title: 'FROM CONSUMER TO CREATOR',
    text: 'My exposure began in Grade 6 with a mini-laptop. Curiosity evolved from playing software to <B>breaking hardware</B>. By Grade 8, I was opening machines to <B>understand the underlying mechanics.</B>\n\nBuilding a game in FPS Creator proved I could <B>build digital products</B>, not just consume them. Later, selling custom video introductions online proved that the internet <B>rewards skill, execution, and initiative</B>. I realized early on that I could create value on my own terms.',
  },
  {
    subtitle: '[ LOG_ENTRY: 05_03_COMPETENCY_METRICS ]',
    title: 'WHY I AM A STRATEGIC ASSET',
    text: "I bring an <B>autodidact's moat </B>to every engineering project. Having overcome significant challenges including <B>mastering personal communication through pure discipline</B> I can <B>break down complex technical trade-offs </B>for both engineering teams and executive stakeholders.\n\nI view my non-traditional background as undeniable evidence that I can <B>learn under pressure, adapt without guarantees</B>, and deliver <B>elite-level engineering and design output </B>when the odds are stacked against me.",
  },
];

const renderText = (text: string) => {
  return text.split(/(<B>[\s\S]*?<\/B>)/g).map((part) => {
    if (part.startsWith('<B>') && part.endsWith('</B>')) {
      const content = part.slice(3, -4);

      return (
        <strong key={`bold-${content}`} className="text-white">
          {content}
        </strong>
      );
    }
    return part;
  });
};

const TextSection = (props: SystemArchitectLogType) => {
  return (
    <div className="flex flex-col justify-start gap-8">
      <div className="flex flex-col justify-start gap-5">
        <p className="self-stretch justify-start text-blue-600 text-xs font-medium font-mono uppercase tracking-tight">
          {props.subtitle}
        </p>
        <h1 className="self-stretch justify-start text-white text-3xl font-bold font-clash">
          {props.title}
        </h1>
      </div>
      <p className="whitespace-pre-line text-zinc-500 text-base font-sans leading-6">
        {renderText(props.text)}
      </p>
    </div>
  );
};

export const EngineerSection = () => {
  return (
    <>
      <SectionHeader
        title="THE ENGINEER"
        titleClassName="font-clash font-bold leading-[90%] tracking-[-0.04em]"
        subtitle="[ CORE_ID: JAMES_ARMSTRONG ] [ SEC_LVL: 01_AUTODIDACT ]"
        subtitleClassName="text-text-muted font-mono"
        align="center"
      />

      <div className="flex flex-col justify-start gap-10">
        {systemArchitectLog.map((entry) => (
          <TextSection key={entry.subtitle} {...entry} />
        ))}
      </div>
    </>
  );
};
