// Teach / media-kit resources. Files live in public/teach/.

export interface Diagram {
  slug: string;
  title: string;
  blurb: string;
  hue: number;
  /** aspect ratio label for the preview frame */
}

export const diagrams: Diagram[] = [
  {
    slug: 'lifecycle',
    title: 'SDLC 研发全生命周期',
    blurb: '从 Define 到 Ship, 每个阶段对应一个命令. 一张图看懂核心心智模型.',
    hue: 205,
  },
  {
    slug: 'solo-workflow',
    title: '个人日常开发闭环',
    blurb: '单人开发者如何串起 spec、build、test 与 ship, 以及全自动执行的 /build auto 选项.',
    hue: 175,
  },
  {
    slug: 'team-workflow',
    title: '团队评审委员会',
    blurb: '/ship 并行分发给四位专家角色评审, 再汇总为单一的放行/阻断 (go/no-go) 结论.',
    hue: 145,
  },
  {
    slug: 'skill-anatomy',
    title: 'Skill 结构剖析',
    blurb: 'Frontmatter、工作流、护栏与验证. 为什么 skill 是一套工程流程, 而不只是一段 Prompt.',
    hue: 255,
  },
  {
    slug: 'customize',
    title: '四种定制方式',
    blurb: '全量安装、按需选用、微调修改或从头编写. 所有 Skill 都是纯 Markdown 文件.',
    hue: 340,
  },
];

export interface Deck {
  slug: string;
  level: string;
  title: string;
  blurb: string;
  slides: number;
  hue: number;
  covers: string[];
}

export const decks: Deck[] = [
  {
    slug: 'agent-skills-101',
    level: '101',
    title: '入门: 是什么与为什么',
    blurb: '默认 agent 的常见通病、什么是 skill, 以及如何安装并拿下第一个成果.',
    slides: 8,
    hue: 205,
    covers: ['"走捷径" 问题', 'Skill 解剖', '研发生命周期', '你的第一份规格文档'],
  },
  {
    slug: 'agent-skills-201',
    level: '201',
    title: 'SDLC 实战落地',
    blurb: '八个核心命令、个人日常开发闭环, 以及每个阶段的实际推进方式.',
    slides: 8,
    hue: 175,
    covers: ['八个核心命令', '日常开发闭环', '从 Define 到 Ship', '/build auto 模式'],
  },
  {
    slug: 'agent-skills-301',
    level: '301',
    title: '团队协作与定制扩展',
    blurb: '评审委员会、上下文预算、四种定制方式、评测体系与团队推广落地.',
    slides: 7,
    hue: 340,
    covers: ['评审委员会', '4 种定制方式', '上下文工程', '评测与团队推广'],
  },
];

export interface UsageMode {
  slug: string;
  label: string;
  diagram: string;
  headline: string;
  body: string;
  points: string[];
}

export const usageModes: UsageMode[] = [
  {
    slug: 'solo',
    label: '个人项目',
    diagram: 'solo-workflow',
    headline: '独立驾驭完整的 SDLC 研发流程',
    body: '一次安装, 即可用单个命令驱动研发全周期的每个阶段. 每个检查点都由你亲自确认, 每个功能切片都会独立完成测试与提交.',
    points: [
      '/spec 在写代码前先输出简明 PRD',
      '/build 交付精简且经测试的纵向切片',
      '/build auto 自动推进已批准的计划',
    ],
  },
  {
    slug: 'team',
    label: '团队项目',
    diagram: 'team-workflow',
    headline: '由专家评审组把关, 而非走过场',
    body: '同一套生命周期同样适用于团队协作. /ship 会将变更并行分发给多位专家审查角色, 再将结果合并为坦诚的 go/no-go 结论, 并明确标出阻塞项.',
    points: [
      'code-reviewer, security-auditor, test-engineer, web-performance-auditor',
      '防合理化护栏 (Anti-rationalization guards) 确保每个阶段不打折扣',
      '将 skills 提交至版本控制, 形成团队统一的唯一事实来源',
    ],
  },
  {
    slug: 'customize',
    label: '按需定制',
    diagram: 'customize',
    headline: '让工作流贴合你的技术栈',
    body: 'Skill 本质上是纯 Markdown 文件, 完全归你掌控. 你可以安装全部 24 个 skill, 也可以只加载当前任务所需的几个, 或者 fork 一份 SKILL.md 融入团队规范, 甚至按相同结构编写自己的 skill.',
    points: [
      '上下文即预算: 只加载当前任务真正需要的内容',
      'Fork 任意 SKILL.md 来固化团队工程标准',
      '新建 skill 遵循一致的流程、护栏与验证规范',
    ],
  },
];

export interface Sticker {
  slug: string;
  title: string;
  blurb: string;
  hue: number;
  pngSize: string;
  webpSize: string;
  png600Size: string;
  webp600Size: string;
}

export const stickers: Sticker[] = [
  {
    slug: 'retro-computer',
    title: '复古终端',
    blurb: '一台米色年代的桌面工作站正在播报喜讯, 还自带鲜花点缀.',
    hue: 45,
    pngSize: '2.0 MB',
    webpSize: '0.6 MB',
    png600Size: '7.2 MB',
    webp600Size: '1.5 MB',
  },
  {
    slug: 'circuit-heart',
    title: '电路之心',
    blurb: '经典美式纹身爱心, 用电路走线和一只开心的小机器人重新连线.',
    hue: 340,
    pngSize: '1.3 MB',
    webpSize: '0.5 MB',
    png600Size: '4.4 MB',
    webp600Size: '1.2 MB',
  },
  {
    slug: 'merit-badge',
    title: '荣誉徽章',
    blurb: '花结、星标与缎带. 你凭实力赢得的勋章, 放心戴上吧.',
    hue: 205,
    pngSize: '1.4 MB',
    webpSize: '0.5 MB',
    png600Size: '4.7 MB',
    webp600Size: '1.1 MB',
  },
  {
    slug: 'tattoo-heart',
    title: '机器人之恋',
    blurb: '经典闪画风格的爱心, 配上一只显然非常热爱工作的机器人.',
    hue: 5,
    pngSize: '1.4 MB',
    webpSize: '0.5 MB',
    png600Size: '4.7 MB',
    webp600Size: '1.1 MB',
  },
];

export const REPO = 'https://github.com/addyosmani/agent-skills';
