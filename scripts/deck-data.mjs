// 101 / 201 / 301 演示文稿的共享内容。
// 由 build-decks.mjs (HTML) 与 build_pptx.py (PPTX，经由 deck-data.json) 共同读取。
// 请勿在内容中使用长破折号 (em dash)。

const SITE = 'skills.addy.ie';
const DIAGRAMS = 'https://skills.addy.ie/teach/diagrams';

export const decks = [
  {
    id: '101',
    slug: 'agent-skills-101',
    level: '101',
    title: 'agent-skills 101',
    subtitle: '面向 AI 编程智能体的生产级工程技能',
    accent: '#52a8ff',
    slides: [
      {
        type: 'title',
        kicker: '101 入门篇',
        title: 'agent-skills',
        subtitle: '面向 AI 编程智能体的生产级工程技能',
        foot: '它们是什么，以及为什么重要。',
      },
      {
        type: 'statement',
        kicker: '问题所在',
        text: 'AI 编程智能体默认会走最短路径。',
        sub: '这通常意味着跳过规格说明、测试与代码审查。让软件可靠的工程实践往往最先被省掉。',
      },
      {
        type: 'bullets',
        kicker: '核心理念',
        heading: '技能是工作流，而不是提示词',
        bullets: [
          '智能体遵循的结构化步骤，包含检查点与退出条件',
          '反合理化对照表，逐条反驳跳过某一步骤的借口',
          '红旗信号，用于提示流程正在被违反',
          '强制要求证据的验证机制：测试、构建输出、运行时数据',
        ],
      },
      {
        type: 'diagram',
        kicker: '结构剖析',
        heading: '每个技能都遵循相同的结构',
        image: `${DIAGRAMS}/skill-anatomy.svg`,
        caption: 'Frontmatter 负责路由任务，正文定义执行流程，护栏与验证证据内置其中。',
      },
      {
        type: 'diagram',
        kicker: '生命周期',
        heading: '从定义到上线，每个阶段对应一条命令',
        image: `${DIAGRAMS}/lifecycle.svg`,
        caption: '24 个技能覆盖完整软件开发生命周期 (SDLC)，每个阶段自动加载所需技能。',
      },
      {
        type: 'code',
        kicker: '快速开始',
        heading: '一条命令安装到 70+ 款智能体',
        code: 'npx skills add addyosmani/agent-skills',
        sub: '支持 Claude Code、Codex、Cursor、Copilot 等工具。也可使用 --skill 参数仅添加单个技能。',
      },
      {
        type: 'bullets',
        kicker: '首次上手',
        heading: '先写规格说明，再动手构建',
        bullets: [
          '运行 /spec，在写任何代码前先产出简短的 PRD',
          '运行 /build，以小步、经过测试的切片方式逐步实现',
          '每个切片都会独立提交并单独验证',
          '你在每个检查点亲自确认把关，绝不靠“感觉”上线',
        ],
      },
      {
        type: 'cta',
        title: '赋予你的智能体资深工程师般的工程直觉',
        code: 'npx skills add addyosmani/agent-skills',
        links: ['skills.addy.ie', 'github.com/addyosmani/agent-skills'],
      },
    ],
  },
  {
    id: '201',
    slug: 'agent-skills-201',
    level: '201',
    title: 'agent-skills 201',
    subtitle: '软件开发生命周期实战',
    accent: '#3ed6c5',
    slides: [
      {
        type: 'title',
        kicker: '201 实战篇',
        title: '软件开发生命周期实战',
        subtitle: '如何真正推动一个功能从想法走向生产上线',
        foot: '八条命令，六个阶段，每一步都设有检查点。',
      },
      {
        type: 'commands',
        kicker: '核心命令',
        heading: '八条命令对应完整生命周期',
        rows: [
          ['/spec', '定义要构建的内容', '代码之前先写规格'],
          ['/plan', '拆解为可执行任务', '小而原子的任务单元'],
          ['/build', '增量式实现功能', '每次只推进一个切片'],
          ['/test', '证明功能确实可用', '测试即证据'],
          ['/review', '合并前代码审查', '持续改善代码健康度'],
          ['/webperf', '性能审计', '先度量，再优化'],
          ['/code-simplify', '简化代码', '清晰胜过炫技'],
          ['/ship', '部署发布', '越快迭代越安全'],
        ],
      },
      {
        type: 'diagram',
        kicker: '个人项目',
        heading: '日常开发闭环',
        image: `${DIAGRAMS}/solo-workflow.svg`,
        caption: '一次安装。用命令驱动每个阶段。每个功能依此循环。',
      },
      {
        type: 'bullets',
        kicker: '定义 + 规划',
        heading: '写代码前先对齐意图',
        bullets: [
          'interview-me 通过逐个提问，挖掘你真正想要的需求',
          'spec-driven-development 明确目标、结构、测试与边界条件',
          'planning-and-task-breakdown 将规格拆解为有序、可验证的小任务',
        ],
      },
      {
        type: 'bullets',
        kicker: '构建 + 验证',
        heading: '切片实现，逐个验证',
        bullets: [
          'incremental-implementation 交付薄垂直切片，随时易于回滚',
          'test-driven-development 用真实的测试金字塔严格执行红-绿-重构',
          '反合理化对照表在萌芽阶段就拦住“之后再补测试”的借口',
          'debugging-and-error-recovery 定位根本原因，而不是盲目猜测',
        ],
      },
      {
        type: 'bullets',
        kicker: '审查 + 发布',
        heading: '严守质量门禁，再灰度发布',
        bullets: [
          'code-review-and-quality 运行包含严重性标签的五维代码审查',
          'security-and-hardening 应用 OWASP Top 10 防护与边界检查',
          'shipping-and-launch 负责分阶段发布、监控告警与回滚预案',
        ],
      },
      {
        type: 'code',
        kicker: '自动推进',
        heading: '批准一次计划，其余交给它执行',
        code: '/build auto',
        sub: '在一次授权中生成计划并实现所有任务。依然保持测试驱动、逐任务提交，并在失败时自动暂停。',
      },
      {
        type: 'cta',
        title: '驱动完整生命周期，每个阶段都有检查点把关',
        code: 'npx skills add addyosmani/agent-skills',
        links: ['skills.addy.ie/lifecycle', 'github.com/addyosmani/agent-skills'],
      },
    ],
  },
  {
    id: '301',
    slug: 'agent-skills-301',
    level: '301',
    title: 'agent-skills 301',
    subtitle: '团队协作与定制',
    accent: '#f56ba0',
    slides: [
      {
        type: 'title',
        kicker: '301 进阶篇',
        title: '团队协作与定制',
        subtitle: '将工程规范扩展到整个团队，并适配你的技术栈',
        foot: '评审小组、上下文预算、自定义技能与评测体系。',
      },
      {
        type: 'diagram',
        kicker: '团队项目',
        heading: '通过多专家评审把关，而非走过场',
        image: `${DIAGRAMS}/team-workflow.svg`,
        caption: '/ship 会并行分发给四位专家角色进行评审，再汇总出唯一的是否放行结论。',
      },
      {
        type: 'diagram',
        kicker: '按需定制',
        heading: '四种方式打造专属技能集',
        image: `${DIAGRAMS}/customize.svg`,
        caption: '全量安装、按需挑选、修改微调或自行编写。技能本身就是纯 Markdown 文件。',
      },
      {
        type: 'bullets',
        kicker: '上下文工程',
        heading: '只加载当前任务所需的内容',
        bullets: [
          '上下文不是越多越好。上下文是需要精打细算的预算。',
          'context-engineering 用于配置规则文件并精准打包所需信息',
          '做 UI 开发时加载 frontend-ui-engineering，排查问题时加载调试技能。',
          'using-agent-skills 元技能会自动将每项任务路由到对应工作流',
        ],
      },
      {
        type: 'bullets',
        kicker: '量化评测',
        heading: '技能靠实测验证，而非空口断言',
        bullets: [
          '仓库内置了一套三层评测框架',
          '第 1 层检查文件结构；第 2 层检查路由准确性，确保技能之间互不冲突。',
          '第 3 层根据每个技能的预期标准，对真实执行轨迹进行评分',
          '部分评测会在 CI 中持续运行，以便尽早捕获回归问题',
        ],
      },
      {
        type: 'bullets',
        kicker: '团队推广',
        heading: '整个团队共享唯一事实来源',
        bullets: [
          '将编辑后的技能提交到版本控制系统',
          '每位工程师和他们的智能体都遵循同一套工程约定',
          '规格说明和任务产物在开发过程中作为活文档持续演进',
          '新成员在入职第一天即可无缝继承团队标准',
        ],
      },
      {
        type: 'cta',
        title: '一次沉淀团队规范，所有智能体自动遵循。',
        code: 'npx skills add addyosmani/agent-skills',
        links: ['skills.addy.ie/teach', 'github.com/addyosmani/agent-skills'],
      },
    ],
  },
];

export const meta = { site: SITE, diagramsBase: DIAGRAMS };
